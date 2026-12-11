"use strict";

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { normalizeVessel, sortArrivals, renderArrivalNotice } = require("../src/manifest");

test("normalizeVessel applies defaults without clobbering values", () => {
  const v = normalizeVessel({ name: "MV Petrel", draftMeters: 9.5 });
  assert.equal(v.flag, "unknown");
  assert.equal(v.draftMeters, 9.5);
  assert.equal(v.hazardous, false);
});

test("normalizeVessel rejects unnamed vessels", () => {
  assert.throws(() => normalizeVessel({}), /requires a name/);
});

test("sortArrivals puts deep berths first, then soonest ETA", () => {
  const arrivals = [
    { vessel: { name: "A" }, berth: { id: "B2", depthMeters: 8 }, etaEpoch: 100 },
    { vessel: { name: "B" }, berth: { id: "B1", depthMeters: 12 }, etaEpoch: 300 },
    { vessel: { name: "C" }, berth: { id: "B3", depthMeters: 12 }, etaEpoch: 200 },
  ];
  const sorted = sortArrivals(arrivals).map((a) => a.vessel.name);
  assert.deepEqual(sorted, ["C", "B", "A"]);
});

test("renderArrivalNotice formats the harbor board line", () => {
  const notice = renderArrivalNotice({
    vessel: { name: "MV Petrel", flag: "NO" },
    berth: { id: "B1", depthMeters: 12 },
    etaEpoch: 1765400400,
  });
  assert.match(notice, /^Arrival notice: MV Petrel \(NO\) assigned berth B1 at 2025-12-10T/);
});
