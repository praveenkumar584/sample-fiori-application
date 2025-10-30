sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("odataapp.controller.View1", {
        onInit() {
        },
        view_products:function()
        {
            var oroute=sap.ui.core.UIComponent.getRouterFor(this);
            oroute.navTo("odataDisplay");
        },
        View_data:function()
        {
            var oroute1=sap.ui.core.UIComponent.getRouterFor(this);
            oroute1.navTo("TripPinDisplay");
        }
    });
});