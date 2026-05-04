function gcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);

  while (y !== 0) {
    const remainder = x % y;
    x = y;
    y = remainder;
  }

  return x === 0 ? 1 : x;
}

function normalize(numerator, denominator) {
  if (denominator === 0) {
    throw new Error("Denominator cannot be zero");
  }

  let n = numerator;
  let d = denominator;

  if (d < 0) {
    n = -n;
    d = -d;
  }

  if (n === 0) {
    return [0, 1];
  }

  const factor = gcd(n, d);
  return [n / factor, d / factor];
}

function isIntegerString(value) {
  return /^[-+]?\d+$/.test(value);
}

function parseStringInput(value) {
  if (value.includes("/")) {
    const match = value.match(/^([-+]?\d+)\/([-+]?\d+)$/);

    if (!match) {
      throw new Error("Invalid fraction string: expected 'a/b'");
    }

    return [Number(match[1]), Number(match[2])];
  }

  if (isIntegerString(value)) {
    return [Number(value), 1];
  }

  throw new Error("Invalid fraction string: expected 'a/b'");
}

function parseInput(numeratorOrInput, denominator) {
  if (denominator !== undefined) {
    if (!Number.isInteger(numeratorOrInput) || !Number.isInteger(denominator)) {
      throw new Error("Invalid numeric input");
    }

    return [numeratorOrInput, denominator];
  }

  if (numeratorOrInput instanceof Fraction) {
    return [numeratorOrInput.numerator, numeratorOrInput.denominator];
  }

  if (typeof numeratorOrInput === "number") {
    if (!Number.isInteger(numeratorOrInput)) {
      throw new Error("Invalid numeric input");
    }

    return [numeratorOrInput, 1];
  }

  if (typeof numeratorOrInput === "string") {
    return parseStringInput(numeratorOrInput);
  }

  throw new Error("Invalid numeric input");
}

class Fraction {
  constructor(numeratorOrInput, denominator) {
    const [rawNumerator, rawDenominator] = parseInput(numeratorOrInput, denominator);
    const [normalizedNumerator, normalizedDenominator] = normalize(
      rawNumerator,
      rawDenominator
    );

    this.numerator = normalizedNumerator;
    this.denominator = normalizedDenominator;

    Object.freeze(this);
  }

  static from(input) {
    return input instanceof Fraction ? input : new Fraction(input);
  }

  add(value) {
    const other = Fraction.from(value);
    const numerator =
      this.numerator * other.denominator + other.numerator * this.denominator;
    const denominator = this.denominator * other.denominator;
    return new Fraction(numerator, denominator);
  }

  sub(value) {
    const other = Fraction.from(value);
    const numerator =
      this.numerator * other.denominator - other.numerator * this.denominator;
    const denominator = this.denominator * other.denominator;
    return new Fraction(numerator, denominator);
  }

  mul(value) {
    const other = Fraction.from(value);
    return new Fraction(
      this.numerator * other.numerator,
      this.denominator * other.denominator
    );
  }

  div(value) {
    const other = Fraction.from(value);

    if (other.numerator === 0) {
      throw new Error("Denominator cannot be zero");
    }

    return new Fraction(
      this.numerator * other.denominator,
      this.denominator * other.numerator
    );
  }

  equals(value) {
    const other = Fraction.from(value);
    return (
      this.numerator === other.numerator && this.denominator === other.denominator
    );
  }

  compare(value) {
    const other = Fraction.from(value);
    const left = this.numerator * other.denominator;
    const right = other.numerator * this.denominator;

    if (left < right) {
      return -1;
    }

    if (left > right) {
      return 1;
    }

    return 0;
  }

  toString() {
    if (this.denominator === 1) {
      return String(this.numerator);
    }

    return `${this.numerator}/${this.denominator}`;
  }

  toDecimal() {
    return this.numerator / this.denominator;
  }
}

module.exports = Fraction;
module.exports.Fraction = Fraction;
module.exports.__internals = { gcd };
