function hideVideos() {
  const videos = document.querySelectorAll('ytd-video-renderer');
  videos.forEach(video => {
    video.style.display = 'none';
  });
}

chrome.storage.local.get(['focusMode'], (data) => {
  if (data.focusMode) {
    console.log('Focus Mode enabled — hiding videos');

    // Hide videos now
    hideVideos();

    // Watch for new videos added dynamically
    const observer = new MutationObserver(() => {
      hideVideos();
    });

    observer.observe(document.body, { childList: true, subtree: true });
  } else {
    console.log('Focus Mode disabled — no action');
  }
});
const brainrotWords = [
  'skibidi', 'rizz', 'fanum tax', 'sigma', 'npc', 'cap', 'gyatt', 'ratioed',
  'pov', 'sus', 'finsta', 'fyp', 'simp', 'stan', 'yeet', 'bussin',
  'flex', 'thirst trap', 'ghosting', 'clout'
];

// Function to check if title contains any brainrot word

function containsBrainrot(title) {
  title = title.toLowerCase();
  return brainrotWords.some(word => title.includes(word));
  
}

function hideVideos() {
  const videos = document.querySelectorAll('ytd-video-renderer, ytd-grid-video-renderer');
  videos.forEach(video => {
    const titleElement = video.querySelector('#video-title');
    if (titleElement) {
      const titleText = titleElement.textContent || '';

      if (containsBrainrot(titleText)) {
        // Only count and hide if not already flagged
        if (!video.hasAttribute('data-brainrot-flagged')) {
          video.style.display = 'none';
          video.setAttribute('data-brainrot-flagged', 'true'); // Mark as flagged
          console.log('Hiding video with title:', titleText);

          // Increment videoCount
          chrome.storage.local.get(['videoCount'], (data) => {
            const count = data.videoCount || 0;
            chrome.storage.local.set({ videoCount: count + 1 });
          });
        }
      } else {
        video.style.display = ''; // Show if not flagged
      }
    }
  });
}


// === Tracking watch time ===
let watchStart = null;
let timerInterval = null;

function startWatchTimeTracker() {
  if (watchStart !== null) return;

  watchStart = Date.now();
  timerInterval = setInterval(() => {
    const elapsed = Math.floor((Date.now() - watchStart) / 1000 / 60); // in minutes
    chrome.storage.local.get(['ytTimeToday'], (data) => {
      const previous = data.ytTimeToday || 0;
      chrome.storage.local.set({ ytTimeToday: previous + elapsed });
    });
    watchStart = Date.now(); // reset start point
  }, 15000); // updates every 15 seconds
}

function stopWatchTimeTracker() {
  if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  if (watchStart !== null) {
    const elapsed = Math.floor((Date.now() - watchStart) / 1000 / 60); // in minutes
    chrome.storage.local.get(['ytTimeToday'], (data) => {
      const previous = data.ytTimeToday || 0;
      chrome.storage.local.set({ ytTimeToday: previous + elapsed });
    });
    watchStart = null;
  }
}

// Detect video element presence
const observer = new MutationObserver(() => {
  const video = document.querySelector('video');
  if (video && video.duration > 0) {
    startWatchTimeTracker();
  } else {
    stopWatchTimeTracker();
  }
});
observer.observe(document.body, { childList: true, subtree: true });
setInterval(hideVideos, 1000);
