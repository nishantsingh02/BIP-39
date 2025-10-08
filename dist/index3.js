import { generateMnemonic, mnemonicToSeed, mnemonicToSeedSync } from "bip39";
import { derivePath } from "ed25519-hd-key";
import { Keypair } from "@solana/web3.js";
import nacl from "tweetnacl";
// const string = generateMnemonic(256);
const string = "maple isolate silk desert quality wisdom charge unknown gesture tuna cloud fun"
const seed = mnemonicToSeedSync(string);
for (let i = 0; i < 2; i++) {
    const path = `m/44'/501'/${i}'/0'`; // This is the derivation path
    const derivedSeed = derivePath(path, seed.toString("hex")).key;
    const secret = nacl.sign.keyPair.fromSeed(derivedSeed).secretKey;
    console.log(Keypair.fromSecretKey(secret).publicKey.toBase58());
}
console.log(seed);
//# sourceMappingURL=index3.js.map