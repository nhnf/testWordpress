(function ($) {

    "use strict";

    var polorPostsSlide = ( $scope) => { 

        var _slide = $scope.find( ".posts-slide"),
            _thumbail = $scope.find( ".posts-slide-thumbnail"),
            _main = $scope.find( ".polor-posts-slide-el");

        var swiper = new Swiper( _thumbail[0], {
            spaceBetween: 10,
            slidesPerView: 5,
            freeMode: true,
            loop: true,
            watchSlidesProgress: true
        });

        var swiper2 = new Swiper( _slide[0], {
            speed: 1200,
            effect: 'fade',
            loop: true,
            autoplay: {
                delay: 7000,
            },
            fadeEffect: {
                crossFade: true,
            },
            thumbs: {
                swiper: swiper,
            },
            on: {
                autoplayTimeLeft(s, time, progress) {            
                    _main.css('--progress', 1 - progress);
                }
            }
        });        
    };    

    $( window ).on( 'elementor/frontend/init', function() {
        // Swipers
        elementorFrontend.hooks.addAction( 'frontend/element_ready/polor_posts_slide.default', polorPostsSlide );  
   
    } );

})(jQuery);