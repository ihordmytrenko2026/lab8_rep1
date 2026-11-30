document.addEventListener("DOMContentLoaded", () => {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const slider = document.querySelector(".goals-swiper");
  if (slider && typeof window.Swiper === "function") {
    const controls = slider.querySelector(".goals-controls");
    const autoplay = slider.querySelector(".goals-autoplay");
    const swiper = new window.Swiper(slider, {
      init: false,
      loop: true,
      slidesPerView: 1,
      spaceBetween: 24,
      speed: motion.matches ? 0 : 600,
      autoplay: motion.matches ? false : {
        delay: 3500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      breakpoints: { 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } },
      pagination: { el: slider.querySelector(".swiper-pagination"), clickable: true },
      navigation: {
        nextEl: slider.querySelector(".swiper-button-next"),
        prevEl: slider.querySelector(".swiper-button-prev"),
      },
      a11y: {
        prevSlideMessage: "Попередній слайд",
        nextSlideMessage: "Наступний слайд",
        paginationBulletMessage: "Перейти до слайда {{index}}",
        slideLabelMessage: "{{index}} з {{slidesLength}}",
      },
    });
    controls.hidden = false;
    swiper.init();
    if (!motion.matches) {
      autoplay.hidden = false;
      autoplay.addEventListener("click", () => {
        if (swiper.autoplay.running) {
          swiper.autoplay.stop();
          autoplay.textContent = "Відновити автопрокрутку";
        } else {
          swiper.autoplay.start();
          autoplay.textContent = "Призупинити автопрокрутку";
        }
      });
    }
  }
  const gallerySelector = "#assets-gallery [data-fancybox='potik-gallery']";
  if (document.querySelector(gallerySelector) && typeof window.Fancybox?.bind === "function") {
    window.Fancybox.bind(gallerySelector, {
      Carousel: { transition: motion.matches ? false : "fade" },
      Images: { zoom: !motion.matches, Panzoom: { maxScale: 3 } },
      animated: !motion.matches,
      showClass: motion.matches ? false : "f-fadeIn",
      hideClass: motion.matches ? false : "f-fadeOut",
    });
  }
  if (document.querySelector("#typed-text") && !motion.matches && typeof window.Typed === "function") {
    new window.Typed("#typed-text", {
      strings: ["Змоделюй свій бюджет.", "Порівняй три сценарії.", "Заплануй ціль у гривні."],
      typeSpeed: 50,
      backSpeed: 30,
      backDelay: 1200,
      loop: false,
      showCursor: false,
    });
  }
});
