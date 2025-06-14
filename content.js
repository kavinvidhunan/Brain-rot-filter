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
        video.style.display = 'none'; // Hide the video
        console.log('Hiding video with title:', titleText);
      } else {
        video.style.display = ''; // Show if not flagged
      }
    }
  });
}

// === Tracking watch time ===
let watchTimer = null;
let watchStart = null;
let currentVideoId = null;

function getVideoIdFromUrl() {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get('v');
}

function startWatchTimer() {
  if (watchTimer !== null) return;

  watchStart = Date.now();
  watchTimer = setInterval(() => {
    const elapsed = Date.now() - watchStart;
    chrome.storage.local.get(['watchTime'], (result) => {
      const previous = result.watchTime || 0;
      chrome.storage.local.set({ watchTime: previous + elapsed });
    });
    clearInterval(watchTimer);
    watchTimer = null;
  }, 15000); // save every 15 seconds
}

function stopWatchTimer() {
  if (watchTimer !== null) {
    clearInterval(watchTimer);
    watchTimer = null;
  }
  if (watchStart !== null) {
    const elapsed = Date.now() - watchStart;
    chrome.storage.local.get(['watchTime'], (result) => {
      const previous = result.watchTime || 0;
      chrome.storage.local.set({ watchTime: previous + elapsed });
    });
    watchStart = null;
  }
}

// Observe when video element starts playing
const observer = new MutationObserver(() => {
  const video = document.querySelector('video');
  const newVideoId = getVideoIdFromUrl();

  if (video && newVideoId !== currentVideoId) {
    currentVideoId = newVideoId;
    stopWatchTimer(); // stop timer for old video
    startWatchTimer(); // start new timer
  }

  if (!video) stopWatchTimer();
});
observer.observe(document.body, { childList: true, subtree: true });

chrome.storage.local.get(['flaggedCount'], (result) => {
  const current = result.flaggedCount || 0;
  chrome.storage.local.set({ flaggedCount: current + 1 });
});
