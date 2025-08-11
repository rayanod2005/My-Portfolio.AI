document.addEventListener("DOMContentLoaded", () => {
  // Navigation functionality
  const navButtons = document.querySelectorAll(".nav-btn")
  const sections = document.querySelectorAll(".section")

  navButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const targetSection = this.getAttribute("data-section")

      // Remove active class from all buttons and sections
      navButtons.forEach((btn) => btn.classList.remove("active"))
      sections.forEach((section) => section.classList.remove("active"))

      // Add active class to clicked button and corresponding section
      this.classList.add("active")
      document.getElementById(targetSection).classList.add("active")
    })
  })

  // Contact form functionality
  const contactForm = document.querySelector(".contact-form")

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault()

    // Get form data
    const formData = new FormData(this)
    const name = this.querySelector('input[type="text"]').value
    const email = this.querySelector('input[type="email"]').value
    const message = this.querySelector("textarea").value

    // Simple validation
    if (!name || !email || !message) {
      alert("Please fill in all fields.")
      return
    }

    // Simulate form submission
    alert("Thank you for your message! I'll get back to you soon.")
    this.reset()
  })

  // Smooth scrolling for better UX
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })

  // Add some interactive animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Observe timeline items and stats for animation
  document.querySelectorAll(".timeline-item, .stat, .skill-item").forEach((item) => {
    item.style.opacity = "0"
    item.style.transform = "translateY(20px)"
    item.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(item)
  })

  // Add typing effect to the name (enabled for cool effect)
  const nameElement = document.querySelector(".name")
  const originalText = nameElement.textContent

  function typeWriter(element, text, speed = 100) {
    element.textContent = ""
    let i = 0

    function type() {
      if (i < text.length) {
        element.textContent += text.charAt(i)
        i++
        setTimeout(type, speed)
      }
    }

    type()
  }

  typeWriter(nameElement, originalText, 120);

  // Neon glow effect on name hover
  nameElement.addEventListener("mouseenter", () => {
    nameElement.style.textShadow = "0 0 24px #667eea, 0 0 48px #764ba2";
    nameElement.style.filter = "brightness(1.5)";
  });
  nameElement.addEventListener("mouseleave", () => {
    nameElement.style.textShadow = "0 0 12px #667eea88, 0 2px 8px #232946";
    nameElement.style.filter = "brightness(1.2)";
  });
})
