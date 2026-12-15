/**
 * Слайдер галереи на jQuery Slick
 * Задание 7
 */

$(document).ready(function () {
    var $slider = $('.gallery-slider');

    $slider.slick({
        slidesToShow: 3,
        slidesToScroll: 1,
        infinite: true,
        dots: false,
        arrows: true,
        prevArrow: '<button type="button" class="slick-prev">❮</button>',
        nextArrow: '<button type="button" class="slick-next">❯</button>',
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ],
        onInit: function (slick) {
            updateCounter(slick);
        },
        onAfterChange: function (slick, currentSlide) {
            updateCounter(slick);
        }
    });

    function updateCounter(slick) {
        var currentSlide = slick.currentSlide + 1;
        var totalSlides = slick.$slides.length;
        $('#current-slide').text(currentSlide);
        $('#total-slides').text(totalSlides);
    }
});
