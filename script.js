// Toggle mobile menu (if you have mobile menu)

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");

if (menuToggle) {

  menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("show");

  });

}

// Contact form validation

const contactForm = document.getElementById("contact-form");

const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (e) => {

  e.preventDefault();

  const name = document.getElementById("name").value.trim();

  const email = document.getElementById("email").value.trim();

  const message = document.getElementById("message").value.trim();

  if (name && email && message && validateEmail(email)) {

    formStatus.textContent = "✅ Message sent successfully!";

    formStatus.style.color = "green";

    contactForm.reset();

    // Auto-hide message after 3 seconds

    setTimeout(() => {

      formStatus.textContent = "";

    }, 3000);

  } else if (!validateEmail(email)) {

    formStatus.textContent = "❌ Please enter a valid email address.";

    formStatus.style.color = "red";

  } else {

    formStatus.textContent = "❌ Please fill in all fields.";

    formStatus.style.color = "red";

  }

});