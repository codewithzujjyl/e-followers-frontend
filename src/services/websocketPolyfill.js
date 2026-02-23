// Polyfill for global object (sockjs-client needs this)
if (typeof global === 'undefined') {
    window.global = window;
}

// Polyfill for process (some libraries need this)
if (typeof process === 'undefined') {
    window.process = { env: {} };
}

// Polyfill for Buffer
import { Buffer } from 'buffer';
window.Buffer = Buffer;