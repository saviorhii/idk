const video = document.getElementById("bg-video");

video.addEventListener("ended", () => {
  video.currentTime = 2.0; // Jumps past the white splash intro
  video.play();
});
