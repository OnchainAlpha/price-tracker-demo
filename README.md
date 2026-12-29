# Product price tracker demo

**[Try the live demo →](https://onchainalpha.github.io/price-tracker-demo/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

The tea box goes from $12 to $15. **The price per sachet falls** when the pack grows from eight sachets to twelve.

![Six weeks of tea prices with highlighted alerts and the last pack rising to $15.](preview.png)

## Try it in your browser

1. In **Pack price**, week six is 25% higher than week five.
2. Switch to **Per sachet**. The price drops from $1.50 to $1.25, a 16.7% decrease.
3. Set the alert threshold to 25%. The unit-price alerts disappear, but two pack-price increases qualify.

Prices are stored in cents. The selected basis is either the price of a pack or that price divided by its sachet count. The model compares consecutive weeks and flags changes in either direction at or above the threshold. Only the displayed percentages are rounded.

This fictional price history stays on the page. It uses six bundled observations and sends no notifications. No shop or account is connected.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { priceHistory } = require("./model.js");
const result = priceHistory("unit", 10);
console.log(result.alerts.length, result.weeks.at(-1).value); // 3 125
```

[Download the demo](https://github.com/OnchainAlpha/price-tracker-demo/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20price-tracker-demo) to request access. Mention `price-tracker-demo` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
