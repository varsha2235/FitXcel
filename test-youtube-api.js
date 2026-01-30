// Simple test script for YouTube search API
// Run with: node test-youtube-api.js

const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

async function testYouTubeSearch() {
  console.log('🧪 Testing YouTube Search API...\n');

  try {
    // Test 1: Valid search query
    console.log('Test 1: Valid search query "yoga workout"');
    const response = await axios.get(`${BASE_URL}/api/youtube-search?q=yoga%20workout`);
    console.log('✅ Status:', response.status);
    console.log('✅ Items returned:', response.data.items?.length || 0);
    if (response.data.items && response.data.items.length > 0) {
      console.log('✅ First item:', {
        videoId: response.data.items[0].videoId,
        title: response.data.items[0].title.substring(0, 50) + '...',
        channelTitle: response.data.items[0].channelTitle,
        publishedAt: response.data.items[0].publishedAt
      });
    }
    console.log('✅ Next page token:', response.data.nextPageToken ? 'Present' : 'None');
    console.log('');

    // Test 2: Pagination
    if (response.data.nextPageToken) {
      console.log('Test 2: Pagination with nextPageToken');
      const pageResponse = await axios.get(`${BASE_URL}/api/youtube-search?q=yoga%20workout&pageToken=${response.data.nextPageToken}`);
      console.log('✅ Status:', pageResponse.status);
      console.log('✅ Items returned:', pageResponse.data.items?.length || 0);
      console.log('✅ Prev page token:', pageResponse.data.prevPageToken ? 'Present' : 'None');
      console.log('');
    }

    // Test 3: Empty query
    console.log('Test 3: Empty query');
    try {
      await axios.get(`${BASE_URL}/api/youtube-search?q=`);
      console.log('❌ Should have failed');
    } catch (error) {
      console.log('✅ Correctly rejected empty query:', error.response?.status, error.response?.data?.error);
    }
    console.log('');

    // Test 4: Invalid query
    console.log('Test 4: Invalid query');
    try {
      await axios.get(`${BASE_URL}/api/youtube-search`);
      console.log('❌ Should have failed');
    } catch (error) {
      console.log('✅ Correctly rejected missing query:', error.response?.status, error.response?.data?.error);
    }
    console.log('');

    console.log('🎉 All tests completed!');

  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
    if (error.response?.data?.error === 'YouTube API key not configured') {
      console.log('\n💡 To run full tests:');
      console.log('1. Get YouTube Data API v3 key from Google Cloud Console');
      console.log('2. Create server/.env file with: YOUTUBE_API_KEY=your_key_here');
      console.log('3. Restart the server');
    }
  }
}

testYouTubeSearch();
