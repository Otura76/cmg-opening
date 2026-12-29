const introGif = document.getElementById("introGif");
const message = document.getElementById("message");
const replayButton = document.getElementById("replayButton");

// The approved GIF contains 15 frames at 900 ms each: 13.5 seconds.
const INTRO_DURATION_MS = 13500;
let revealTimer;

function playIntroduction() {
  window.clearTimeout(revealTimer);
  message.hidden = true;
  introGif.hidden = false;

  // The query string makes the browser load the GIF from its first frame.
  introGif.src = "assets/cmg-introduction.gif?restart=" + Date.now();

  revealTimer = window.setTimeout(() => {
    introGif.hidden = true;
    message.hidden = false;
  }, INTRO_DURATION_MS);
}

replayButton.addEventListener("click", playIntroduction);
playIntroduction();
