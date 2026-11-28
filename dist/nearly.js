// src/utils.ts
function clamp(min, number, max) {
  return Math.max(min, Math.min(number, max));
}

// src/ratio.ts
var ratioSort = (a, b) => {
  const difference = Math.abs(a.difference) - Math.abs(b.difference);
  const denominator = a.denominator - b.denominator;
  if (difference === 0)
    return denominator;
  return difference;
};
var baseDenominators = [...Array(9).keys()].map((x) => x + 2);
var decades = [
  ...baseDenominators,
  ...baseDenominators.map((x) => x * 10)
];
function ratioed(ratio, options = {}) {
  const possibleRatios = [];
  const maxDenominator = options.maxDenominator || Infinity;
  const denominators = (options.denominators || decades).filter((x) => x <= maxDenominator);
  for (const denominator of denominators) {
    const numerator = clamp(1, Math.round(ratio * denominator), denominator - 1);
    const difference = ratio - numerator / denominator;
    possibleRatios.push({
      numerator,
      denominator,
      difference
    });
  }
  return possibleRatios.sort(ratioSort).shift();
}

// src/lib.ts
var EXACT = "exacly";
var LESS_THAN = "less than";
var MORE_THAN = "more than";
var ABOUT = "about";
var readableDirection = (difference) => {
  if (difference === 0)
    return EXACT;
  if (difference < -0.01)
    return LESS_THAN;
  if (difference > 0.01)
    return MORE_THAN;
  return ABOUT;
};
export {
  ratioed,
  readableDirection
};
//# sourceMappingURL=nearly.js.map
