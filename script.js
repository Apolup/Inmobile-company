let links = document.querySelectorAll('.scroll');
let targetID;
links.forEach(function (element) {
    element.addEventListener('click', function (event) {
        event.preventDefault();
        targetID = element.getAttribute('href');
        document.querySelector(targetID).scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        })
    })
})
// document.addEventListener('DOMContentLoaded', () => {
//     const tabs = document.querySelectorAll('.search-bar__items');
//     const contents = document.querySelectorAll('.tab-content');

//     tabs.forEach(tab => {
//       tab.addEventListener('click', e => {
//         e.preventDefault();

//         // remove active from all tabs
//         tabs.forEach(t => t.classList.remove('search-bar__items--active'));
//         tab.classList.add('search-bar__items--active');

//         // hide all sections
//         contents.forEach(c => c.classList.remove('active'));

//         // show chosen one
//         const target = document.querySelector(tab.getAttribute('href'));
//         if (target) target.classList.add('active');
//       });
//     });
//   });
// $('.carousel').slick({
//   infinite: true,
//   slidesToShow: 5,
//   slidesToScroll: 3
// });
// document.addEventListener('DOMContentLoaded', () => {
//   const tabs = document.querySelectorAll('.search-bar__items');
//   const contents = document.querySelectorAll('.tab-content');

//   tabs.forEach(tab => {
//     tab.addEventListener('click', e => {
//       e.preventDefault();

//       // снять актив с всех табов
//       tabs.forEach(t => t.classList.remove('search-bar__items--active'));
//       tab.classList.add('search-bar__items--active');

//       // скрыть весь контент
//       contents.forEach(c => c.classList.remove('active'));

//       // показать нужный таб
//       const target = document.querySelector(tab.getAttribute('href'));
//       if (target) {
//         target.classList.add('active');

//         // Slick-логика
//         const $carousel = $(target).find('.carousel');

//         // Проверяем, инициализирован ли уже слайдер
//         if ($carousel.length) {
//           setTimeout(() => {
//             if ($carousel.hasClass('slick-initialized')) {
//               // обновляем позиции
//               $carousel.slick('setPosition');
//             } else {
//               // если ещё не инициализирован — запускаем
//               $carousel.slick({
//                 infinite: true,
//                 slidesToShow: 5,
//                 slidesToScroll: 5
//               });
//             }
//           }, 100); // задержка, чтобы DOM успел обновиться
//         }
//       }
//     });
//   });

  // инициализация slick только в активном табе при загрузке страницы
//   const activeTab = document.querySelector('.tab-content.active .carousel');
//   if (activeTab) {
//     $(activeTab).slick({
//       infinite: true,
//       slidesToShow: 5,
//       slidesToScroll: 5
//     });
//   }
// });

document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.search-bar__items');
  const contents = document.querySelectorAll('.tab-content');

  // Функция инициализации Slick с адаптивом
  function initSlick($carousel) {
    $carousel.slick({
      infinite: true,
      slidesToShow: 5,
      slidesToScroll: 5,
      responsive: [
        {
          breakpoint: 1200,
          settings: {
            slidesToShow: 4,
            slidesToScroll: 4
          }
        },
        {
          breakpoint: 992,
          settings: {
            slidesToShow: 3,
            slidesToScroll: 3
          }
        },
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 2
          }
        },
        {
          breakpoint: 480,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1
          }
        }
      ]
    });
  }
  console.log("hello1")
  // Клики по табам
  tabs.forEach(tab => {
    tab.addEventListener('click', e => {
      e.preventDefault();

      // снять актив со всех табов
      tabs.forEach(t => t.classList.remove('search-bar__items--active'));
      tab.classList.add('search-bar__items--active');

      // скрыть весь контент
      contents.forEach(c => c.classList.remove('active'));

      // показать выбранный контент
      const target = document.querySelector(tab.getAttribute('href'));
      if (target) {
        target.classList.add('active');

        // Slick-логика
        const $carousel = $(target).find('.carousel');

        if ($carousel.length) {
          setTimeout(() => {
            if ($carousel.hasClass('slick-initialized')) {
              $carousel.slick('setPosition'); // обновляем позиции
            } else {
              initSlick($carousel); // запускаем с адаптивом
            }
          }, 100);
        }
      }
    });
  });

  // Инициализация slick при загрузке активного таба
  const activeCarousel = document.querySelector('.tab-content.active .carousel');
  if (activeCarousel) {
    console.log("hello2")
    initSlick($(activeCarousel));
  }
});