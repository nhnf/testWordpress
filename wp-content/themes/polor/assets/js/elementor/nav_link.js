( function ( $) {

    "use strict";

    var polorNavLink = ( $scope, $ ) => {    
        
       var polor_nav_link = () => {
            $scope.find(".nav-link-item").each(function () {

                const $navLink = $(this);

                const hash = getSamePageAnchor(this);

                if (hash && $(hash).length) {
                    var _offset = $( this).data( 'onepage-offset') ? $( this).data( 'onepage-offset') : 0;
                    ScrollTrigger.create({
                        trigger: $(hash),
                        start: "-="+( _offset + 10),                 
                        onEnter: () => {                         
                            $scope.find(".nav-link-item").removeClass("active");                            
                            $navLink.addClass("active");
                        },
                        onEnterBack: () => {        
                            $scope.find(".nav-link-item").removeClass("active");
                            $navLink.addClass("active");
                        },
                        markers: false
                    });
                }
            });
        };

        polor_nav_link();
    };

    $( window ).on( 'elementor/frontend/init', function() {
        // Swipers
        elementorFrontend.hooks.addAction( 'frontend/element_ready/polor_nav_link.default', polorNavLink );        
    } );

})(jQuery);