import * as ed from "@noble/ed25519";
async function main() {
    const privKey = ed.utils.randomSecretKey(); // Generate a secure random private key
    // Convert the message to a Uint8Array
    const message = new TextEncoder().encode("nishu in love");
    // Generate the public key from the private key
    const pubKey = await ed.getPublicKeyAsync(privKey);
    // Sign the message
    const signature = await ed.signAsync(message, privKey);
    // Verify the signature
    const isValid = await ed.verifyAsync(signature, message, pubKey);
    // Output the result
    console.log(isValid); // Should print `true` if the signature is valid
}
main();
//# sourceMappingURL=index.js.map