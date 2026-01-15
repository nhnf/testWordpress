( function( $ ) {
    "use strict";  
    var categories_el_handler = function( $scope, $ ) {   

        var shippingListSwiper; 

        var breakpoint = window.matchMedia( '( min-width: 768px)' );
            
        var carousel = $scope.find( '.polor-categories-carousel');

        var pagination = $scope.find( '.swiper-pagination');

        var data = carousel.data(),
            settings = data.settings,
            carousel_settings = {          
                slidesPerView: 2,
                spaceBetween: 0,
                watchSlidesProgress: true,
                pagination: {
                    el: pagination[0],
                    type: 'progressbar'
                },
            };

        carousel_settings.breakpoints = {};

        Object.keys( settings.breakpoints).reverse().forEach(breakpoint => {           
           
            carousel_settings.breakpoints[settings.breakpoints[breakpoint].node] = {

                slidesPerView: settings.breakpoints[breakpoint].value,
                spaceBetween: settings.breakpoints[breakpoint].spacing

            };
        }); 

        carousel.each( function(index, element) {

            shippingListSwiper = new Swiper ( carousel[0], carousel_settings);    
        });

        shippingListSwiper.disable();

        var breakpointChecker = function() {


            if ( breakpoint.matches === true ) {

                shippingListSwiper.disable();

            } else if ( breakpoint.matches === false ) {

                shippingListSwiper.enable();
            }

        };

        breakpoint.addListener( breakpointChecker);

        breakpointChecker();                        
           
    };
 
    // Make sure you run this code under Elementor.
    $( window ).on( 'elementor/frontend/init', function() {
        // Swipers
        elementorFrontend.hooks.addAction( 'frontend/element_ready/polor_categories.default', categories_el_handler );        
    } );
} )( jQuery );