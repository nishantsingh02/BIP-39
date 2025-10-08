import { generateMnemonic, mnemonicToSeed, mnemonicToSeedSync } from "bip39";
const string = generateMnemonic(256);
const seed = mnemonicToSeedSync(string);
console.log(seed);
//# sourceMappingURL=index2.js.map