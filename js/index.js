// Dark and light mode
var html = document.documentElement;
var themeButton = document.getElementById("theme-toggle-button");

if (localStorage.getItem("theme") == "light") {
  html.classList.remove("dark");
} else {
  html.classList.add("dark");
}

themeButton.addEventListener("click", function () {
  if (html.classList.contains("dark")) {
    html.classList.remove("dark");
    localStorage.setItem("theme", "light");
  } else {
    html.classList.add("dark");
    localStorage.setItem("theme", "dark");
  }
});

// Active nav link while scrolling
var navLinks = document.querySelectorAll(".nav-links a");
var sections = document.querySelectorAll("main section");

window.addEventListener("scroll", function () {
  var currentId = "";

  for (var i = 0; i < sections.length; i++) {
    if (window.scrollY >= sections[i].offsetTop - 150) {
      currentId = sections[i].id;
    }
  }

  for (var j = 0; j < navLinks.length; j++) {
    navLinks[j].classList.remove("text-primary");
    navLinks[j].classList.remove("font-bold");

    if (navLinks[j].getAttribute("href") == "#" + currentId) {
      navLinks[j].classList.add("text-primary");
      navLinks[j].classList.add("font-bold");
    }
  }
});

// scrolling for nav links
for (var i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function (event) {
    event.preventDefault();
    var targetId = this.getAttribute("href");
    var target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
}

// Portfolio filters
var filterButtons = document.querySelectorAll(".portfolio-filter");
var portfolioItems = document.querySelectorAll(".portfolio-item");

for (var i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {
    for (var j = 0; j < filterButtons.length; j++) {
      filterButtons[j].classList.remove("active");
      filterButtons[j].setAttribute("aria-pressed", "false");
    }

    this.classList.add("active");
    this.setAttribute("aria-pressed", "true");
    var filter = this.getAttribute("data-filter");

    for (var k = 0; k < portfolioItems.length; k++) {
      if (
        filter == "all" ||
        portfolioItems[k].getAttribute("data-category") == filter
      ) {
        portfolioItems[k].style.display = "";
      } else {
        portfolioItems[k].style.display = "none";
      }
    }
  });
}

var carousel = document.getElementById("testimonials-carousel");
var cards = document.querySelectorAll(".testimonial-card");
var indicators = document.querySelectorAll(".carousel-indicator");
var currentSlide = 0;

function showSlide(index) {
  if (index < 0) {
    index = 3;
  }
  if (index > 3) {
    index = 0;
  }

  currentSlide = index;
  var cardWidth = cards[0].offsetWidth;
  carousel.style.transform = "translateX(-" + index * cardWidth + "px)";

  for (var i = 0; i < indicators.length; i++) {
    indicators[i].classList.remove("bg-accent");
    indicators[i].classList.add("bg-slate-400");
    indicators[i].setAttribute("aria-selected", "false");
  }

  indicators[index].classList.remove("bg-slate-400");
  indicators[index].classList.add("bg-accent");
  indicators[index].setAttribute("aria-selected", "true");
}

document
  .getElementById("next-testimonial")
  .addEventListener("click", function () {
    showSlide(currentSlide + 1);
  });

document
  .getElementById("prev-testimonial")
  .addEventListener("click", function () {
    showSlide(currentSlide - 1);
  });

for (var i = 0; i < indicators.length; i++) {
  indicators[i].addEventListener("click", function () {
    showSlide(parseInt(this.getAttribute("data-index")));
  });
}

window.addEventListener("resize", function () {
  showSlide(currentSlide);
});

// Settings sidebar
var settingsSidebar = document.getElementById("settings-sidebar");
var settingsToggle = document.getElementById("settings-toggle");
var closeSettings = document.getElementById("close-settings");

function openSettings(open) {
  if (open) {
    settingsSidebar.classList.remove("translate-x-full");
    settingsSidebar.classList.add("translate-x-0");
  } else {
    settingsSidebar.classList.add("translate-x-full");
    settingsSidebar.classList.remove("translate-x-0");
  }
  settingsSidebar.setAttribute("aria-hidden", open ? "false" : "true");
  settingsToggle.setAttribute("aria-expanded", open ? "true" : "false");
}

settingsToggle.addEventListener("click", function () {
  openSettings(settingsSidebar.getAttribute("aria-hidden") == "true");
});

closeSettings.addEventListener("click", function () {
  openSettings(false);
});

// Change font
var fontButtons = document.querySelectorAll(".font-option");

for (var i = 0; i < fontButtons.length; i++) {
  fontButtons[i].addEventListener("click", function () {
    var font = this.getAttribute("data-font");
    var fontFamily = "Tajawal";

    if (font == "alexandria") fontFamily = "Alexandria";
    if (font == "cairo") fontFamily = "Cairo";

    document.body.style.fontFamily = fontFamily + ", sans-serif";
    localStorage.setItem("font", font);

    for (var j = 0; j < fontButtons.length; j++) {
      fontButtons[j].classList.remove("active");
      fontButtons[j].setAttribute("aria-checked", "false");
    }
    this.classList.add("active");
    this.setAttribute("aria-checked", "true");
  });
}

var savedFont = localStorage.getItem("font");
if (savedFont == "alexandria") {
  document.body.style.fontFamily = "Alexandria, sans-serif";
}
if (savedFont == "cairo") {
  document.body.style.fontFamily = "Cairo, sans-serif";
}

// Change colors
var colors = [
  "#6366f1",
  "#3b82f6",
  "#10b981",
  "#f43f5e",
  "#f59e0b",
  "#8b5cf6",
  "#ef4444",
  "#14b8a6",
];
var colorGrid = document.getElementById("theme-colors-grid");

for (var i = 0; i < colors.length; i++) {
  var colorButton = document.createElement("button");
  colorButton.type = "button";
  colorButton.style.backgroundColor = colors[i];
  colorButton.style.width = "48px";
  colorButton.style.height = "48px";
  colorButton.style.borderRadius = "12px";
  colorButton.className = "border-2 border-transparent";
  colorButton.setAttribute("data-color", colors[i]);

  colorButton.addEventListener("click", function () {
    var color = this.getAttribute("data-color");
    html.style.setProperty("--color-primary", color);
    localStorage.setItem("color", color);

    var colorButtons = colorGrid.querySelectorAll("button");
    for (var j = 0; j < colorButtons.length; j++) {
      colorButtons[j].classList.remove("border-white");
    }
    this.classList.add("border-white");
  });

  colorGrid.appendChild(colorButton);
}

var savedColor = localStorage.getItem("color");
if (savedColor) {
  html.style.setProperty("--color-primary", savedColor);
}

// Reset settings
document
  .getElementById("reset-settings")
  .addEventListener("click", function () {
    html.classList.add("dark");
    html.style.removeProperty("--color-primary");
    document.body.style.fontFamily = "";
    localStorage.removeItem("theme");
    localStorage.removeItem("font");
    localStorage.removeItem("color");
  });

// Scroll to top button
var scrollTopButton = document.getElementById("scroll-to-top");

window.addEventListener("scroll", function () {
  if (window.scrollY > 400) {
    scrollTopButton.classList.remove("opacity-0");
    scrollTopButton.classList.remove("invisible");
  } else {
    scrollTopButton.classList.add("opacity-0");
    scrollTopButton.classList.add("invisible");
  }
});

scrollTopButton.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
