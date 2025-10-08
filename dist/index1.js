import { Keypair } from "@solana/web3.js";
import nacl from "tweetnacl";
// Generate a new keypair
const keypair = Keypair.generate(); // static function we dont need to make a instance of it by just doing  new keypair()
// Extract the public and private keys
const publicKey = keypair.publicKey.toString();
const secretKey = keypair.secretKey;
// Display the keys
console.log("Public Key:", publicKey);
console.log("Private Key (Secret Key):", secretKey);
// Convert the message to a Uint8Array
const message = new TextEncoder().encode("nishu in love");
const signature = nacl.sign.detached(message, secretKey);
const result = nacl.sign.detached.verify(message, signature, keypair.publicKey.toBytes());
console.log(result);
//# sourceMappingURL=index1.js.map