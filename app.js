var swiper = new Swiper('.mySwiper', {
  loop: true,
  direction: 'horizontal',
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  scrollbar: {
      el: '.swiper-scrollbar',
  },
});

var swiper = new Swiper('.CardSwiper', {
        effect: 'cards',
        grabCursor: true,
      });