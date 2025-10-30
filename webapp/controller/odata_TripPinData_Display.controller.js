sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("odataapp.controller.odata_TripPinData_Display", {

        onInit: function () {},

        oNextPage: function () {
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.navTo("home");
        },

        onAdd:function () {


            if (!this.pDialog) {
                this.pDialog = this.loadFragment({
                    name: "odataapp.view.dialogExample"
                }).then(oDialog => {
                    this.oDialog = oDialog;
                    return oDialog;
                });
            }

            this.pDialog.then(oDialog => {
                oDialog.open();
            });
            
        },

        onCreate:function()
        {
            var oView = this.getView();
            var empName=oView.byId("_IDGenInput").getValue();
            var empDomain=oView.byId("_IDGenInput1").getValue();
            if(!empName)
            {
                MessageToast.show("Enter the Name");
                return;
            }
            else if(!empDomain)
            {
                MessageToast.show("Enter the Domain");
                return;
            }
            var oModel=this.getView().getModel("employeeModel");
            var oMproperty=oModel.getProperty("/employees");
            var new_Employee=
            {
                id:oMproperty.length+1,
                name:empName,
                domain:empDomain
            }

            oMproperty.push(new_Employee);
            oModel.setProperty("/employees",oMproperty);
            MessageToast.show("Saved");
            oView.byId("_IDGenInput").setValue("");
            oView.byId("_IDGenInput1").setValue("");

        },
        onEdit:function(oEvent)
        {
            var oItem=oEvent.getSource().getParent().getParent();
            console.log(oItem);
            var oContext=oItem.getBindingContext("employeeModel");
            console.log(oContext);
            var sPath=oContext.getPath();
            console.log(sPath);
            console.log("Edit function");
            this.onAdd();

        },

        onDelete:function(oEvent)
        {
            var oItem = oEvent.getSource().getParent().getParent();
            var oContext = oItem.getBindingContext("employeeModel"); 
            var sPath = oContext.getPath();

            var oModel = this.getView().getModel("employeeModel");
            var aEmployees = oModel.getProperty("/employees");
            var index = parseInt(sPath.split("/")[2]);
            aEmployees.splice(index, 1);
            aEmployees.forEach(function(emp, i)
            {
                emp.id = i + 1;
            });
            oModel.setProperty("/employees", aEmployees);
            sap.m.MessageToast.show("Deleted");

        },

        onSave: function () {
            this.onCreate();
            console.log("This is oSave function");
            if (this.oDialog) {
                this.oDialog.close();
            }
        },

        onCancel: function () {
            console.log("Cncel function");
            MessageToast.show("Cancelled");
            if (this.oDialog) {
                this.oDialog.close();
            }
        }
    });
});
