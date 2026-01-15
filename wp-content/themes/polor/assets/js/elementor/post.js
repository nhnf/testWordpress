( function( $ ) {
    "use strict";  
    var polorPostHandle = function( $scope, $ ) {
 
        var offset = 0;
        
        var found_posts = typeof polor_post_load_more !== 'undefined' ? polor_post_load_more.found_posts : 0;

        $( document).on( 'click', '.load-more-button', function(){

            var _this = $( this), posts_per_page = parseInt( polor_post_load_more.posts_per_page);
   
            offset += posts_per_page;
 
            $.ajax({
                type: 'POST',
                url: main_data.ajaxurl,
                dataType: 'json',
                data: {
                    action: 'polor_loadmore_post',
                    post_per_page: posts_per_page,
                    offset: offset,
                    order:  polor_post_load_more.order,             
                    orderby:  polor_post_load_more.orderby,
                    category: polor_post_load_more.cat_id,
                    tag: polor_post_load_more.tag_id,
                    image_size: polor_post_load_more.image_size,
                    ajax_nonce: main_data.nonce             
                },
                beforeSend: function(){
                    _this.addClass( 'is-loading');
                },
                success: function( res) {
                
                    _this.removeClass( 'is-loading');

                    $( '.posts-load-more').before( res.html).hide().fadeIn("slow");  
                   
                    if( ( offset + posts_per_page) >= found_posts){           
                        _this.closest( '.posts-load-more').hide();
                    }
            
                }
            })
        })
    };
 
    // Make sure you run this code under Elementor.
    $( window ).on( 'elementor/frontend/init', function() {
    
        elementorFrontend.hooks.addAction( 'frontend/element_ready/polor_posts.default', polorPostHandle );        
    } );
} )( jQuery );