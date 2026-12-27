import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { SHAPE_LIST, GESTURE_CONSTANTS } = require("../.tmp-test/constants.js");
const { generatePositions } = require("../.tmp-test/shapeGenerators.js");
const {
  calculateDistance,
  normalizePinchDistance,
  getNextShape,
} = require("../.tmp-test/gestureUtils.js");

describe("generatePositions", () => {
  const count = 128;

  for (const shape of SHAPE_LIST) {
    it(`generates finite non-degenerate positions for "${shape}"`, () => {
      const positions = generatePositions(shape, count);

      assert.ok(positions instanceof Float32Array);
      assert.equal(positions.length, count * 3);

      let minX = Infinity;
      let maxX = -Infinity;
      for (let i = 0; i < positions.length; i += 1) {
        assert.ok(
          Number.isFinite(positions[i]),
          `non-finite value at index ${i} for shape "${shape}"`,
        );
        if (i % 3 === 0) {
          if (positions[i] < minX) minX = positions[i];
          if (positions[i] > maxX) maxX = positions[i];
        }
      }

      assert.ok(maxX - minX > 0, `expected non-zero X spread for "${shape}"`);
    });
  }
});

describe("calculateDistance", () => {
  it("computes 2D Euclidean distance", () => {
    const dist = calculateDistance({ x: 0, y: 0, z: 0 }, { x: 3, y: 4, z: 9 });
    assert.equal(dist, 5);
  });
});

describe("normalizePinchDistance", () => {
  it("clamps values below minimum to 0", () => {
    assert.equal(normalizePinchDistance(0), 0);
    assert.equal(
      normalizePinchDistance(GESTURE_CONSTANTS.PINCH_MIN_DISTANCE - 0.1),
      0,
    );
  });

  it("clamps values above maximum to PINCH_MAX_VALUE", () => {
    assert.equal(normalizePinchDistance(10), GESTURE_CONSTANTS.PINCH_MAX_VALUE);
  });

  it("scales linearly within range", () => {
    const raw = GESTURE_CONSTANTS.PINCH_MIN_DISTANCE + 0.1;
    const expected = 0.1 * GESTURE_CONSTANTS.PINCH_SCALE_FACTOR;
    assert.ok(Math.abs(normalizePinchDistance(raw) - expected) < 1e-9);
  });
});

describe("getNextShape", () => {
  it("cycles forward with wrap-around", () => {
    assert.equal(getNextShape(SHAPE_LIST[0], "next"), SHAPE_LIST[1]);
    assert.equal(
      getNextShape(SHAPE_LIST[SHAPE_LIST.length - 1], "next"),
      SHAPE_LIST[0],
    );
  });

  it("cycles backward with wrap-around", () => {
    assert.equal(
      getNextShape(SHAPE_LIST[0], "prev"),
      SHAPE_LIST[SHAPE_LIST.length - 1],
    );
    assert.equal(getNextShape(SHAPE_LIST[2], "prev"), SHAPE_LIST[1]);
  });
});
