const test = require("node:test");
const assert = require("node:assert/strict");

test("ignores non-finite samples and keeps the same analyser buffer", async () => {
  const { analyserRms } = await import("../../src/utils/audioLevel.ts");
  const holder = { current: new Float32Array(4) };
  const previous = holder.current;
  const analyser = {
    fftSize: 4,
    getFloatTimeDomainData(destination) {
      destination.set([0.25, Number.NaN, 0.5, Number.POSITIVE_INFINITY]);
    },
  };

  assert.equal(analyserRms(analyser, holder), Math.sqrt((0.25 ** 2 + 0.5 ** 2) / 2));
  assert.equal(holder.current, previous);
});

test("reports silence when a window has no usable samples", async () => {
  const { analyserRms } = await import("../../src/utils/audioLevel.ts");
  const analyser = {
    fftSize: 2,
    getFloatTimeDomainData(destination) {
      destination.set([Number.NaN, Number.NEGATIVE_INFINITY]);
    },
  };

  assert.equal(analyserRms(analyser, { current: null }), 0);
});
