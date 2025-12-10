const CryptoJS = require('crypto-js');
require('dotenv').config();

const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY;

// Chiffrer des données sensibles
const encrypt = (data) => {
    if (!data) return null;
    try {
        return CryptoJS.AES.encrypt(JSON.stringify(data), ENCRYPTION_KEY).toString();
    } catch (error) {
        console.error('Erreur de chiffrement:', error);
        return null;
    }
};

// Déchiffrer des données
const decrypt = (encryptedData) => {
    if (!encryptedData) return null;
    try {
        const bytes = CryptoJS.AES.decrypt(encryptedData, ENCRYPTION_KEY);
        return JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
    } catch (error) {
        console.error('Erreur de déchiffrement:', error);
        return null;
    }
};

module.exports = {
    encrypt,
    decrypt
};
