  document.addEventListener('DOMContentLoaded', function () {
    const menuOpen = document.querySelector("#menu-open-button");
    const menuClose = document.querySelector("#menu-close-button");

    menuOpen.addEventListener("click", () => {
      document.body.classList.add("show-mobile-menu");
    });

    menuClose.addEventListener("click", () => {
      document.body.classList.remove("show-mobile-menu");
    });

    const swiper = new Swiper('.swiper', {
      loop: true,
      spaceBetween: 30,
      slidesPerView: 1,
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
    });
  });


















    


































    