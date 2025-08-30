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
// === SynapSafe Extension Script (content.js) ===

// --- CONFIGURATION ---
const brainrotWords = [
  'skibidi', 'rizz', 'fanum tax', 'sigma', 'npc', 'cap', 'gyatt',
  'ratioed', 'pov', 'sus', 'finsta', 'fyp', 'simp', 'stan', 'yeet',
  'bussin', 'flex', 'thirst trap', 'ghosting', 'clout',
  'brainrot', 'memes', 'sussy', 'drip', 'Brain rot', 'Brainrot', 'brain rot', 'toilet', 'DaFuqBoom', 'Tung', 'Sahur'
];

// --- UTILITY: Check if title contains brainrot keywords ---
function containsBrainrot(title) {
  title = title.toLowerCase();
  return brainrotWords.some(word => title.includes(word));
}

// --- MAIN FUNCTION: Hide flagged videos ---
function hideVideos() {
  const videos = document.querySelectorAll('ytd-video-renderer, ytd-grid-video-renderer');

  videos.forEach(video => {
    const titleElement = video.querySelector('#video-title');
    if (titleElement) {
      const titleText = titleElement.textContent || '';

      if (containsBrainrot(titleText)) {
        if (!video.classList.contains('synapsafe-flagged')) {
          video.classList.add('synapsafe-flagged'); // Prevent duplicate hiding
          video.style.display = 'none';
          console.log('Hiding video with title:', titleText);

          // Increment flagged video count
          chrome.storage.local.get(['videoCount'], (data) => {
            const count = data.videoCount || 0;
            chrome.storage.local.set({ videoCount: count + 1 });
          });
        }
      } else {
        video.style.display = ''; // Show unflagged videos
      }
    }
  });
}

// --- FOCUS MODE ACTIVATION ---
chrome.storage.local.get(['focusMode'], (data) => {
  if (data.focusMode) {
    console.log('Focus Mode enabled = hiding videos');
    hideVideos();

    // Observe dynamic page changes (e.g. scrolling)
    const observer = new MutationObserver(() => hideVideos());
    observer.observe(document.body, { childList: true, subtree: true });

  } else {
    console.log('Focus Mode disabled = no action');
  }
});

// --- TIME TRACKING ---
setInterval(() => {
  chrome.storage.local.get(['ytTimeToday', 'lastRecordedDate'], (data) => {
    const currentDate = new Date().toDateString();
    const lastDate = data.lastRecordedDate;
    let ytTime = data.ytTimeToday || 0;

    // Reset time if it's a new day
    if (lastDate !== currentDate) {
      ytTime = 0;
    }

    chrome.storage.local.set({
      ytTimeToday: ytTime + 1,
      lastRecordedDate: currentDate
    });
  });
}, 60000); // Add 1 minute every 60 seconds of activity

// Reset YouTube time
document.getElementById('resetTimeBtn').addEventListener('click', () => {
  chrome.storage.local.set({
    ytTimeToday: 0,
    lastRecordedDate: new Date().toDateString()
  }, () => {
    console.log('YouTube time reset to 0');
    document.getElementById('timeDisplay').textContent = "Today's time: 0 min";
  });
});

// Reset flagged videos
document.getElementById('resetVideosBtn').addEventListener('click', () => {
  chrome.storage.local.set({ videoCount: 0 }, () => {
    console.log('Flagged videos reset to 0');
    document.getElementById('videoCountDisplay').textContent = "Flagged videos: 0";

    // Send message to content script to unhide all
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      chrome.tabs.sendMessage(tabs[0].id, { action: "resetVideos" });
    });
  });
});

// Show current stats when popup opens
chrome.storage.local.get(['ytTimeToday', 'videoCount'], (data) => {
  const ytTime = data.ytTimeToday || 0;
  const flagged = data.videoCount || 0;

  document.getElementById('timeDisplay').textContent = `Today's time: ${ytTime} min`;
  document.getElementById('videoCountDisplay').textContent = `Flagged videos: ${flagged}`;
});
