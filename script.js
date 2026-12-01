const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href");
    if (targetId.length < 2) return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// WhatsApp form submit handler
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = contactForm.querySelector("#name").value.trim();
    const phone = contactForm.querySelector("#phone").value.trim();
    const email = contactForm.querySelector("#email").value.trim();
    const message = contactForm.querySelector("#message").value.trim();

    const whatsappNumber = "918888888888"; // ← your number

    const text = encodeURIComponent(
      `Hello Ace Coaching Center,\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nMessage: ${message}`
    );

    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, "_blank", "noopener");
    contactForm.reset();
    showToast("Thanks! Opening WhatsApp to send your inquiry…");
  });
}

// Course buttons
document.querySelectorAll(".course-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const course = btn.dataset.course || "This course";
    showToast(`${course}: full details coming soon. Call us to enroll today!`);
  });
});

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
