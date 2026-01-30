const axios = require('axios');

// In-memory cache: key is 'query+pageToken', value is {data, timestamp}
const cache = new Map();
const CACHE_TTL = 60 * 1000; // 60 seconds in milliseconds

// Rate limiting: simple in-memory store for demo (use Redis in production)
const rateLimitStore = new Map();
const RATE_LIMIT_WINDOW = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX = 100; // requests per window

/**
 * YouTube Search Controller
 * Searches YouTube videos with caching and rate limiting
 */
exports.searchYouTube = async (req, res) => {
  try {
    const { q, pageToken, maxResults = 12 } = req.query;

    // Validate query parameter
    if (!q || q.trim() === '') {
      return res.status(400).json({ 
        error: 'Search query is required',
        items: [],
        success: false 
      });
    }

    // Rate limiting check
    const clientIP = req.ip || req.connection.remoteAddress;
    const now = Date.now();
    const windowStart = now - RATE_LIMIT_WINDOW;

    if (!rateLimitStore.has(clientIP)) {
      rateLimitStore.set(clientIP, []);
    }

    const requests = rateLimitStore.get(clientIP).filter(time => time > windowStart);
    if (requests.length >= RATE_LIMIT_MAX) {
      return res.status(429).json({ 
        error: 'Rate limit exceeded. Try again later.',
        items: [],
        success: false 
      });
    }

    requests.push(now);
    rateLimitStore.set(clientIP, requests);

    // Cache key
    const cacheKey = `${q.trim()}:${pageToken || ''}:${maxResults}`;

    // Check cache
    if (cache.has(cacheKey)) {
      const cached = cache.get(cacheKey);
      if (now - cached.timestamp < CACHE_TTL) {
        console.log(`✅ Returning cached YouTube search results for: "${q}"`);
        return res.json(cached.data);
      } else {
        cache.delete(cacheKey);
      }
    }

    // YouTube API key validation
    const apiKey = process.env.YOUTUBE_API_KEY;
    if (!apiKey) {
      console.error('❌ YOUTUBE_API_KEY is not configured in environment variables');
      return res.status(500).json({ 
        error: 'YouTube API key not configured. Contact administrator.',
        items: [],
        success: false 
      });
    }

    console.log(`🔍 Searching YouTube for: "${q}"`);

    // Build YouTube API request parameters
    const params = {
      part: 'snippet',
      type: 'video',
      maxResults: Math.min(parseInt(maxResults) || 12, 50), // Max 50 per YouTube API
      q: q.trim(),
      key: apiKey,
      // Optional: Add region code for better results
      regionCode: 'US',
      relevanceLanguage: 'en',
    };

    if (pageToken) {
      params.pageToken = pageToken;
    }

    // Call YouTube API v3
    const response = await axios.get('https://www.googleapis.com/youtube/v3/search', { 
      params,
      timeout: 10000, // 10 second timeout
    });

    // Validate response
    if (!response.data || !response.data.items) {
      return res.status(200).json({ 
        items: [],
        nextPageToken: null,
        prevPageToken: null,
        success: true,
      });
    }

    // Transform response to match frontend expectations
    const result = {
      items: response.data.items.map(item => {
        // Handle cases where videoId might be missing
        const videoId = item.id?.videoId;
        if (!videoId) {
          console.warn('⚠️  Skipping item without videoId:', item.id);
          return null;
        }

        return {
          videoId,
          title: item.snippet?.title || 'Untitled',
          channelTitle: item.snippet?.channelName || item.snippet?.channelTitle || 'Unknown Channel',
          publishedAt: item.snippet?.publishedAt,
          thumbnails: item.snippet?.thumbnails || {},
          description: item.snippet?.description || '',
        };
      }).filter(Boolean), // Remove any null items
      nextPageToken: response.data.nextPageToken || null,
      prevPageToken: response.data.prevPageToken || null,
      success: true,
    };

    // Log results
    console.log(`✅ YouTube search returned ${result.items.length} results for: "${q}"`);

    // Cache the result
    cache.set(cacheKey, { data: result, timestamp: now });

    res.json(result);
  } catch (error) {
    console.error('❌ YouTube API error:', {
      message: error.message,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
    });

    // Handle specific YouTube API errors
    if (error.response) {
      const status = error.response.status;
      const errorData = error.response.data;

      if (status === 403) {
        // Could be quota exceeded or invalid key
        const errorMsg = errorData?.error?.message || '';
        if (errorMsg.includes('quota')) {
          return res.status(403).json({ 
            error: 'YouTube API quota exceeded. Please try again later.',
            items: [],
            success: false 
          });
        }
        return res.status(403).json({ 
          error: 'YouTube API error: Invalid API key or insufficient permissions.',
          items: [],
          success: false 
        });
      } else if (status === 400) {
        // YouTube may return 400 for several reasons (including invalid API key)
        const ytMessage = errorData?.error?.message || errorData?.error || '';
        const lowerMsg = (ytMessage || '').toLowerCase();
        if (lowerMsg.includes('api key') || lowerMsg.includes('invalid') || lowerMsg.includes('unauthorized')) {
          return res.status(500).json({
            error: 'YouTube API key not valid or not configured. Contact administrator.',
            items: [],
            success: false,
          });
        }

        return res.status(400).json({ 
          error: 'Invalid search query. Please check your search terms.',
          items: [],
          success: false 
        });
      } else if (status === 401) {
        return res.status(401).json({ 
          error: 'YouTube API authentication failed.',
          items: [],
          success: false 
        });
      }
    }

    // Generic error response
    res.status(500).json({ 
      error: 'Failed to search YouTube videos. Please try again.',
      items: [],
      success: false 
    });
  }
};
