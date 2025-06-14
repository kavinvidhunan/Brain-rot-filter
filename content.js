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
