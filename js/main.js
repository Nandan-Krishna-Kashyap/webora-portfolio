/* WEBORA static site interactions. */
const WEBORA_CONTACT_EMAIL = "nandan.websolutions@gmail.com";

const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuButton && siteNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    siteNav.classList.toggle("is-open", !isOpen);
  });
  siteNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      siteNav.classList.remove("is-open");
    }
  });
}

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const revealItems = document.querySelectorAll(".project-card, .service-list article, .tool-grid article");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => {
    item.setAttribute("data-reveal", "");
    revealObserver.observe(item);
  });
}

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = document.querySelector("#form-status");
    if (!contactForm.reportValidity()) return;
    if (!WEBORA_CONTACT_EMAIL || WEBORA_CONTACT_EMAIL.includes("example.com")) {
      status.textContent = "Please check the email address before sending.";
      status.dataset.state = "error";
      return;
    }
    const formData = new FormData(contactForm);
    const subject = `Website enquiry from ${formData.get("name")}`;
    const body = [`Name: ${formData.get("name")}`, `Email: ${formData.get("email")}`, `Business: ${formData.get("business") || "Not provided"}`, "", formData.get("message")].join("\n");
    window.location.href = `mailto:${WEBORA_CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = "Your email app should open with the enquiry ready to send. If it doesn’t, email nandan.websolutions@gmail.com.";
    status.dataset.state = "success";
  });
}
