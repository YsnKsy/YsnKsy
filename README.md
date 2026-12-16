<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="./assets/banner-light.svg">
  <img alt="Yassine Kassy, Senior Software Engineer: Systems Architecture & Blockchain" src="./assets/banner-dark.svg" width="100%">
</picture>

<p align="center">
  <a href="https://ysnksy.github.io/react-native-wallet-core/"><img alt="Docs" src="https://img.shields.io/badge/docs-ysnksy.github.io-3DD9C1?style=for-the-badge&labelColor=0F1A26&logo=readthedocs&logoColor=3DD9C1"></a>
  <a href="https://www.linkedin.com/in/yassinekassy/"><img alt="LinkedIn" src="https://img.shields.io/badge/linkedin-yassinekassy-3DD9C1?style=for-the-badge&labelColor=0F1A26&logo=linkedin&logoColor=3DD9C1"></a>
  <img alt="Location" src="https://img.shields.io/badge/based_in-Canada-3DD9C1?style=for-the-badge&labelColor=0F1A26&logo=googlemaps&logoColor=3DD9C1">
  <img alt="Open to opportunities" src="https://img.shields.io/badge/open_to-opportunities-3DD9C1?style=for-the-badge&labelColor=0F1A26&logo=handshake&logoColor=3DD9C1">
</p>

---

```rust
pub struct Engineer {
    name: &'static str,
    role: &'static str,
    focus: [&'static str; 3],
    belief: &'static str,
}

pub const ME: Engineer = Engineer {
    name: "Yassine Kassy",
    role: "Senior Software Engineer @ Desjardins",
    focus: ["systems architecture", "blockchain", "mobile"],
    belief: "Keys stay on the device. Signing stays offline.",
};
```

I build the layer under wallets and apps: cryptography in **Rust**, exposed to **React Native** over JSI and to the web as **WebAssembly**, tested byte for byte against independent implementations. From Android system settings to multi-chain signing, I like the parts that have to be right.

## 🔐 Featured

<table>
<tr>
<td width="50%" valign="top">

### [react-native-wallet-core](https://ysnksy.github.io/react-native-wallet-core/)

<sub>📖 Docs online · source going public soon</sub>

Non-custodial multi-chain wallet core for React Native: **keys in Rust, signing offline**.

- Bitcoin, Litecoin, Dogecoin, Dash, DigiByte, Ravencoin, EVM, Solana, Tron, Cosmos SDK, Stellar
- One Rust crate, two runtimes: JSI via uniffi on iOS & Android, WebAssembly on web & Node
- Cross-tested against viem, ethers, @solana/kit, bitcoinjs-lib and CosmJS; fuzzed parsers; Secure Enclave & Android Keystore storage

![Rust](https://img.shields.io/badge/Rust-0F1A26?logo=rust&logoColor=3DD9C1) ![TypeScript](https://img.shields.io/badge/TypeScript-0F1A26?logo=typescript&logoColor=3DD9C1) ![WebAssembly](https://img.shields.io/badge/WebAssembly-0F1A26?logo=webassembly&logoColor=3DD9C1)

</td>
<td width="50%" valign="top">

### [react-native-location-enabler](https://github.com/YsnKsy/react-native-location-enabler)

Makes sure an Android device's system settings match an app's location needs (GPS, Wi‑Fi scanning) without leaving the app.

[![Stars](https://img.shields.io/github/stars/YsnKsy/react-native-location-enabler?style=flat&color=3DD9C1&labelColor=0F1A26&logo=github)](https://github.com/YsnKsy/react-native-location-enabler/stargazers) [![Forks](https://img.shields.io/github/forks/YsnKsy/react-native-location-enabler?style=flat&color=3DD9C1&labelColor=0F1A26)](https://github.com/YsnKsy/react-native-location-enabler/network/members) [![npm](https://img.shields.io/npm/dm/react-native-location-enabler?style=flat&color=3DD9C1&labelColor=0F1A26&logo=npm&label=downloads)](https://www.npmjs.com/package/react-native-location-enabler)

### [convertmad](https://github.com/YsnKsy/convertmad)

Converts Moroccan Dirham to its subunits (centime, rial) and back, in TypeScript.

</td>
</tr>
</table>

## 🧰 Toolbox

<p align="center">
  <img alt="Rust, TypeScript, JavaScript, Go, React, Node.js, Swift, Kotlin, WebAssembly, Firebase, GitHub Actions" src="https://skillicons.dev/icons?i=rust,ts,js,go,react,nodejs,swift,kotlin,wasm,firebase,githubactions&perline=11&theme=dark">
</p>

| Layer | What I reach for |
|---|---|
| **Core** | Rust · Go · `uniffi` · `wasm-bindgen` · `secp256k1` · `ed25519` · BIP‑32/39/44 · PSBT |
| **Mobile** | React Native (New Architecture, JSI, TurboModules) · Expo · Swift · Kotlin |
| **Web3** | EVM (viem, ethers) · Solana · Bitcoin & UTXO chains · Cosmos SDK · Stellar · go-ethereum |
| **Quality** | property tests · `cargo-fuzz` · cross-implementation tests · supply-chain CI |

## 🧭 Path

Shipping software since 2011, from VoIP servers in Montréal to banking frontends in Québec.

| When | Where | Role |
|---|---|---|
| 2021 → now | **Desjardins** · Lévis, QC | Senior Frontend Developer (JS · TS) |
| 2020 – 2021 | Self-employed | Full Stack Developer |
| 2018 – 2020 | **JDC SA** · Marrakech | JavaScript Developer |
| 2018 | **BeMore Consulting** · Agadir | Lead Software Developer |
| 2013 – 2017 | Self-employed | Full Stack Developer |
| 2011 – 2013 | **D2Technologie** · Montréal area | Programmer Analyst · VoIP/ToIP admin (Asterisk) |

<sub>🎓 A.E.C. Programmer Analyst & Database Administrator, Montreal College of Management and Technology · Computer Science Technology, LaSalle College · 📜 React Native & ReactJS certified (Pentalog HR)</sub>

## 🐍 Contributions

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/YsnKsy/YsnKsy/output/snake-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/YsnKsy/YsnKsy/output/snake.svg">
  <img alt="Contribution graph eaten by a snake" src="https://raw.githubusercontent.com/YsnKsy/YsnKsy/output/snake.svg" width="100%">
</picture>

<p align="center">
  <sub>Built from <code>scripts/build-banner.mjs</code> · no tracker, no secrets, nothing signed online.</sub>
</p>
