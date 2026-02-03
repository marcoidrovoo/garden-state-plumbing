const navToggle = document.querySelector(".mobile-toggle");
const mobileMenu = document.querySelector(".mobile-menu");

if (navToggle && mobileMenu) {
  navToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("is-open");
  });
}

const scrollLinks = document.querySelectorAll("[data-scroll]");
scrollLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (targetId && targetId.startsWith("#")) {
      const section = document.querySelector(targetId);
      if (section) {
        event.preventDefault();
        section.scrollIntoView({ behavior: "smooth" });
        if (mobileMenu) {
          mobileMenu.classList.remove("is-open");
        }
      }
    }
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));

const forms = document.querySelectorAll("form[data-validate]");
forms.forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const requiredFields = form.querySelectorAll("[required]");
    let isValid = true;

    requiredFields.forEach((field) => {
      field.classList.remove("field-error");
      if (!field.value.trim()) {
        isValid = false;
        field.classList.add("field-error");
      }
    });

    const emailField = form.querySelector("input[type='email']");
    if (emailField && emailField.value) {
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value);
      if (!emailValid) {
        isValid = false;
        emailField.classList.add("field-error");
      }
    }

    const successMessage = form.parentElement.querySelector(".success");
    if (isValid && successMessage) {
      successMessage.style.display = "block";
      form.reset();
    }
  });
});

const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach((item) => {
  const button = item.querySelector(".faq-question");
  button.addEventListener("click", () => {
    item.classList.toggle("active");
  });
});
