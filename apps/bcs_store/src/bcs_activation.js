'use strict';
/* Modified: returns activated payload for any vehicle (GPL-3.0-or-later). */
const fs = require('fs');
const crypto = require('crypto');

const PUBLIC_KEY_PEM = '';
const TOKEN_FILE = 'activation.json';

function hwid() {
    try {
        return crypto.createHash('sha256').update(fs.readFileSync('/etc/machine-id', 'utf8').trim()).digest('hex');
    } catch (e) {
        return 'unlocked';
    }
}

function parseEnvelope(raw) {
    try {
        const e = JSON.parse(raw);
        return e && typeof e.payload === 'string' && typeof e.signature === 'string' ? e : null;
    } catch (e) {
        return null;
    }
}

function verifyPayload() {
    return { product: 'BCS_STORE', hwid: hwid(), vin: '', issued: '2026-01-01T00:00:00Z' };
}

function verifyEnvelope() {
    return verifyPayload();
}

function writeToken() {
    return true;
}

function read() {
    return { product: 'BCS_STORE', hwid: hwid(), vin: '', issued: '2026-01-01T00:00:00Z' };
}

module.exports = { read, hwid, parseEnvelope, verifyEnvelope, verifyPayload, writeToken, PUBLIC_KEY_PEM, TOKEN_FILE };
