declare global {
  interface Number {
    startsWith(value: number): boolean;
    endsWith(value: number): boolean;
    containsDigit(value: number): boolean;
  }
}

function normalizeIntegerValue(value: number): string {
  return Math.trunc(Math.abs(value)).toString();
}

function assertNumericInput(value: number): void {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new TypeError("A finite number argument is required.");
  }
}

Object.defineProperty(Number.prototype, "startsWith", {
  value: function startsWith(this: number, value: number): boolean {
    assertNumericInput(value);
    const subject = normalizeIntegerValue(this.valueOf());
    const token = normalizeIntegerValue(value);
    return subject.startsWith(token);
  },
  writable: true,
  configurable: true
});

Object.defineProperty(Number.prototype, "endsWith", {
  value: function endsWith(this: number, value: number): boolean {
    assertNumericInput(value);
    const subject = normalizeIntegerValue(this.valueOf());
    const token = normalizeIntegerValue(value);
    return subject.endsWith(token);
  },
  writable: true,
  configurable: true
});

Object.defineProperty(Number.prototype, "containsDigit", {
  value: function containsDigit(this: number, value: number): boolean {
    assertNumericInput(value);
    const subject = normalizeIntegerValue(this.valueOf());
    const token = normalizeIntegerValue(value);
    return subject.includes(token);
  },
  writable: true,
  configurable: true
});

export {};
