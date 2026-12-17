/* Swiper initialization and responsive behavior */
(function () {
  'use strict';
  function init() {
    if (!window.Swiper) return;
    document.querySelectorAll('.movie-swiper').forEach((element, index) => {
      const section = element.closest('.content-section');
      const swiper = new Swiper(element, {
        slidesPerView: 2.15,
        spaceBetween: 14,
        watchOverflow: true,
        navigation: {
          prevEl: section.querySelector('.slider-prev'),
          nextEl: section.querySelector('.slider-next')
        },
        breakpoints: {
          575: { slidesPerView: 3.15, spaceBetween: 16 },
          767: { slidesPerView: 4.15, spaceBetween: 18 },
          991: { slidesPerView: 5.15, spaceBetween: 20 },
          1199: { slidesPerView: 6.15, spaceBetween: 22 },
          1366: { slidesPerView: 7.15, spaceBetween: 24 }
        }
      });
      section.querySelectorAll('.slider-prev, .slider-next').forEach(button => {
        button.addEventListener('click', () => button.classList.contains('slider-next') ? swiper.slideNext() : swiper.slidePrev());
      });
      element.dataset.swiperIndex = index;
    });
    const platform = document.querySelector('.platform-swiper');
    if (platform) new Swiper(platform, {
      slidesPerView: 2.1,
      spaceBetween: 14,
      breakpoints: {
        575: { slidesPerView: 3.1 },
        767: { slidesPerView: 4.1 },
        991: { slidesPerView: 5.1 },
        1199: { slidesPerView: 6.1 },
        1366: { slidesPerView: 7.1 }
      }
    });
  }
  document.addEventListener('DOMContentLoaded', init);
})();
