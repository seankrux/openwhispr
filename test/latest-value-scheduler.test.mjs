import assert from "node:assert/strict";
import { test } from "node:test";
import { createLatestValueScheduler } from "../src/utils/latestValueScheduler.ts";

test("non-finite intervals do not schedule a timer", () => {
  for (const interval of [NaN, Infinity, -Infinity]) {
    const committed = [];
    const clock = {
      now: () => 0,
      setTimer: () => { throw new Error("Invalid interval unexpectedly scheduled a timer"); },
      clearTimer: () => {},
    };
    const scheduler = createLatestValueScheduler((value) => committed.push(value), interval, clock);
    scheduler.push("first");
    scheduler.push("next");
    assert.deepEqual(committed, ["first", "next"]);
  }
});

test("a finite interval still commits the newest queued value", () => {
  const committed = [];
  let milliseconds = 0;
  let callback;
  const clock = {
    now: () => milliseconds,
    setTimer: (run, delay) => {
      assert.equal(delay, 20);
      callback = run;
      return 1;
    },
    clearTimer: () => {},
  };
  const scheduler = createLatestValueScheduler((value) => committed.push(value), 20, clock);
  scheduler.push("first");
  scheduler.push("intermediate");
  scheduler.push("latest");
  assert.deepEqual(committed, ["first"]);
  milliseconds = 20;
  callback();
  assert.deepEqual(committed, ["first", "latest"]);
});
