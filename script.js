// Основные настройки сайта — при необходимости меняй пути здесь.
const CONFIG = {
  video: "./assets/v.mp4",
  poster: "./assets/back.jpg"
};

// Подставляем пути из настроек в фоновое видео.
const heroVideo = document.querySelector(".hero-video");
if (heroVideo) {
  const source = heroVideo.querySelector("source");
  if (source) source.src = CONFIG.video;
  heroVideo.poster = CONFIG.poster;
  heroVideo.load();

  // На некоторых мобильных устройствах браузер может запретить autoplay.
  const tryPlay = () => heroVideo.play().catch(() => {
    heroVideo.controls = false;
  });
  tryPlay();
}

// Плавное появление блоков при прокрутке.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}
