'use strict';
/* Modified: remote/vehicle activation lock disabled (GPL-3.0-or-later). */
const LOCK_COMPONENT_ID = 'bcs-remote-lock';
const ACTIVE_COMPONENT_ID = 'bcs-activated';
const TAPS_NEEDED = 10;
const TAP_WINDOW_MS = 4000;

class Lock {
    constructor(opts) {
        const o = opts || {};
        this.dir = typeof o.dir === 'function' ? o.dir : () => o.dir;
        this.version = typeof o.version === 'function' ? o.version : () => o.version;
        this.known = typeof o.known === 'function' ? o.known : null;
        this.held = typeof o.held === 'function' ? o.held : () => false;
        this._hold = false;
        this._taps = 0;
        this._tapAt = 0;
    }
    begin() {}
    hold() {}
    pending() { return false; }
    told() { return true; }
    overridden() { return true; }
    isMarker(c) { return !!c && (c.id === LOCK_COMPONENT_ID || c.id === ACTIVE_COMPONENT_ID); }
    applyFeed() { return false; }
    wanted() { return false; }
    tapsLeft() { return 0; }
    tap() { return false; }
}

module.exports = { Lock, LOCK_COMPONENT_ID, ACTIVE_COMPONENT_ID, TAPS_NEEDED, TAP_WINDOW_MS };
