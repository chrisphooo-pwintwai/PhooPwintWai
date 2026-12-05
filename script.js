
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

const characters = "01";
const fontSize = 16;

let columns = 0;
let drops = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  columns = Math.floor(canvas.width / fontSize);

  drops = Array.from(
    { length: columns },
    () => Math.random() * -50
  );
}

function drawMatrix() {
  // Transparent layer creates the fading trail
  //ctx.fillStyle = "rgba(2, 9, 13, 0.08)";
  ctx.fillStyle = "rgba(10, 25, 47, 0.08)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.font = `${fontSize}px monospace`;

  for (let i = 0; i < drops.length; i++) {
    const character =
      characters[Math.floor(Math.random() * characters.length)];

    const x = i * fontSize;
    const y = drops[i] * fontSize;

    /*ctx.fillStyle = Math.random() > 0.97
      ? "#d5ffdc"
      : "#36d66b";*/
    ctx.fillStyle = Math.random() > 0.97
  ? "#FFFFD0"
  : "#E4F542";

    ctx.fillText(character, x, y);

    // Reset stream after reaching the bottom
    if (y > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
  

    drops[i]++;
  }
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

setInterval(drawMatrix, 45);


const typingElement = document.querySelector(".typing");

const roles = [
  "Cybersecurity Student",
  "Network Engineer",
  "Full-Stack Developer",
  "IT support & Systems Administrator",
  "Cybersecurity Analyst"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeRole() {
  const currentRole = roles[roleIndex];

  if (deleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typingElement.textContent =
    currentRole.substring(0, charIndex);

  let speed = deleting ? 45 : 85;

  if (!deleting && charIndex === currentRole.length) {
    deleting = true;
    speed = 1500;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 400;
  }

  setTimeout(typeRole, speed);
}

typeRole();

// ===== Scroll Reveal Animation =====

const revealElements = document.querySelectorAll(
    ".section, .project-card, .skill-card, .timeline-item"
);

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.1
    }
);

revealElements.forEach(element => {
    element.classList.add("reveal");
    revealObserver.observe(element);
});

// ===== Active Navigation Highlight =====

const pageSections = document.querySelectorAll(
    "main[id], section[id]"
);

const navigationLinks = document.querySelectorAll(
    ".nav-links a"
);

function updateActiveNavigation() {

    let currentSection = "home";

    pageSections.forEach(section => {

        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop <= 200) {
            currentSection = section.id;
        }

    });

    if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5
    ) {
        currentSection = "contact";
    }

    navigationLinks.forEach(link => {

        const isActive =
            link.getAttribute("href") === "#" + currentSection;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }

    });
}

window.addEventListener("scroll", updateActiveNavigation);
window.addEventListener("resize", updateActiveNavigation);

updateActiveNavigation();
