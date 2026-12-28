(() => {
  const video = document.querySelector(".demo-player video");
  const button = document.querySelector(".demo-play");
  if (!video?.canPlayType("video/mp4") || !button) return;

  // Keep the browser's controls as the fallback when scripts are disabled.
  video.controls = false;
  button.hidden = false;
  function playDemo() {
    button.hidden = true;
    video.controls = true;
    video.focus({ preventScroll: true });
    video.play().catch(() => {
      // The native controls remain available if playback was interrupted.
    });
  }

  button.addEventListener("click", playDemo);
  document.querySelector('.hero-actions a[href="#demo"]').addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    document.getElementById("demo").scrollIntoView({ block: "center" });
    playDemo();
  });
})();
