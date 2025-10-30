sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("odataapp.controller.home", {
        onInit() {
        },
        oBackPage:function()
        {
            var ohistory=sap.ui.core.routing.History.getInstance();
            var prevHash=ohistory.getPreviousHash();
            if(prevHash!==undefined)
            {
                window.history.go(-1);
            
            }
            else{
                this.getOwnerComponent().getRouter().navTo("TripPinDisplay",{},true);
                
            }
            
        }
    });
});