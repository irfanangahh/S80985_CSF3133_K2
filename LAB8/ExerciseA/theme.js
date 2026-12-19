// 1. Show the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Close the mobile menu after a link is tapped
var menu = document.getElementById("mainMenu");
var navLinks = document.querySelectorAll("#mainMenu .nav-link");

for (var i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function () {
    if (menu.classList.contains("show")) {
      var bsMenu = bootstrap.Collapse.getOrCreateInstance(menu);
      bsMenu.hide();
    }
  });
}

// 3. Highlight the nav link of the section on screen
var sections = document.querySelectorAll("#home, #about, #rooms, #contact");

window.addEventListener("scroll", function () {
  var current = "home";

  for (var i = 0; i < sections.length; i++) {
    var top = sections[i].offsetTop - 100;
    if (window.scrollY >= top) {
      current = sections[i].id;
    }
  }

  for (var j = 0; j < navLinks.length; j++) {
    navLinks[j].classList.remove("active");
    if (navLinks[j].getAttribute("href") === "#" + current) {
      navLinks[j].classList.add("active");
    }
  }
});

// 4. Form validation and success alert
var form = document.getElementById("bookingForm");
var successAlert = document.getElementById("successAlert");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (form.checkValidity() === false) {
    event.stopPropagation();
    successAlert.classList.add("d-none");
    form.classList.add("was-validated");
  } else {
    successAlert.classList.remove("d-none");
    form.classList.remove("was-validated");
    form.reset();
  }
});