const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

const visitDateInput = document.getElementById("visit-date");
if (visitDateInput) {
  const today = new Date().toISOString().split("T")[0];
  visitDateInput.setAttribute("min", today);
}

const bookingForm = document.querySelector(".booking-form");
if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name")?.value?.trim() || "";
    const phone = document.getElementById("phone")?.value?.trim() || "";
    const service = document.getElementById("service")?.value?.trim() || "";
    const visitDate = document.getElementById("visit-date")?.value?.trim() || "";
    const visitTime = document.getElementById("visit-time")?.value?.trim() || "";
    const whatsappNumber = "79407712282";

    const message = [
      "Здравствуйте! Хочу записаться на прием.",
      `Имя: ${name}`,
      `Телефон: ${phone}`,
      `Услуга: ${service}`,
      `Дата визита: ${visitDate}`,
      `Время визита: ${visitTime}`
    ].join("\n");

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
    bookingForm.reset();
  });
}

const reviewForm = document.getElementById("review-form");
const reviewsList = document.getElementById("reviews-list");

if (reviewForm && reviewsList) {
  reviewForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const reviewName = document.getElementById("review-name")?.value?.trim() || "";
    const reviewRating = document.getElementById("review-rating")?.value?.trim() || "";
    const reviewText = document.getElementById("review-text")?.value?.trim() || "";

    const card = document.createElement("article");
    card.className = "review-card";

    const stars = "★".repeat(Number(reviewRating) || 5);
    card.innerHTML = `
      <p class="review-text">${reviewText}</p>
      <p class="review-author">${reviewName} · ${stars}</p>
    `;

    reviewsList.prepend(card);
    reviewForm.reset();
  });
}

const galleryCarousel = document.getElementById("gallery-carousel");
if (galleryCarousel) {
  const slides = Array.from(galleryCarousel.querySelectorAll(".carousel-slide"));
  const prevBtn = galleryCarousel.querySelector(".carousel-btn.prev");
  const nextBtn = galleryCarousel.querySelector(".carousel-btn.next");
  const dotsWrap = galleryCarousel.querySelector(".carousel-dots");

  let currentIndex = 0;
  let autoTimer;
  let touchStartX = 0;
  let touchEndX = 0;
  const swipeThreshold = 40;

  const renderSlide = (index) => {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
    });

    if (dotsWrap) {
      const dots = dotsWrap.querySelectorAll(".carousel-dot");
      dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
      });
    }
  };

  const goTo = (index) => {
    currentIndex = (index + slides.length) % slides.length;
    renderSlide(currentIndex);
  };

  const restartAuto = () => {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(currentIndex + 1), 4500);
  };

  if (dotsWrap) {
    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = i === 0 ? "carousel-dot active" : "carousel-dot";
      dot.setAttribute("aria-label", `Перейти к фото ${i + 1}`);
      dot.addEventListener("click", () => {
        goTo(i);
        restartAuto();
      });
      dotsWrap.appendChild(dot);
    });
  }

  prevBtn?.addEventListener("click", () => {
    goTo(currentIndex - 1);
    restartAuto();
  });

  nextBtn?.addEventListener("click", () => {
    goTo(currentIndex + 1);
    restartAuto();
  });

  galleryCarousel.addEventListener(
    "touchstart",
    (event) => {
      touchStartX = event.changedTouches[0].clientX;
      touchEndX = touchStartX;
    },
    { passive: true }
  );

  galleryCarousel.addEventListener(
    "touchmove",
    (event) => {
      touchEndX = event.changedTouches[0].clientX;
    },
    { passive: true }
  );

  galleryCarousel.addEventListener("touchend", () => {
    const distance = touchEndX - touchStartX;
    if (Math.abs(distance) < swipeThreshold) return;

    if (distance > 0) {
      goTo(currentIndex - 1);
    } else {
      goTo(currentIndex + 1);
    }
    restartAuto();
  });

  galleryCarousel.addEventListener("mouseenter", () => clearInterval(autoTimer));
  galleryCarousel.addEventListener("mouseleave", restartAuto);

  renderSlide(currentIndex);
  restartAuto();
}
