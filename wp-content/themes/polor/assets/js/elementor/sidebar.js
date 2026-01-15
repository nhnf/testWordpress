(function ($) {

    "use strict";
    var sidebar = ( $scope, $ ) => { 

        $( document).on( 'click', '.sidebar-button', function(){

            $scope.find( '.polor-sidebar-el').polorShowMagnificPopup();
            
        });

    };

    $( window ).on( 'elementor/frontend/init', function() {
        // Swipers
        elementorFrontend.hooks.addAction( 'frontend/element_ready/polor_sidebar.default', sidebar );        
    } );
})(jQuery);