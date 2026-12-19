// ----- Automatic slideshow -----
let slideIndex = 0;

function showSlides() {
  let slides = document.getElementsByClassName("slide");

  // hide all slides
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  // show the current slide
  slides[slideIndex].style.display = "block";

  // go to the next slide, back to the first after the last
  slideIndex++;
  if (slideIndex >= slides.length) {
    slideIndex = 0;
  }

  // change slide every 3 seconds
  setTimeout(showSlides, 3000);
}

showSlides();

// ----- Progress bar -----
let progress = 0;
const bar = document.getElementById("bar");
const percent = document.getElementById("percent");
const message = document.getElementById("fullMessage");
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");

// Update the bar and the percentage text
function updateBar() {
  bar.style.width = progress + "%";
  percent.textContent = progress + "%";
}

// Join button adds 10%
joinBtn.addEventListener("click", function () {
  if (progress < 100) {
    progress += 10;
    updateBar();
  }

  // at 100% show message and disable the button
  if (progress >= 100) {
    message.textContent = "Registration full!";
    joinBtn.disabled = true;
  }
});

// Reset button sets everything back to start
resetBtn.addEventListener("click", function () {
  progress = 0;
  updateBar();
  message.textContent = "";
  joinBtn.disabled = false;
});

// ----- FAQ (each question opens and closes by itself) -----
const buttons = document.querySelectorAll(".collapsible");

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    // the answer is the div right after the button
    const panel = this.nextElementSibling;

    if (panel.style.display === "block") {
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
}