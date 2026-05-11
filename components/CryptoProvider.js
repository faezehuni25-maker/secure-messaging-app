import { encryptMessage, decryptMessage } from '../lib/crypto';

export default function CryptoProvider({ render }) {
  const encrypt = (plaintext) => {
    try {
      return encryptMessage(plaintext);
    } catch (error) {
      console.error('Encryption failed', error);
      throw error;
    }
  };

  const decrypt = (ciphertextWithIv) => {
    try {
      return decryptMessage(ciphertextWithIv);
    } catch (error) {
      console.error('Decryption failed', error);
      throw error;
    }
  };

  return render({ encrypt, decrypt });
}