# Super Broker Community

An independent, local-first freight workflow demo by Imagine AI. This first public edition is inspired by a subset of the product's earlier workflow. It is not a snapshot of the private Super Broker app or a reproduction of every feature in v70.

## Try it

1. Clone or download this repository and open `index.html` in a browser.
2. Search for a lane or reference, or filter by equipment.
3. Advance a fictional shipment from **New** to **Review** to **Quote ready**. Reset to start over.

There are no dependencies, credentials, client records or network integrations. Changes are in memory and reset on reload. “Quote ready” is a local demo status, not a price, an outgoing message, a booking or an external approval.

## Tests

Run `node --test app.test.cjs` with Node.js 20 or later.

## Contributing

Issues and focused pull requests are welcome. Use synthetic examples only. Do not include real shipment data, credentials, client contacts, or vendor exports.

The standalone code here is MIT-licensed. No rights to private products, integrations, data, or trademarks are granted.
