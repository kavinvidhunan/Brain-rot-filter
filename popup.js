document.addEventListener('DOMContentLoaded', () => {
  chrome.storage.local.get(['ytTimeToday', 'videoCount', 'focusMode'], (data) => {
    document.getElementById('yt-time').textContent = `${data.ytTimeToday || 0} min`;
    document.getElementById('video-count').textContent = data.videoCount || 0;

    const focusBtn = document.getElementById('focus-toggle');
    focusBtn.textContent = data.focusMode ? 'Disable Focus Mode' : 'Enable Focus Mode';

    focusBtn.addEventListener('click', () => {
      chrome.storage.local.get(['focusMode'], (data) => {
        const newMode = !data.focusMode;
        chrome.storage.local.set({ focusMode: newMode }, () => {
          focusBtn.textContent = newMode ? 'Disable Focus Mode' : 'Enable Focus Mode';
        });
      });
    });
  });
});
