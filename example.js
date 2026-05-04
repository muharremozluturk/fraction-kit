const Fraction = require("./index");

function show(label, value) {
  console.log(`${label}: ${value}`);
}

console.log("=== Fraction Kit Examples ===");

// Construction
const fromNumbers = new Fraction(2, 4);
const fromString = new Fraction("10/-15");
const fromInteger = new Fraction(7);

show("from numbers (2/4)", fromNumbers.toString());
show("from string (10/-15)", fromString.toString());
show("from integer (7)", fromInteger.toString());

// Arithmetic
const a = new Fraction("1/2");
const b = new Fraction("3/4");

show("a", a.toString());
show("b", b.toString());
show("a + b", a.add(b).toString());
show("a - b", a.sub(b).toString());
show("a * b", a.mul(b).toString());
show("a / b", a.div(b).toString());

// Mixed input types
show("1/3 + 2", new Fraction("1/3").add(2).toString());
show("5/6 - '1/3'", new Fraction("5/6").sub("1/3").toString());

// Comparison and equality
show("1/2 equals 2/4", new Fraction("1/2").equals("2/4"));
show("1/5 compare 1/4", new Fraction("1/5").compare("1/4"));

// Formatting helpers
const formatted = new Fraction("14/49");
show("toString()", formatted.toString());
show("toDecimal()", formatted.toDecimal());

// Error handling
try {
  new Fraction("1/0");
} catch (error) {
  show("error (1/0)", error.message);
}
