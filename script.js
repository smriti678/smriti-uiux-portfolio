
document.addEventListener("DOMContentLoaded", () => {

  // =================================
  // 1. MOBILE NAVIGATION
  // =================================

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

      const isOpen = navLinks.classList.toggle("open");

      menuToggle.textContent = isOpen ? "×" : "☰";

      menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

    });

    navLinks.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

      });

    });

  }


  // =================================
  // 2. IMAGE LIGHTBOX
  // =================================

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const closeLightbox = document.getElementById("closeLightbox");

  function openPreview(image) {

    if (!lightbox || !lightboxImage) return;

    lightboxImage.src = image.src;

    lightboxImage.alt = image.alt || "Project preview";

    lightbox.classList.add("active");

    lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    if (closeLightbox) {
      closeLightbox.focus();
    }

  }


  function closePreview() {

    if (!lightbox || !lightboxImage) return;

    lightbox.classList.remove("active");

    lightbox.setAttribute("aria-hidden", "true");

    lightboxImage.src = "";

    document.body.style.overflow = "";

  }


  document.querySelectorAll(".work-gallery img").forEach(image => {

    image.addEventListener("click", () => {

      openPreview(image);

    });

  });


  if (closeLightbox) {

    closeLightbox.addEventListener("click", closePreview);

  }


  if (lightbox) {

    lightbox.addEventListener("click", event => {

      if (event.target === lightbox) {

        closePreview();

      }

    });

  }


  // =================================
  // 3. ESCAPE KEY
  // =================================

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

      closePreview();

    }

  });


  // =================================
  // 4. SCROLL REVEAL ANIMATIONS
  // =================================

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    }, {

      threshold: 0.12,

      rootMargin: "0px 0px -30px 0px"

    });


    revealElements.forEach(element => {

      observer.observe(element);

    });

  } else {

    revealElements.forEach(element => {

      element.classList.add("visible");

    });

  }


  // =================================
  // 5. CURRENT YEAR
  // =================================

  const yearElement = document.getElementById("currentYear");

  if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

  }


  // =================================
  // 6. SMOOTH NAVIGATION
  // =================================

  document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {

        event.preventDefault();

        target.scrollIntoView({

          behavior: "smooth",

          block: "start"

        });

      }

    });

  });


  // =================================
  // 7. IMAGE ERROR DETECTION
  // =================================

  document.querySelectorAll("img").forEach(image => {

    image.addEventListener("error", () => {

      console.warn(
        "Image could not be loaded:",
        image.getAttribute("src")
      );

    });

  });


  // =================================
  // 8. INITIALISE
  // =================================

  console.log(
    "%c Smriti's Portfolio is Ready! ✿ ",
    "background:#eadbd5;color:#44362f;padding:10px;font-size:14px;"
  );

});
