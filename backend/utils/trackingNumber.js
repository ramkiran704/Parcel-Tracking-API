function generate(shipments) {
    let trackingNumber;
    do {
        const r = Math.floor(10000 + Math.random() * 90000);
        trackingNumber = "PRCL-2026-" + r;
    } while (shipments.find(s => s.trackingNumber === trackingNumber));
    return trackingNumber;
}

module.exports = generate;
