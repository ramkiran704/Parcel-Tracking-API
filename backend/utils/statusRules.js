const order = ['Booked', 'Dispatched', 'In Transit', 'Delivered'];

// A shipment can only move forward. "In Transit" may repeat for a new location.
function canChange(current, next) {
    if (!order.includes(next) || current === 'Delivered') return false;
    if (current === 'In Transit' && next === 'In Transit') return true;
    return order.indexOf(next) > order.indexOf(current);
}

function isDelayed(shipment) {
    const today = new Date().toISOString().slice(0, 10);
    return shipment.status !== 'Delivered' && shipment.expectedDeliveryDate < today;
}

module.exports = { canChange, isDelayed };
