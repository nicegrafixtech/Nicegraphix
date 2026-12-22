// ============================================================
// NICEGRAFIXPHOTO — script.js
// Small, readable JavaScript. Three jobs:
//   1. Keep the footer year current.
//   2. Pre-select a service when an "Enquire" link is clicked.
//   3. Turn the enquiry form into a WhatsApp or email message.
//      (Static hosting has no backend, so nothing is submitted
//      to a server — the visitor reviews and sends it themselves.)
// ============================================================

// --- 1. Footer year -------------------------------------------------
document.getElementById("year").textContent = new Date().getFullYear();

// --- 2. Pre-select the service from an "Enquire" link ---------------
const serviceSelect = document.getElementById("field-service");
document.querySelectorAll("[data-service]").forEach((link) => {
  link.addEventListener("click", () => {
    serviceSelect.value = link.dataset.service;
  });
});

// --- 3. Enquiry form -> WhatsApp / email ----------------------------
const WHATSAPP_NUMBER = "2347018693014"; // +234 701 869 3014, digits only for wa.me
const EMAIL = "Nicetech667@gmail.com";

const form = document.getElementById("enquiry-form");
const note = document.getElementById("form-note");

// Remember which button was pressed ("whatsapp" or "email").
let channel = "whatsapp";
form.querySelectorAll("button[data-channel]").forEach((button) => {
  button.addEventListener("click", () => { channel = button.dataset.channel; });
});

form.addEventListener("submit", (event) => {
  event.preventDefault(); // we handle sending ourselves, see below

  const name = document.getElementById("field-name").value.trim();
  const business = document.getElementById("field-business").value.trim();
  const service = serviceSelect.value;
  const budget = document.getElementById("field-budget").value.trim();
  const message = document.getElementById("field-message").value.trim();

  // Simple validation with a friendly, specific message.
  if (!name || !service || !message) {
    note.textContent = "Please add your name, choose a service, and tell us about your project.";
    return;
  }
  note.textContent = "";

  // Build one clear message from the fields.
  const lines = [
    "Hello NICEGRAFIXPHOTO, I'd like to discuss a project.",
    "",
    `Name: ${name}`,
    business ? `Business: ${business}` : null,
    `Service needed: ${service}`,
    budget ? `Budget range: ${budget}` : null,
    "",
    message,
  ].filter(Boolean); // drop empty optional lines
  const text = lines.join("\n");

  if (channel === "whatsapp") {
    // wa.me opens WhatsApp with the message prefilled.
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  } else {
    // mailto: opens the visitor's mail app with subject + body prefilled.
    const subject = `Project enquiry — ${service} — NICEGRAFIXPHOTO`;
    window.location.href =
      `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  }
});
