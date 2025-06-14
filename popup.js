document.addEventListener('DOMContentLoaded', () => {
  const ytTimeText = document.getElementById('yt-time');
  const videoCountText = document.getElementById('video-count');
  const focusBtn = document.getElementById('focus-toggle');

  chrome.storage.local.get(['ytTimeToday', 'videoCount', 'focusMode', 'lastRecordedDate'], (data) => {
    const currentDate = new Date().toDateString();
    let ytTime = data.ytTimeToday || 0;
    let videoCount = data.videoCount || 0;

    // Reset values if it's a new day
    if (data.lastRecordedDate !== currentDate) {
      ytTime = 0;
      videoCount = 0;
      chrome.storage.local.set({
        ytTimeToday: ytTime,
        videoCount: videoCount,
        lastRecordedDate: currentDate
      });
    }

    ytTimeText.textContent = `${ytTime} min`;
    videoCountText.textContent = videoCount;
    focusBtn.textContent = data.focusMode ? 'Disable Focus Mode' : 'Enable Focus Mode';
  });

  focusBtn.addEventListener('click', () => {
    chrome.storage.local.get(['focusMode'], (data) => {
      const newMode = !data.focusMode;
      chrome.storage.local.set({ focusMode: newMode }, () => {
        focusBtn.textContent = newMode ? 'Disable Focus Mode' : 'Enable Focus Mode';
      });
    });
  });
});
