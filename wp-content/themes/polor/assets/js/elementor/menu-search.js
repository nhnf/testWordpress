( function ( $) {

    "use strict";

    var menuSearch = ( $scope, $ ) => { 


        $scope.find( '.polor-menu-search').on( 'click', function( e){

            e.preventDefault();
           
            $scope.find( '.search-form-wrap').toggleClass( 'is-active');

        });

        $( document).on( 'click touch mouseup', function( event) {
            
            if ( $( event.target).closest( ".polor-menu-search-el").length == 0) {

                $( ".search-form-wrap").removeClass( 'is-active');
            }
        });
    };

    $( window ).on( 'elementor/frontend/init', function() {
       
        elementorFrontend.hooks.addAction( 'frontend/element_ready/polor_menu_search.default', menuSearch );       
    } );

})(jQuery);