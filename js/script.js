// ===== WELCOMING SPEECH =====
window.addEventListener("DOMContentLoaded", function () {
  // Ask for user name
  const userName = prompt("Halo! Siapa nama Anda?");
  if (userName && userName.trim() !== "") {
    const userNameElement = document.getElementById("userName");
    if (userNameElement) {
      userNameElement.textContent = userName;
    }
  }
});

// ===== MOBILE MENU TOGGLE =====
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

if (hamburger) {
  hamburger.addEventListener("click", function () {
    navMenu.classList.toggle("active");

    // Animate hamburger
    const spans = hamburger.querySelectorAll("span");
    spans[0].style.transform = navMenu.classList.contains("active")
      ? "rotate(45deg) translate(5px, 5px)"
      : "none";
    spans[1].style.opacity = navMenu.classList.contains("active") ? "0" : "1";
    spans[2].style.transform = navMenu.classList.contains("active")
      ? "rotate(-45deg) translate(7px, -6px)"
      : "none";
  });
}

// Close menu when clicking a link
const navLinks = document.querySelectorAll(".nav-link");
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");

    // Reset hamburger
    if (hamburger) {
      const spans = hamburger.querySelectorAll("span");
      spans[0].style.transform = "none";
      spans[1].style.opacity = "1";
      spans[2].style.transform = "none";
    }
  });
});

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.style.boxShadow = "0 5px 30px rgba(0, 0, 0, 0.1)";
    navbar.style.padding = "0.5rem 0";
  } else {
    navbar.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.05)";
    navbar.style.padding = "1rem 0";
  }
});

// ===== FORM VALIDATION & SUBMISSION =====
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value.trim();

    // Validation
    let isValid = true;
    let errorMessage = "";

    // Name validation
    if (name === "" || name.length < 3) {
      isValid = false;
      errorMessage += "• Nama harus diisi minimal 3 karakter\n";
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      isValid = false;
      errorMessage += "• Email tidak valid\n";
    }

    // Phone validation
    const phoneRegex = /^[0-9+\s-]{10,}$/;
    if (!phoneRegex.test(phone)) {
      isValid = false;
      errorMessage += "• Nomor telepon tidak valid (minimal 10 digit)\n";
    }

    // Subject validation
    if (subject === "") {
      isValid = false;
      errorMessage += "• Pilih subject\n";
    }

    // Message validation
    if (message === "" || message.length < 10) {
      isValid = false;
      errorMessage += "• Pesan harus diisi minimal 10 karakter\n";
    }

    // Show error or success
    if (!isValid) {
      alert("❌ Validasi Gagal!\n\n" + errorMessage);
      return;
    }

    // Display information in the right panel
    document.getElementById("displayName").textContent = name;
    document.getElementById("displayEmail").textContent = email;
    document.getElementById("displayPhone").textContent = phone;
    document.getElementById("displaySubject").textContent = subject;
    document.getElementById("displayMessage").textContent = message;

    // Show success message
    showSuccessMessage();

    // Optional: Reset form after 2 seconds
    setTimeout(() => {
      contactForm.reset();
    }, 2000);
  });
}

// ===== SUCCESS MESSAGE FUNCTION =====
function showSuccessMessage() {
  // Create success modal
  const modal = document.createElement("div");
  modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        animation: fadeIn 0.3s ease;
    `;

  modal.innerHTML = `
        <div style="
            background: white;
            padding: 3rem;
            border-radius: 20px;
            text-align: center;
            max-width: 400px;
            animation: slideUp 0.3s ease;
        ">
            <div style="font-size: 4rem; margin-bottom: 1rem;">✅</div>
            <h2 style="color: #1e293b; margin-bottom: 1rem;">Pesan Terkirim!</h2>
            <p style="color: #64748b; margin-bottom: 2rem;">
                Terima kasih! Pesan Anda telah berhasil dikirim. 
                Kami akan menghubungi Anda segera.
            </p>
            <button onclick="this.parentElement.parentElement.remove()" style="
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                border: none;
                padding: 1rem 2rem;
                border-radius: 50px;
                font-weight: 600;
                cursor: pointer;
                font-size: 1rem;
            ">
                OK
            </button>
        </div>
    `;

  document.body.appendChild(modal);

  // Auto close after 5 seconds
  setTimeout(() => {
    modal.remove();
  }, 5000);
}

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ===== SCROLL ANIMATION FOR ELEMENTS =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = "fadeInUp 0.6s ease forwards";
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe elements
document.addEventListener("DOMContentLoaded", function () {
  const elementsToAnimate = document.querySelectorAll(
    ".value-card, .service-item, .location, .vm-card, .value-card-profile, .achievement-item"
  );
  elementsToAnimate.forEach((el) => {
    el.style.opacity = "0";
    observer.observe(el);
  });
});

// ===== FORM INPUT EFFECTS =====
const formInputs = document.querySelectorAll(
  ".form-group input, .form-group select, .form-group textarea"
);

formInputs.forEach((input) => {
  input.addEventListener("focus", function () {
    this.parentElement.style.transform = "scale(1.02)";
    this.parentElement.style.transition = "transform 0.2s ease";
  });

  input.addEventListener("blur", function () {
    this.parentElement.style.transform = "scale(1)";
  });
});

// ===== ACTIVE NAV LINK ON SCROLL =====
window.addEventListener("scroll", function () {
  const sections = document.querySelectorAll("section[id]");
  const scrollY = window.pageYOffset;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 100;
    const sectionId = current.getAttribute("id");

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      document.querySelectorAll(".nav-link").forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + sectionId) {
          link.classList.add("active");
        }
      });
    }
  });
});

// ===== PREVENT FORM SPAM =====
let lastSubmitTime = 0;
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    const currentTime = Date.now();
    if (currentTime - lastSubmitTime < 5000) {
      e.preventDefault();
      alert("⏳ Mohon tunggu beberapa saat sebelum mengirim pesan lagi.");
      return false;
    }
    lastSubmitTime = currentTime;
  });
}

// ===== CONSOLE MESSAGE =====
console.log(
  "%c🚀 TechVision Website",
  "font-size: 20px; font-weight: bold; color: #667eea;"
);
console.log(
  "%cDeveloped with ❤️ by Calixto",
  "font-size: 14px; color: #64748b;"
);
console.log(
  "%cMini Project - Company Profile",
  "font-size: 12px; color: #94a3b8;"
);
