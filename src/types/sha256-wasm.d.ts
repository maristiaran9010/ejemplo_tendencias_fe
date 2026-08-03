declare module 'sha256-wasm' {
  interface Sha256Hash {
    update: (input: string | Uint8Array, enc?: string) => Sha256Hash;
    digest: (enc?: 'hex' | 'base64' | 'utf8' | 'utf-8') => string | Uint8Array;
  }

  interface Sha256Wasm {
    (): Sha256Hash;
    ready: () => Promise<void>;
  }

  const sha256: Sha256Wasm;
  export default sha256;
}