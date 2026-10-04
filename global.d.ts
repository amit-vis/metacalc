// global.d.ts
export {};

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      remove: (id: string) => void;
      ready: (cb: () => void) => void;
    };
  }
}