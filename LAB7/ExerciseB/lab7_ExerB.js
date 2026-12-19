// ----- Progress bar for the form -----
const fields = document.querySelectorAll(".field");
const bar = document.getElementById("bar");
const percent = document.getElementById("percent");
const readyMessage = document.getElementById("readyMessage");
const form = document.getElementById("joinForm");

// Count the filled fields, each one is 25%
function updateProgress() {
  let filled = 0;

  for (let i = 0; i < fields.length; i++) {
    if (fields[i].value.trim() !== "") {
      filled++;
    }
  }

  let progress = filled * 25;
  bar.style.width = progress + "%";
  percent.textContent = progress + "%";

  // show the message only at 100%
  if (progress === 100) {
    readyMessage.textContent = "Ready to submit!";
  } else {
    readyMessage.textContent = "";
  }
}

// Update when the user types or chooses something
for (let i = 0; i < fields.length; i++) {
  fields[i].addEventListener("input", updateProgress);
  fields[i].addEventListener("change", updateProgress);
}

// ----- Submit the form -----
form.addEventListener("submit", function (event) {
  event.preventDefault();
  alert("Thank you for joining KampusFit!");
  form.reset();
  updateProgress();
});