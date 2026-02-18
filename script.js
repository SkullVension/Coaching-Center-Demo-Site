// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href");
    const target = document.querySelector(targetId);

    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});


// WhatsApp form submit handler
const contactForm = document.querySelector(".contact form");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = contactForm.querySelector('input[type="text"]').value;
    const phone = contactForm.querySelector('input[type="tel"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const message = contactForm.querySelector("textarea").value;

    const whatsappNumber = "918888888888"; // <-- your number

    const text = encodeURIComponent(
      `Hello Ace Coaching Center,\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nMessage: ${message}`
    );

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${text}`;

    // open in new tab
    window.open(whatsappURL, "_blank");

    contactForm.reset();
  });
}


// Course buttons click effect
document.querySelectorAll(".course-card button").forEach(btn => {
  btn.addEventListener("click", function () {
    alert("Course details coming soon!\n( Demo website )");
  });
});


// Simple scroll animation (fade-in)
const sections = document.querySelectorAll("section");

const revealOnScroll = () => {
  const windowHeight = window.innerHeight;

  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop < windowHeight - 100) {
      section.classList.add("show");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
revealOnScroll(); // run once on load
