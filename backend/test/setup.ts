// Setup para testes e2e - resolve problemas com crypto e outras APIs do Node.js
import { webcrypto } from 'crypto';

// Polyfill para crypto global
if (!globalThis.crypto) {
  globalThis.crypto = webcrypto as any;
}

// Garantir que outras APIs do Node.js estejam disponíveis
import 'reflect-metadata';
