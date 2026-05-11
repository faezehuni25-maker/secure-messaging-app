import CryptoJS from 'crypto-js';

const AES_KEY_HEX = process.env.NEXT_PUBLIC_ENCRYPTION_KEY || '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef';
const KEY = CryptoJS.enc.Hex.parse(AES_KEY_HEX);

export function encryptMessage(plaintext) {
  const iv = CryptoJS.lib.WordArray.random(16);
  const encrypted = CryptoJS.AES.encrypt(plaintext, KEY, {
    iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });

  const ivHex = iv.toString(CryptoJS.enc.Hex);
  const cipherText = encrypted.toString();
  return `${ivHex}:${cipherText}`;
}

export function decryptMessage(ciphertextWithIv) {
  const [ivHex, ciphertext] = ciphertextWithIv.split(':');

  if (!ivHex || !ciphertext) {
    throw new Error('Invalid encrypted payload format');
  }

  const iv = CryptoJS.enc.Hex.parse(ivHex);
  const decrypted = CryptoJS.AES.decrypt(ciphertext, KEY, {
    iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });

  return decrypted.toString(CryptoJS.enc.Utf8);
}