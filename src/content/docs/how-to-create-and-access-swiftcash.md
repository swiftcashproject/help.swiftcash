---
title: "How to Create and Access a SwiftCash Wallet"
description: "The official SwiftCash wallet supports four ways to access your wallet: email and password, private key, MetaMask, and watch-only address."
pubDate: "2026-10-20"
---

The official [SwiftCash wallet](https://app.swiftcash.cc/) supports four ways to access your wallet: email and password, private key, MetaMask, and watch-only address.

Unlike a conventional online account, your wallet's private keys are generated or accessed locally in your browser. You remain in control of your funds, and transactions are broadcast to the relevant cryptocurrency network.

## 1. Choose Your Login Method

Open the official website: [**app.swiftcash.cc**](https://app.swiftcash.cc/).

The default login method uses an email address and password. Three additional options are available at the bottom of the login page.

![The SwiftCash wallet login page](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhwsQrPo756IPLWTIm0-JdTeJ8uixVBvA2Xa0FN3y7jEhEYfc3c6lcsqdAnvqqNVSAIjqx2ZYU6Qf-Y3s3CsRSpEyDpZbY0TBFmYH6YTYjaEmJ3i6NaVI7CPwr6pOcSUZGvlmd8U1iakmrKY4oxRIb42rMtEJpXsKXXDoqRx0p9ae_z1zsSSSVlOhNUtVWe/s1600/image.png)

### Email and Password with an optional 4-digit PIN

Enter an email address and password to derive your wallet's private key.

Your email address does not need to be a real, working email address. It is used as an input to the key-derivation process rather than as a conventional account identifier that requires email verification.

For heightened protection during authentication, you can opt into the 4-digit PIN feature via the interface checkbox. Selecting this triggers a secure, interactive on-screen touch keypad designed to safeguard credential entry. The entered PIN is dynamically bound to your credential string and woven directly into the key-derivation loop, offering an additional layer of security and defense against unauthorized access.

![The 4-digit PIN touch keypad](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiRnFa7mDtLBv7TVwPJDJOu0QzqDWe8MkdJ4JrSWTy0PyJdZ-Nu-zq21OZWwoQazxS5xh1G05l4P_STWCiCtyxbWDGlYX0uEW0zMYUD2pQBcJT68pRojyt9MD42r6oV-IJUH4-ChgNuqnedZH0-s5rGiTLWjB4mRnEXGntfiwBx7QR5IOzUWFESF-K20YfJ/s1600/image.png)

**Important:** Remember your email address, password, and 4-digit PIN (if enabled) exactly. Because your private keys are derived deterministically on the client side, all inputs are required to regenerate the exact same key. If you lose any of these credentials, there is no centralized recovery mechanism and no way to recover your funds.

### Private Key

Select the private-key option to access a wallet using an existing private key.

This option is useful if you already have a supported private key and want to access the corresponding wallet without using email and password.

**Security warning:** Anyone who obtains your private key may be able to control the funds associated with it. Never share your private key with anyone.

### MetaMask

Select the MetaMask option to connect your MetaMask wallet.

This option supports BNB, native SWIFT on the BNB Chain, and supported USDT tokens on the BNB Chain. The available features depend on the connected wallet and supported network.

Make sure MetaMask is connected to the correct network before proceeding.

### Watch-Only Address

Select the watch-only option and enter a public address to view its balance.

Watch-only mode is intended for monitoring balances. It does not give you control over the private keys or allow you to spend the funds associated with the address.

You can use it to monitor an address without importing its private key.

## 2. How Credentials and Optional PINs Derive Your Wallet

When authenticating via email and password, the application deterministically concatenates your inputs into a structured string:

`email;password` (or `email;password;pin` if a security PIN is enabled)

This string serves as the entropy foundation for a Keccak-256 cryptographic hashing pipeline. For backward compatibility, PIN protection remains optional. Without a PIN, the wallet falls back to the legacy method using exactly 144,000 hashing iterations, not counting the initial hash. When a PIN is used, the hashing workload starts at 7⁷ (823,543) iterations, increasing by 10 iterations per PIN value (7⁷ + PIN × 10). The PIN is also incorporated into every hashing cycle.

For the technical implementation, review the [SwiftCash wallet source code on GitHub](https://github.com/swiftcashproject/app.swiftcash).

## 3. Which Cryptocurrencies Are Supported?

The wallet supports several cryptocurrencies across their respective networks. The available features depend on the selected login method and cryptocurrency. For example, MetaMask access is limited to supported assets on the BNB Chain, whereas the wallet's private-key and email-and-password options can provide access to supported cryptocurrencies on their native networks.

- **BNB:** Send and receive BNB on the BNB Chain.
- **SwiftCash (SWIFT):** Use native SWIFT on the BNB Chain.
- **Tether (USDT):** Send and receive supported USDT tokens on the BNB Chain.
- **Bitcoin (BTC):** Send and receive Bitcoin on the Bitcoin network.
- **Litecoin (LTC):** Send and receive Litecoin on the Litecoin network.
- **Dogecoin (DOGE):** Send and receive Dogecoin on the Dogecoin network.

## 4. Official Website and Open-Source Code

Always make sure you are using the official SwiftCash wallet:

**Website:** [https://app.swiftcash.cc](https://app.swiftcash.cc/)

The website is hosted on GitHub Pages using the official SwiftCash domain.

The wallet's source code is publicly available:

**GitHub:** [https://github.com/swiftcashproject/app.swiftcash](https://github.com/swiftcashproject/app.swiftcash)

You can inspect the code to understand how the wallet works and verify its implementation.

## 5. What's Next?

Once you have accessed your wallet, you can explore the guides for individual features and cryptocurrencies.

Whether you want to send Bitcoin, receive Dogecoin, manage Litecoin transactions, or use SwiftCash's deposit and interest-rate features, the relevant guides will walk you through the process step by step.

**Remember:** Always verify the website address before entering your credentials or importing a private key. Keep your credentials and private keys secret, and never share them with anyone.
