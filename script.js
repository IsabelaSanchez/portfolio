// hone menu 
const menuButton = document.getElementById("menu-button");
const nav = document.getElementById("main-nav");

menuButton.addEventListener("click", function () {
  nav.classList.toggle("open");
  const isOpen = nav.classList.contains("open");
  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.textContent = isOpen ? "Close" : "Menu";
});

// Accessibility panel: Easy read and High contrast 
const a11yButton = document.getElementById("a11y-button");
const a11yPanel = document.getElementById("a11y-panel");

a11yButton.addEventListener("click", function () {
  a11yPanel.hidden = !a11yPanel.hidden;
  a11yButton.setAttribute("aria-expanded", !a11yPanel.hidden);
});

// Each checkbox adds a class to <body>
// The choice is saved so it stays when you visit another page.
for (const name of ["easy-read", "high-contrast"]) {
  const checkbox = document.getElementById(name);
  checkbox.checked = localStorage.getItem(name) === "on";
  document.body.classList.toggle(name, checkbox.checked);

  checkbox.addEventListener("change", function () {
    document.body.classList.toggle(name, checkbox.checked);
    localStorage.setItem(name, checkbox.checked ? "on" : "off");
  });
}

// Home: "Hola!" changes language when clicked 
const hola = document.getElementById("hola");

if (hola) {
  const greetings = [
    { text: "Hola!", lang: "es" },
    { text: "Allinllachu!", lang: "qu" },
    { text: "Hello!", lang: "en" },
  ];
  let current = 0;
  const holaText = document.getElementById("hola-text");

  hola.addEventListener("click", function () {
    current = (current + 1) % greetings.length; // 0, 1, 2, then back to 0
    holaText.textContent = greetings[current].text;
    holaText.lang = greetings[current].lang;
  });
}

//  Experiences: filter buttons show only matching cards
const filterButtons = document.querySelectorAll(".filters button");
const cards = document.querySelectorAll(".card");

for (const button of filterButtons) {
  button.addEventListener("click", function () {
    const field = button.dataset.field;

    for (const b of filterButtons) b.setAttribute("aria-pressed", b === button);
    for (const card of cards) card.hidden = field !== "all" && card.dataset.field !== field;
  });
}


// my Quechua button
const quechuaButton = document.getElementById("quechua-button");
const inQuechua = document.cookie.includes("googtrans=/en/qu");

if (inQuechua) {
  quechuaButton.textContent = "English";
  quechuaButton.lang = "en";
  const googleScript = document.createElement("script");
  googleScript.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  document.body.appendChild(googleScript);
}

function googleTranslateElementInit() {
  new google.translate.TranslateElement({ pageLanguage: "en" }, "google_translate_element");
}

quechuaButton.addEventListener("click", function () {
  // Turn Quechua on, or back off, then reload the page.
  const value = inQuechua ? "; max-age=0" : "";
  document.cookie = "googtrans=" + (inQuechua ? "" : "/en/qu") + "; path=/" + value;
  location.reload();
});
