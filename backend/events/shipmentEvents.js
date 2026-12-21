const EventEmitter = require('events');

const shipmentEmitter = new EventEmitter();

shipmentEmitter.on('shipmentCreated', (shipment) => {
    console.log("New shipment created:", shipment.Id);
});

shipmentEmitter.on('agentAssigned', (shipment) => {
    console.log("Delivery agent assigned to shipment:", shipment.Id);
});

shipmentEmitter.on('shipmentDispatched', (shipment) => {
    console.log("Shipment dispatched:", shipment.Id);
});

shipmentEmitter.on('shipmentDelivered', (shipment) => {
    console.log("Shipment delivered:", shipment.Id);
});

module.exports = shipmentEmitter;