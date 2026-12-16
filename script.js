"use strict";

/* ---------- Active nav highlighting ---------- */
const currentPage = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".main-nav a").forEach((link) => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  }
});

/* ---------- Smooth scrolling for in-page anchor links ---------- */
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href").slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#${targetId}`);
    }
  });
});

/* ---------- Footer year ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------- Copy-email button (Contact page) ---------- */
const copyEmailBtn = document.getElementById("copyEmail");
const copyFeedback = document.getElementById("copyFeedback");
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = "hassaan2980@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      copyFeedback.textContent = "Copied!";
    } catch (error) {
      // Clipboard API unavailable (e.g. non-secure context): fall back to a prompt-free message.
      copyFeedback.textContent = `Email: ${email}`;
    }
    setTimeout(() => {
      copyFeedback.textContent = "";
    }, 3000);
  });
}

/* ---------- Contact form validation (no backend) ---------- */
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  const fields = {
    name: {
      input: document.getElementById("name"),
      error: document.getElementById("nameError"),
      validate: (value) => (value.trim().length >= 2 ? "" : "Please enter your name (at least 2 characters)."),
    },
    email: {
      input: document.getElementById("email"),
      error: document.getElementById("emailError"),
      validate: (value) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? "" : "Please enter a valid email address.",
    },
    message: {
      input: document.getElementById("message"),
      error: document.getElementById("messageError"),
      validate: (value) => (value.trim().length >= 10 ? "" : "Please write a message of at least 10 characters."),
    },
  };
  const success = document.getElementById("formSuccess");

  function validateField(field) {
    const message = field.validate(field.input.value);
    field.error.textContent = message;
    field.input.classList.toggle("invalid", Boolean(message));
    return !message;
  }

  Object.values(fields).forEach((field) => {
    field.input.addEventListener("input", () => {
      if (field.error.textContent) validateField(field);
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const results = Object.values(fields).map(validateField);
    if (results.every(Boolean)) {
      const name = fields.name.input.value.trim();
      success.textContent = `Thank you, ${name}! Your message passed validation. This demo form has no backend, so please also email me at hassaan2980@gmail.com for a real reply.`;
      success.hidden = false;
      contactForm.reset();
    } else {
      success.hidden = true;
      const firstInvalid = Object.values(fields).find((field) => field.error.textContent);
      if (firstInvalid) firstInvalid.input.focus();
    }
  });
}
