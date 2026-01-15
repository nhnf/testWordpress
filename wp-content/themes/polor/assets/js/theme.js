;(function ($) {

    "use strict";

    var  header_height = 84, wp_admin_bar = 0, scroll_pos = 0, scroll_top, window_height, backToTop = $(".polor-scroll-top"), relative = $('.polor-scroll-top.relative'), relativeTop = 0, relativeHeight = 0;

    $( document ).ready( function() {

        window_height = $(window).height();
        if( relative.length > 0){
            relativeTop = $('.polor-scroll-top.relative').offset().top;
            relativeHeight = $('.polor-scroll-top.relative').outerHeight();
        }

        polor_mega_menu();

        $( 'body').css( 'opacity', 1);
        
        polor_header_height();

        polor_admin_bar_height();

        polor_mobile_menu();

        polor_smother_scroll();

        polor_one_page_scroll();
        
    });

    $( window).on( 'resize', function () {

        window_height = $(window).height();

        polor_mega_menu();

        polor_header_height();

        polor_admin_bar_height();
    });

    $( window).on( 'scroll', function () {

        scroll_top = $(window).scrollTop();
        
        polor_header_sticky();

        polor_scroll_to_top();

    });

    $( window).on('load', function () {
        $( 'body').addClass( 'page-loaded');
    });
    var polor_header_height  = () =>{

        if( $( '#polor-header').length > 0){
            header_height = $( '#polor-header').outerHeight();
        }
  
        $( 'body').css( { '--polor-header-height': ( header_height)+'px'}); 
    }

    var polor_admin_bar_height = () =>{

        if( $( '#wpadminbar').length > 0){

            wp_admin_bar = $( '#wpadminbar').outerHeight();
        }        

        $( 'body').css( { '--admin-bar-height': wp_admin_bar+'px'});
    }

    $.fn.polorShowMagnificPopup = function () {
        $.magnificPopup.open({
            items: {
                src: $( this)
            },
            type: 'inline',
            removalDelay: 500, //delay removal by X to allow out-animation
            tClose: 'Close',
            callbacks: {
                beforeOpen: function () {
                    this.st.mainClass ='mfp-move-horizontal';
                    $( 'html').addClass( 'mfp-is-open');
                },
                open: function () {
                    // Will fire when this exact popup is opened
                    // this - is Magnific Popup object
                },
                close: function () {
                    $( 'html').removeClass( 'mfp-is-open');
                }
                // e.t.c.
            },
            closeMarkup: '<span title="%title%" class="mfp-close"></span>'
        });
    };

    function polor_mobile_menu(){

        $( '.polor-mobile-menu li.menu-item-has-children').append( '<span class="holder"></span>' );


        $( document).on('click','.holder',function() {
            var el = $( this ).closest( 'li' );
            if ( el.hasClass( 'open' ) ) {
                el.removeClass( 'open' );
                el.find( 'li' ).removeClass( 'open' );
                el.find( 'ul' ).slideUp();
            } else {
                el.addClass( 'open' );
                el.children( 'ul' ).slideDown();
                el.siblings( 'li' ).children( 'ul' ).slideUp();
                el.siblings( 'li' ).removeClass( 'open' );
                el.siblings( 'li' ).find( 'li' ).removeClass( 'open' );
                el.siblings( 'li' ).find( 'ul' ).slideUp();
            }
        });

        $( document).on( 'click', '.mobile-menu-anchor', function(e){

            e.preventDefault();

            e.stopPropagation();

            var target = $(this).attr( 'data-target');
     
            $( target).polorShowMagnificPopup();
        });
    }


    $( document.body ).on( 'polor_scrolltringer_refresh', function() {

        let triggers = ScrollTrigger.getAll();  

        triggers.forEach( trigger => {      
            trigger.refresh();
        });
        
    });

    var getSamePageAnchor = ( link) => {

        const location = window.location;

        const $link = $(link);

        if (
            $link.prop('protocol') !== location.protocol ||
            $link.prop('host') !== location.host ||
            $link.prop('pathname') !== location.pathname ||
            $link.prop('search') !== location.search
        ) {
            return false;
        }

        return $link.prop('hash');
    }

    window.getSamePageAnchor = getSamePageAnchor;
    
    var scrollToHash = ( _offset, hash, e) => {

        const $elem = hash ? $(hash) : null;

        if ($elem && $elem.length) {

            if (e) e.preventDefault();

            gsap.to( window, { scrollTo: { y: $elem.offset().top, offsetY: _offset} });

        }
    }

    var polor_one_page_scroll = () =>{

        var _offset = 0;

        var _hashToScroll = null;
        
        $( 'a').on('click', function (e) {

            const hash = getSamePageAnchor(this);

            if (!hash) return;

            e.preventDefault();

            _offset = $(this).data('onepage-offset') || 0;  
    
            if ( $.magnificPopup.instance && $.magnificPopup.instance.isOpen) {

                _hashToScroll = hash;

                $.magnificPopup.close();

            } else {
            
                scrollToHash(_offset, hash);
            }

            $(document).on('mfpClose', function () {

                if (_hashToScroll) {

                    scrollToHash(_offset, _hashToScroll);

                    _hashToScroll = null;
                }
            });

        });
    }

    var polor_header_sticky = () => {

        if( scroll_pos > scroll_top && header_height * 5 <= scroll_top){  

            $( '.polor-header-sticky').addClass( 'is-sticky');           

        }else{

            $( '.polor-header-sticky').removeClass( 'is-sticky');

        }
  
        scroll_pos = scroll_top;
    }

    var polor_smother_scroll = () => {

        if( $( 'body').hasClass( 'polor-smooth-scroll')){

            gsap.registerPlugin( ScrollTrigger, ScrollSmoother);

            ScrollSmoother.create({
                smooth: 1, // how long (in seconds) it takes to "catch up" to the native scroll position
                effects: true, // looks for data-speed and data-lag attributes on elements
                smoothTouch: 0.1, // much shorter smoothing time on touch devices (default is NO smoothing on touch devices)
            });
        }   
    }
    
 
    function polor_mega_menu(){

        $( '.polor-menu-navigation .menu-item-has-children').each( function(){

            var item_offset_left = $(this).offset().left; 

            $( this).css( '--polor-menu-item-offset-left', item_offset_left+'px');     
        });
    }


    var updateBackToTopProgress = () => {

        var scrollHeight = $( document).height() - $( window).height();

        var scrollPercent = Math.min(( scroll_top / scrollHeight) * 100, 100);

        backToTop.css("--scroll-progress", `${scrollPercent}%`);
  
    }; 
 
    function polor_scroll_to_top() {
        
        if( backToTop.hasClass( 'fixed')){

            if ( scroll_top > window_height) {

                $('.polor-scroll-top').addClass('on').removeClass('off');

                if ( scroll_top + window_height >= relativeTop - relativeHeight) {

                    $('.polor-scroll-top').addClass('off').removeClass('on');      

                } else {
        
                    $('.polor-scroll-top').addClass('on').removeClass('off');
                }
            } else {

                $('.polor-scroll-top').addClass('off').removeClass('on');
        
            }
            updateBackToTopProgress();
        }
        
        $('.polor-scroll-top').click(function (e) {
            e.preventDefault();
            e.stopPropagation();
            $('html, body').stop().animate({ scrollTop: 0}, 800);
        });
    }     
})(jQuery); 