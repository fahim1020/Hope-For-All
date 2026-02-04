// Mobile Menu Toggle
function toggleMenu() {
  const mobileMenu = document.getElementById("mobileMenu");
  mobileMenu.classList.toggle("hidden");
}

// Close mobile menu when link is clicked
document.querySelectorAll("#mobileMenu a").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("mobileMenu").classList.add("hidden");
  });
});

// Donation Amount Selection
document.querySelectorAll(".donation-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    document
      .querySelectorAll(".donation-btn")
      .forEach((b) =>
        b.classList.remove("border-emerald-500", "bg-emerald-50")
      );
    this.classList.add("border-emerald-500", "bg-emerald-50");
    document.getElementById("amount").value = this.getAttribute("data-amount");
  });
});

// Form Validation
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function validateName(name) {
  return name.trim().length >= 2;
}

function validateAmount(amount) {
  return parseFloat(amount) > 0;
}

// Handle Donation
function handleDonation(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const amount = document.getElementById("amount").value;

  let isValid = true;

  // Validation
  if (!validateName(name)) {
    document.getElementById("nameError").textContent =
      "Please enter a valid name";
    document.getElementById("nameError").classList.add("show");
    isValid = false;
  } else {
    document.getElementById("nameError").classList.remove("show");
  }

  if (!validateEmail(email)) {
    document.getElementById("emailError").textContent =
      "Please enter a valid email";
    document.getElementById("emailError").classList.add("show");
    isValid = false;
  } else {
    document.getElementById("emailError").classList.remove("show");
  }

  if (!validateAmount(amount)) {
    document.getElementById("amountError").textContent =
      "Please enter a valid amount";
    document.getElementById("amountError").classList.add("show");
    isValid = false;
  } else {
    document.getElementById("amountError").classList.remove("show");
  }

  if (isValid) {
    // Simulate donation processing
    alert(
      `Thank you, ${name}! Your donation of $${amount} is being processed. Check your email at ${email} for confirmation.`
    );

    // Update progress bar (simulated)
    const currentAmount = parseInt(
      document.getElementById("currentAmount").textContent
    );
    const newAmount = Math.min(currentAmount + parseInt(amount), 25000);
    document.getElementById("currentAmount").textContent = newAmount;
    const percentage = (newAmount / 25000) * 100;
    document.querySelector(".progress-fill").style.width = percentage + "%";

    document.getElementById("donationForm").reset();
  }
}

// Handle Contact Form
function handleContact(e) {
  e.preventDefault();

  const name = document.getElementById("contactName").value;
  const email = document.getElementById("contactEmail").value;
  const message = document.getElementById("contactMessage").value;

  let isValid = true;

  if (!validateName(name)) {
    document.getElementById("contactNameError").textContent =
      "Please enter a valid name";
    document.getElementById("contactNameError").classList.add("show");
    isValid = false;
  } else {
    document.getElementById("contactNameError").classList.remove("show");
  }

  if (!validateEmail(email)) {
    document.getElementById("contactEmailError").textContent =
      "Please enter a valid email";
    document.getElementById("contactEmailError").classList.add("show");
    isValid = false;
  } else {
    document.getElementById("contactEmailError").classList.remove("show");
  }

  if (message.trim().length < 10) {
    document.getElementById("contactMessageError").textContent =
      "Message must be at least 10 characters";
    document.getElementById("contactMessageError").classList.add("show");
    isValid = false;
  } else {
    document.getElementById("contactMessageError").classList.remove("show");
  }

  if (isValid) {
    alert(
      `Thank you for your message! We'll get back to you soon at ${email}.`
    );
    document.getElementById("contactForm").reset();
  }
}

// Handle Newsletter
function handleNewsletter(e) {
  e.preventDefault();
  const email = e.target.querySelector('input[type="email"]').value;
  alert(
    `Thank you for subscribing! Check your email at ${email} for confirmation.`
  );
  e.target.reset();
}

// Scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("fade-in");
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe elements for animation
document
  .querySelectorAll(".card-hover, .counter, .testimonial-card")
  .forEach((el) => {
    observer.observe(el);
  });

// Smooth counter animation
function animateCounter(element, target, duration = 2000) {
  const start = parseInt(element.textContent.replace(/\D/g, ""));
  const increment = (target - start) / (duration / 16);
  let current = start;

  const counter = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target + "+";
      clearInterval(counter);
    } else {
      element.textContent = Math.floor(current) + "+";
    }
  }, 16);
}

// Trigger counters when section is visible
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && !entry.target.dataset.animated) {
      const counterNumbers = entry.target.querySelectorAll(".counter-number");
      counterNumbers.forEach((num) => {
        const target = parseInt(num.textContent.replace(/\D/g, ""));
        animateCounter(num, target);
      });
      entry.target.dataset.animated = "true";
      counterObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

const impactSection = document.getElementById("impact");
if (impactSection) {
  counterObserver.observe(impactSection);
}
