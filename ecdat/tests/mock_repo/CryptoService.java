package com.enterprise.crypto;

import javax.crypto.Cipher;
import java.security.KeyPair;
import java.security.KeyPairGenerator;
import java.security.MessageDigest;

/**
 * Mock Java Crypto Service triggering Area 4 Code Architecture Blast Radius Alert.
 */
public class CryptoService {

    public byte[] encryptData(byte[] plaintext) throws Exception {
        KeyPairGenerator keyGen = KeyPairGenerator.getInstance("RSA");
        keyGen.initialize(2048);
        KeyPair keyPair = keyGen.generateKeyPair();

        // Vulnerable Direct RSA Cipher call without KEM/DEM hybrid wrapper
        Cipher cipher = Cipher.getInstance("RSA/ECB/PKCS1Padding");
        cipher.init(Cipher.ENCRYPT_MODE, keyPair.getPublic());
        
        // Direct asymmetric payload encryption
        return cipher.doFinal(plaintext);
    }

    public byte[] hashData(byte[] data) throws Exception {
        MessageDigest md = MessageDigest.getInstance("SHA-1");
        return md.digest(data);
    }
}
