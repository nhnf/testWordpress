( function( $ ) {

    var polorFooterList = function( $scope, $ ) {

        var breakpoint = window.matchMedia( '( max-width: 767px)' );

        var breakpointChecker = function() {

            if ( breakpoint.matches === true ) {

                
                $scope.find( '.polor-footer-list-el .list-heading').on( 'click', function(){

                    if( !$( this).hasClass( 'is-active')){            

                        $( this).addClass( 'is-active');

                        $( this).next().slideDown();
                    }else{

                        $( this).removeClass( 'is-active');

                        $( this).next().slideUp();
                    }
                });
            }else{
                $scope.find( '.polor-footer-list-el .polor-list-items').show();
            }

        };

        breakpoint.addListener( breakpointChecker, $scope);

        breakpointChecker(); 

    };

    // Make sure you run this code under Elementor.
    $( window ).on( 'elementor/frontend/init', function() {
        elementorFrontend.hooks.addAction( 'frontend/element_ready/polor_footer_list.default', polorFooterList );
    } );
} )( jQuery );