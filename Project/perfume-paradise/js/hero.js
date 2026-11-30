// Hero carousel: previous, next and dot buttons. No autoplay.
var slides = document.querySelectorAll('.hero__slide');
var dots = document.querySelectorAll('.hero__dot');
var current = 0;

function show(index) {
  current = (index + slides.length) % slides.length;

  for (var i = 0; i < slides.length; i++) {
    var active = i === current;
    slides[i].classList.toggle('is-active', active);
    slides[i].setAttribute('aria-hidden', active ? 'false' : 'true');
    dots[i].setAttribute('aria-current', active ? 'true' : 'false');

    // keep links in hidden slides out of the tab order
    var links = slides[i].querySelectorAll('a');
    for (var j = 0; j < links.length; j++) {
      links[j].tabIndex = active ? 0 : -1;
    }
  }
}

document.getElementById('hero-prev').addEventListener('click', function () {
  show(current - 1);
});

document.getElementById('hero-next').addEventListener('click', function () {
  show(current + 1);
});

for (var d = 0; d < dots.length; d++) {
  (function (n) {
    dots[n].addEventListener('click', function () {
      show(n);
    });
  })(d);
}

show(0);
