// Typing Animation

const texts = [
  "BCA Student",
  "AI Enthusiast",
  "Web Developer",
  "Future Software Engineer",
  "Continuous Learner"
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

  const typingElement = document.getElementById("typing");

  if (!typingElement) return;

  const currentText = texts[textIndex];

  if (!isDeleting) {
    typingElement.textContent =
      currentText.substring(0, charIndex + 1);

    charIndex++;

    if (charIndex === currentText.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1500);
      return;
    }

  } else {

    typingElement.textContent =
      currentText.substring(0, charIndex - 1);

    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      textIndex++;

      if (textIndex >= texts.length) {
        textIndex = 0;
      }
    }
  }

  setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();


// Scroll Reveal Animation

const observer = new IntersectionObserver(
(entries) => {

entries.forEach((entry) => {

if (entry.isIntersecting) {
entry.target.classList.add("show");
}

});

},
{
threshold: 0.15
}
);

document.querySelectorAll("section").forEach((section) => {
section.classList.add("fade-up");
observer.observe(section);
});


// Navbar Active Link

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

let current = "";

sections.forEach((section) => {

const sectionTop = section.offsetTop - 120;
const sectionHeight = section.clientHeight;

if (pageYOffset >= sectionTop) {
current = section.getAttribute("id");
}

});

navLinks.forEach((link) => {

link.classList.remove("active");

if (
link.getAttribute("href") === "#" + current
) {
link.classList.add("active");
}

});

});


// Smooth Scroll

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener("click", function (e) {

e.preventDefault();

document.querySelector(
this.getAttribute("href")
).scrollIntoView({
behavior: "smooth"
});

});

});