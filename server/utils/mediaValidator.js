const axios = require('axios');

/**
 * Validates and converts YouTube URLs to embed format
 * @param {string} url - The URL to validate/convert
 * @returns {string|null} - Converted embed URL or null if invalid
 */
function convertYouTubeUrl(url) {
  if (!url) return null;

  try {
    // Ensure HTTPS
    let cleanUrl = url.replace(/^http:/, 'https:');

    // Convert watch URL to embed
    if (cleanUrl.includes('youtube.com/watch?v=')) {
      const videoId = cleanUrl.split('v=')[1]?.split('&')[0];
      if (videoId && videoId.length === 11) {
        return `https://www.youtube.com/embed/${videoId}`;
      }
    }

    // Already embed URL
    if (cleanUrl.includes('youtube.com/embed/')) {
      return cleanUrl;
    }

    return null;
  } catch (error) {
    console.error('Error converting YouTube URL:', error);
    return null;
  }
}

/**
 * Validates if a URL is accessible
 * @param {string} url - URL to check
 * @returns {Promise<boolean>} - True if accessible
 */
async function validateUrl(url) {
  if (!url) return false;

  try {
    const response = await axios.head(url, {
      timeout: 5000,
      headers: {
        'User-Agent': 'FitXcel-Media-Validator/1.0'
      }
    });
    return response.status === 200;
  } catch (error) {
    console.error(`URL validation failed for ${url}:`, error.message);
    return false;
  }
}

/**
 * Validates and processes exercise media URLs
 * @param {Object} exercise - Exercise object with media URLs
 * @returns {Object} - Processed exercise with validated media
 */
async function validateExerciseMedia(exercise) {
  const processed = { ...exercise };

  // Process video URL
  if (exercise.videoUrl) {
    const convertedUrl = convertYouTubeUrl(exercise.videoUrl);
    if (convertedUrl) {
      const isValid = await validateUrl(convertedUrl);
      if (isValid) {
        processed.videoUrl = convertedUrl;
      } else {
        console.log(`Invalid video URL for exercise ${exercise.name}: ${exercise.videoUrl}`);
        processed.videoUrl = null;
      }
    } else {
      console.log(`Invalid YouTube URL format for exercise ${exercise.name}: ${exercise.videoUrl}`);
      processed.videoUrl = null;
    }
  }

  // Validate thumbnail URL
  if (exercise.thumbnailUrl) {
    const isValid = await validateUrl(exercise.thumbnailUrl);
    if (!isValid) {
      console.log(`Invalid thumbnail URL for exercise ${exercise.name}: ${exercise.thumbnailUrl}`);
      processed.thumbnailUrl = null;
    }
  }

  // Validate GIF URL
  if (exercise.gifUrl) {
    const isValid = await validateUrl(exercise.gifUrl);
    if (!isValid) {
      console.log(`Invalid GIF URL for exercise ${exercise.name}: ${exercise.gifUrl}`);
      processed.gifUrl = null;
    }
  }

  return processed;
}

/**
 * Media sanity check for all exercises
 * @param {Array} exercises - Array of exercise objects
 * @returns {Object} - Report with valid/invalid counts and details
 */
async function runMediaSanityCheck(exercises) {
  console.log('Running media sanity check...');

  const report = {
    total: exercises.length,
    valid: 0,
    invalid: 0,
    details: []
  };

  for (const exercise of exercises) {
    const processed = await validateExerciseMedia(exercise);

    const hasValidMedia = processed.thumbnailUrl || processed.gifUrl || processed.videoUrl;
    const hasVideo = !!processed.videoUrl;

    if (hasValidMedia) {
      report.valid++;
    } else {
      report.invalid++;
      report.details.push({
        name: exercise.name,
        id: exercise.id,
        issue: 'No valid media URLs found'
      });
    }

    if (!hasVideo && (exercise.category === 'Strength' || exercise.category === 'Cardio')) {
      report.details.push({
        name: exercise.name,
        id: exercise.id,
        issue: 'Missing video for strength/cardio exercise'
      });
    }
  }

  console.log(`Media sanity check complete:`);
  console.log(`- Total exercises: ${report.total}`);
  console.log(`- Valid media: ${report.valid}`);
  console.log(`- Invalid/missing media: ${report.invalid}`);

  if (report.details.length > 0) {
    console.log('Details:');
    report.details.forEach(detail => {
      console.log(`  - ${detail.name} (${detail.id}): ${detail.issue}`);
    });
  }

  return report;
}

module.exports = {
  convertYouTubeUrl,
  validateUrl,
  validateExerciseMedia,
  runMediaSanityCheck
};
