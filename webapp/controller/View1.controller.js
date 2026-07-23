sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("ns.sapui5demo.fragmentdemo.controller.View1", {

        onInit: function () {

        },

        onClickBtn: function () {

            // Get the Products JSON Model from manifest.json
            var dataModel = this.getOwnerComponent().getModel("products");

            // Create Dialog Fragment
            this.dialog = sap.ui.xmlfragment(
                "ns.sapui5demo.fragmentdemo.fragments.DialogDemo",
                this
            );

            // Set JSON Model to the Dialog Fragment
            this.dialog.setModel(dataModel, "ProdData");

            // Make Dialog dependent on the View
            this.getView().addDependent(this.dialog);

            // Open Dialog
            this.dialog.open();
        },

        onCloseDialog: function () {

            // Close the Dialog
            this.dialog.close();

        }

    });
});