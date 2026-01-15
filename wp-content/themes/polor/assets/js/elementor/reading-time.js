( function ( $) {

    "use strict";

    var readingTime = ( $scope, $ ) => { 

        var _selector = $scope.find( '.polor-post-reading-time-el'),
            _data = _selector.data('trigger'),
            _tringger = _data != '' ? $( '#'+_data) : $( ".polor-content-wrap");
    
        gsap.to( _selector, {                     
            scrollTrigger: { 
                trigger: _tringger,                           
                start: "top top",  
                end: "bottom bottom", 
                markers: false,
                onUpdate: (self) => {
                    _selector.css( "--scroll-progress", `${self.progress * 100}%`);
                }
            }
        });
    };

    $( window ).on( 'elementor/frontend/init', function() {
        // Swipers
        elementorFrontend.hooks.addAction( 'frontend/element_ready/polor_post_reading_time.default', readingTime );        
    } );

})(jQuery);