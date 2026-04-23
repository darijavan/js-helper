declare global {
  interface String {
    reverse(): string;
  }
}

Object.defineProperty(String.prototype, "reverse", {
  value: function reverse(this: string): string {
    return this.split("").reverse().join("");
  },
  writable: true,
  configurable: true
});

export {};
