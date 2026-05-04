const Fraction = require("../index");
const { gcd } = Fraction.__internals;

describe("Fraction API scenario catalog", () => {
  describe("constructor scenarios", () => {
    test("should build from positive numerator and denominator", () => {
      expect(new Fraction(1, 2).toString()).toBe("1/2");
    });

    test("should reduce common factor on construction", () => {
      expect(new Fraction(2, 4).toString()).toBe("1/2");
    });

    test("should normalize negative denominator", () => {
      expect(new Fraction(1, -2).toString()).toBe("-1/2");
    });

    test("should normalize both signs to positive value", () => {
      expect(new Fraction(-1, -2).toString()).toBe("1/2");
    });

    test("should keep zero numerator normalized", () => {
      expect(new Fraction(0, 9).toString()).toBe("0");
    });

    test("should construct integer denominator as whole number output", () => {
      expect(new Fraction(8, 1).toString()).toBe("8");
    });

    test("should construct from integer number input", () => {
      expect(new Fraction(7).toString()).toBe("7");
    });

    test("should construct from negative integer number input", () => {
      expect(new Fraction(-11).toString()).toBe("-11");
    });

    test("should construct from positive fraction string", () => {
      expect(new Fraction("5/9").toString()).toBe("5/9");
    });

    test("should reduce fraction string on construction", () => {
      expect(new Fraction("18/30").toString()).toBe("3/5");
    });

    test("should construct and normalize signed fraction string", () => {
      expect(new Fraction("-14/-21").toString()).toBe("2/3");
    });

    test("should construct and normalize negative denominator string", () => {
      expect(new Fraction("10/-15").toString()).toBe("-2/3");
    });

    test("should construct from another Fraction instance", () => {
      const base = new Fraction("3/9");
      const copy = new Fraction(base);

      expect(copy.toString()).toBe("1/3");
      expect(copy).not.toBe(base);
    });
  });

  describe("arithmetic scenarios", () => {
    test("should add two positive fractions", () => {
      const left = new Fraction("1/2");
      const before = left.toString();
      const result = left.add("1/3");

      expect(result.toString()).toBe("5/6");
      expect(left.toString()).toBe(before);
    });

    test("should add fraction with integer number", () => {
      const left = new Fraction("3/4");
      const before = left.toString();
      const result = left.add(2);

      expect(result.toString()).toBe("11/4");
      expect(left.toString()).toBe(before);
    });

    test("should add with negative result", () => {
      const left = new Fraction("1/4");
      const before = left.toString();
      const result = left.add("-3/4");

      expect(result.toString()).toBe("-1/2");
      expect(left.toString()).toBe(before);
    });

    test("should subtract smaller from larger fraction", () => {
      const left = new Fraction("7/8");
      const before = left.toString();
      const result = left.sub("1/8");

      expect(result.toString()).toBe("3/4");
      expect(left.toString()).toBe(before);
    });

    test("should subtract to zero", () => {
      const left = new Fraction("5/6");
      const before = left.toString();
      const result = left.sub("5/6");

      expect(result.toString()).toBe("0");
      expect(left.toString()).toBe(before);
    });

    test("should subtract integer from fraction", () => {
      const left = new Fraction("3/2");
      const before = left.toString();
      const result = left.sub(1);

      expect(result.toString()).toBe("1/2");
      expect(left.toString()).toBe(before);
    });

    test("should multiply two fractions", () => {
      const left = new Fraction("2/3");
      const before = left.toString();
      const result = left.mul("9/10");

      expect(result.toString()).toBe("3/5");
      expect(left.toString()).toBe(before);
    });

    test("should multiply by zero", () => {
      const left = new Fraction("7/11");
      const before = left.toString();
      const result = left.mul(0);

      expect(result.toString()).toBe("0");
      expect(left.toString()).toBe(before);
    });

    test("should multiply two negative fractions", () => {
      const left = new Fraction("-2/5");
      const before = left.toString();
      const result = left.mul("-15/4");

      expect(result.toString()).toBe("3/2");
      expect(left.toString()).toBe(before);
    });

    test("should divide two positive fractions", () => {
      const left = new Fraction("3/4");
      const before = left.toString();
      const result = left.div("2/5");

      expect(result.toString()).toBe("15/8");
      expect(left.toString()).toBe(before);
    });

    test("should divide negative by positive fraction", () => {
      const left = new Fraction("-7/9");
      const before = left.toString();
      const result = left.div("14/27");

      expect(result.toString()).toBe("-3/2");
      expect(left.toString()).toBe(before);
    });

    test("should divide by integer number", () => {
      const left = new Fraction("5/6");
      const before = left.toString();
      const result = left.div(5);

      expect(result.toString()).toBe("1/6");
      expect(left.toString()).toBe(before);
    });
  });

  describe("comparison scenarios", () => {
    test("should return true for equivalent simplified fractions", () => {
      expect(new Fraction("1/2").equals("2/4")).toBe(true);
    });

    test("should return true for equivalent signed fractions", () => {
      expect(new Fraction("-3/9").equals("1/-3")).toBe(true);
    });

    test("should return false for different values", () => {
      expect(new Fraction("3/7").equals("4/7")).toBe(false);
    });

    test("should return -1 when left is smaller", () => {
      expect(new Fraction("1/5").compare("1/4")).toBe(-1);
    });

    test("should return 0 when values are equal", () => {
      expect(new Fraction("3/9").compare("1/3")).toBe(0);
    });

    test("should return 1 when left is larger", () => {
      expect(new Fraction("11/10").compare("1")).toBe(1);
    });
  });

  describe("formatting scenarios", () => {
    test("should return whole number string when denominator is 1", () => {
      expect(new Fraction("12/3").toString()).toBe("4");
    });

    test("should return simplified fraction string", () => {
      expect(new Fraction("14/49").toString()).toBe("2/7");
    });

    test("should return decimal value for simple fraction", () => {
      expect(new Fraction("1/4").toDecimal()).toBe(0.25);
    });

    test("should return decimal value for negative fraction", () => {
      expect(new Fraction("-3/2").toDecimal()).toBe(-1.5);
    });
  });

  describe("error scenarios", () => {
    test("should throw for zero denominator in numeric constructor", () => {
      expect(() => new Fraction(5, 0)).toThrow("Denominator cannot be zero");
    });

    test("should throw for zero denominator in string constructor", () => {
      expect(() => new Fraction("3/0")).toThrow("Denominator cannot be zero");
    });

    test("should throw for malformed string abc", () => {
      expect(() => new Fraction("abc")).toThrow(
        "Invalid fraction string: expected 'a/b'"
      );
    });

    test("should throw for malformed string 1/", () => {
      expect(() => new Fraction("1/")).toThrow(
        "Invalid fraction string: expected 'a/b'"
      );
    });

    test("should throw for malformed string /2", () => {
      expect(() => new Fraction("/2")).toThrow(
        "Invalid fraction string: expected 'a/b'"
      );
    });

    test("should throw for non-numeric input object", () => {
      expect(() => new Fraction({ n: 1, d: 2 })).toThrow("Invalid numeric input");
    });

    test("should throw when dividing by zero fraction", () => {
      expect(() => new Fraction("5/7").div("0/4")).toThrow(
        "Denominator cannot be zero"
      );
    });

    test("should throw when dividing by numeric zero", () => {
      expect(() => new Fraction("5/7").div(0)).toThrow("Denominator cannot be zero");
    });

    test("should throw for non-integer numerator when denominator is provided", () => {
      expect(() => new Fraction(1.2, 3)).toThrow("Invalid numeric input");
    });

    test("should throw for non-integer number input", () => {
      expect(() => new Fraction(2.5)).toThrow("Invalid numeric input");
    });
  });

  describe("branch coverage helpers", () => {
    test("should return 1 for gcd(0, 0)", () => {
      expect(gcd(0, 0)).toBe(1);
    });

    test("should return a non-zero gcd for regular numbers", () => {
      expect(gcd(8, 12)).toBe(4);
    });

    test("should return same instance when Fraction.from receives Fraction", () => {
      const value = new Fraction("4/6");
      const fromValue = Fraction.from(value);
      expect(fromValue).toBe(value);
    });

    test("should create new instance when Fraction.from receives non-Fraction", () => {
      const fromValue = Fraction.from("4/6");
      expect(fromValue).toBeInstanceOf(Fraction);
      expect(fromValue.toString()).toBe("2/3");
    });
  });

});
