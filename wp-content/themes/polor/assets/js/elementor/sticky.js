( function( $ ) {
    class polorElementorSticky extends elementorModules.frontend.handlers.Base {

        getSticky() {
            return this.getCurrentDeviceSetting( 'polor_sticky' );
        }

        getStickyOffset() {
            return this.getCurrentDeviceSetting( 'polor_sticky_offset' );
        }

        getStickyTrigger() {
            return this.getCurrentDeviceSetting( 'polor_sticky_trigger' );
        }

        getStickyEndPoint() {

            var _endpoint;

            if( this.getElementSettings( 'polor_sticky_trigger') !== ''){

                _endpoint = $( '#'+this.getElementSettings( 'polor_sticky_trigger')).outerHeight() - this.$element.outerHeight();
            }else{
                _endpoint = this.$element.parents().outerHeight() - this.$element.outerHeight();
            }

            return _endpoint;
        }

        run(){
            var currentDeviceMode = elementorFrontend.getCurrentDeviceMode(),
                activeDevices = this.getElementSettings('sticky_on');
            if( this.getSticky()){

                if( !this.sticky && -1 !== activeDevices.indexOf(currentDeviceMode)){
                 
                    var sticky_offset = this.getStickyOffset(),
                        _endpoint = this.getStickyEndPoint();
                    this.sticky = gsap.to( this.$element, {                     
                        scrollTrigger: { 
                            trigger: this.$element,                           
                            start: "-="+sticky_offset,  
                            end: "+="+_endpoint,   
                            pin: this.$element,
                            pinSpacing: false,
                            markers: false,
                        }
                    }); 
                }else{                    
                    if( -1 !== activeDevices.indexOf(currentDeviceMode)){
                        this.sticky.scrollTrigger.enable();
                    }else{
                        if( this.sticky){
                            this.sticky.scrollTrigger.disable();
                        }                            
                    }
                }         
            }else{
                if( this.sticky){
                    this.sticky.scrollTrigger.disable();    
                }              
            }

        }
        onDeviceModeChange() {
            setTimeout(() => this.run());
        }
        onInit() {
            
            this.sticky = false;
            setTimeout(() => this.run());  
            elementorModules.frontend.handlers.Base.prototype.onInit.apply(this, arguments);
            if (elementorFrontend.isEditMode()) {
                elementor.listenTo(elementor.channels.deviceMode, 'change', () => this.onDeviceModeChange());
            }  
        } 
        onElementChange( propertyName ) {

            if (-1 !== ['polor_sticky', 'sticky_on'].indexOf(propertyName)) {
              this.run();
            }
            
            if( 'polor_sticky_offset' === propertyName){
           
                this.sticky.scrollTrigger.vars.start = "-="+this.getStickyOffset();
                this.sticky.scrollTrigger.refresh();
                
            }
            if( 'polor_sticky_trigger' === propertyName){
                
                this.sticky.scrollTrigger.vars.end = "+="+this.getStickyEndPoint();
                this.sticky.scrollTrigger.refresh();
            }
        }
    }
 
    $( window ).on( 'elementor/frontend/init', function() {      
          
        const addHandler  = ( $element ) => {
            elementorFrontend.elementsHandler.addHandler( polorElementorSticky, { $element } );
        };
        elementorFrontend.hooks.addAction( 'frontend/element_ready/container', addHandler  );

    } );
 

} )( jQuery );
 