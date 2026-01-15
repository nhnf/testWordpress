( function( $ ) {

    var accordion = function( $scope, $ ) {

        var _selector = $scope.find( '.polor-posts-el');

        if( _selector.hasClass( 'polor-entrance-animation-on')){

            var _el = $scope.find( '.polor-entrance-animation'),
                _data = _selector.data( 'settings'),
                settings = {
                    autoAlpha: 0,                               
                    stagger: 0.25,
                    delay: 0.35,
                    duration: 0.75
                };         
   
            if( typeof _data.offset_x !== 'undefined'){
                settings.x = _data.offset_x;
            }

            if( typeof _data.offset_y !== 'undefined'){
                settings.y = _data.offset_y;
            }
            ScrollTrigger.batch( _el, {
                onEnter: elements => {  
                    gsap.from( elements, settings);
                }         
            });    
        }
    };

    // Make sure you run this code under Elementor.
    $( window ).on( 'elementor/frontend/init', function() {
        elementorFrontend.hooks.addAction( 'frontend/element_ready/polor_posts.default', accordion );
    } );
} )( jQuery );