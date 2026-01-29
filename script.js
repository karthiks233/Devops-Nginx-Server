// ===================================
// Navbar Scroll Effect
// ===================================
const navbar = document.getElementById("navbar");
let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  lastScroll = currentScroll;
});

// ===================================
// Mobile Menu Toggle
// ===================================
const mobileMenuToggle = document.getElementById("mobileMenuToggle");
const navLinks = document.querySelector(".nav-links");

mobileMenuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  mobileMenuToggle.classList.toggle("active");
});

// ===================================
// Smooth Scroll for Navigation Links
// ===================================
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      const offsetTop = targetSection.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }

    // Update active link
    document
      .querySelectorAll(".nav-link")
      .forEach((l) => l.classList.remove("active"));
    link.classList.add("active");

    // Close mobile menu if open
    navLinks.classList.remove("active");
    mobileMenuToggle.classList.remove("active");
  });
});

// ===================================
// Animated Counter for Stats
// ===================================
const animateCounter = (element, target, duration = 2000) => {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent =
        target.toLocaleString() + (element.dataset.target === "99" ? "%" : "+");
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current).toLocaleString();
    }
  }, 16);
};

// ===================================
// Intersection Observer for Animations
// ===================================
const observerOptions = {
  threshold: 0.2,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("aos-animate");

      // Trigger counter animation for stats
      if (entry.target.classList.contains("stat-number")) {
        const target = parseInt(entry.target.dataset.target);
        animateCounter(entry.target, target);
      }

      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all elements with data-aos attribute
document.querySelectorAll("[data-aos]").forEach((el) => {
  observer.observe(el);
});

// Observe stat numbers
document.querySelectorAll(".stat-number").forEach((el) => {
  observer.observe(el);
});

// ===================================
// Form Submission Handler
// ===================================
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // Get form data
  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData);

  // Simulate form submission
  console.log("Form submitted:", data);

  // Show success message
  showNotification(
    "Message sent successfully! We'll get back to you soon.",
    "success",
  );

  // Reset form
  contactForm.reset();
});

// ===================================
// Notification System
// ===================================
const showNotification = (message, type = "info") => {
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.textContent = message;

  // Style the notification
  Object.assign(notification.style, {
    position: "fixed",
    top: "100px",
    right: "20px",
    padding: "1rem 1.5rem",
    background:
      type === "success"
        ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
        : "#f5576c",
    color: "white",
    borderRadius: "0.75rem",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
    zIndex: "9999",
    animation: "slideIn 0.3s ease-out",
    fontWeight: "600",
  });

  document.body.appendChild(notification);

  // Remove notification after 3 seconds
  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease-out";
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
};

// Add animation keyframes
const style = document.createElement("style");
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===================================
// Parallax Effect for Hero Section
// ===================================
const heroSection = document.querySelector(".hero");
const gradientOrbs = document.querySelectorAll(".gradient-orb");

window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const heroHeight = heroSection.offsetHeight;

  if (scrolled < heroHeight) {
    gradientOrbs.forEach((orb, index) => {
      const speed = 0.5 + index * 0.1;
      orb.style.transform = `translateY(${scrolled * speed}px)`;
    });
  }
});

// ===================================
// Button Ripple Effect
// ===================================
document
  .querySelectorAll(".primary-button, .secondary-button, .cta-button")
  .forEach((button) => {
    button.addEventListener("click", function (e) {
      const ripple = document.createElement("span");
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.width = ripple.style.height = size + "px";
      ripple.style.left = x + "px";
      ripple.style.top = y + "px";
      ripple.classList.add("ripple");

      Object.assign(ripple.style, {
        position: "absolute",
        borderRadius: "50%",
        background: "rgba(255, 255, 255, 0.6)",
        transform: "scale(0)",
        animation: "ripple-animation 0.6s ease-out",
        pointerEvents: "none",
      });

      this.style.position = "relative";
      this.style.overflow = "hidden";
      this.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

// Add ripple animation
const rippleStyle = document.createElement("style");
rippleStyle.textContent = `
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// ===================================
// Dynamic Cursor Effect (Optional Enhancement)
// ===================================
const cursor = document.createElement("div");
cursor.className = "custom-cursor";
Object.assign(cursor.style, {
  width: "20px",
  height: "20px",
  border: "2px solid #667eea",
  borderRadius: "50%",
  position: "fixed",
  pointerEvents: "none",
  zIndex: "9999",
  transition: "transform 0.2s ease",
  display: "none",
});
document.body.appendChild(cursor);

document.addEventListener("mousemove", (e) => {
  cursor.style.display = "block";
  cursor.style.left = e.clientX - 10 + "px";
  cursor.style.top = e.clientY - 10 + "px";
});

// Scale cursor on interactive elements
document.querySelectorAll("a, button, .feature-card").forEach((el) => {
  el.addEventListener("mouseenter", () => {
    cursor.style.transform = "scale(1.5)";
    cursor.style.background = "rgba(102, 126, 234, 0.2)";
  });

  el.addEventListener("mouseleave", () => {
    cursor.style.transform = "scale(1)";
    cursor.style.background = "transparent";
  });
});

// ===================================
// Page Load Animation
// ===================================
window.addEventListener("load", () => {
  document.body.style.opacity = "0";
  setTimeout(() => {
    document.body.style.transition = "opacity 0.5s ease";
    document.body.style.opacity = "1";
  }, 100);
});

// ===================================
// Active Section Highlighting in Nav
// ===================================
const sections = document.querySelectorAll("section[id]");

const highlightNav = () => {
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute("id");
    const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      document
        .querySelectorAll(".nav-link")
        .forEach((link) => link.classList.remove("active"));
      if (navLink) navLink.classList.add("active");
    }
  });
};

window.addEventListener("scroll", highlightNav);

// ===================================
// Console Welcome Message
// ===================================
console.log(
  "%c🚀 Welcome to NexGen!",
  "font-size: 20px; font-weight: bold; color: #667eea;",
);
console.log(
  "%cBuilt with ❤️ using HTML, CSS, and JavaScript",
  "font-size: 14px; color: #764ba2;",
);
