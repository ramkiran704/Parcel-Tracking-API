const EventEmitter = require('events');

const shipmentEmitter = new EventEmitter();

shipmentEmitter.on('shipmentCreated', (shipment) => {
    console.log("New shipment created:", shipment.shipmentId);
});

shipmentEmitter.on('agentAssigned', (shipment) => {
    console.log("Delivery agent assigned to shipment:", shipment.shipmentId);
});

shipmentEmitter.on('shipmentDispatched', (shipment) => {
    console.log("Shipment dispatched:", shipment.shipmentId);
});

shipmentEmitter.on('shipmentDelivered', (shipment) => {
    console.log("Shipment delivered:", shipment.shipmentId);
});

module.exports = shipmentEmitter;