// A Short opens in the normal player, the bare Shorts feed goes home.
const leaveShorts = (url) => {
  const m = new URL(url).pathname.match(/^\/shorts(?:\/([\w-]+))?\/?$/);
  if (m) location.replace(m[1] ? '/watch?v=' + m[1] : '/');
};

// A full page load lands here before anything is drawn.
leaveShorts(location.href);

// YouTube changes pages without a reload, and those never run the line above.
navigation.addEventListener('navigate', (e) => leaveShorts(e.destination.url));

// The Shorts filter chip has no attribute to select on, only its text.
new MutationObserver(() => {
  for (const chip of document.querySelectorAll('yt-chip-cloud-chip-renderer, chip-view-model')) {
    chip.style.setProperty('display', chip.textContent.trim() === 'Shorts' ? 'none' : '', 'important');
  }
}).observe(document, { childList: true, subtree: true });
