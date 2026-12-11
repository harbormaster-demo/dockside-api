"use strict";

const _ = require("lodash");

const VESSEL_DEFAULTS = {
  flag: "unknown",
  draftMeters: 0,
  hazardous: false,
};

/** Fill in missing vessel fields with safe defaults. */
function normalizeVessel(vessel) {
  if (!vessel || !vessel.name) {
    throw new Error("vessel requires a name");
  }
  return _.merge({}, VESSEL_DEFAULTS, vessel);
}

/** Deep-water berths first, then by soonest ETA. */
function sortArrivals(arrivals) {
  return _.sortBy(arrivals, [(a) => -a.berth.depthMeters, "etaEpoch"]);
}

const NOTICE_TEMPLATE = _.template(
  "Arrival notice: <%- vessel.name %> (<%- vessel.flag %>) " +
    "assigned berth <%- berth.id %> at <%- eta %>."
);

/** Render the arrival notice posted to the harbor board. */
function renderArrivalNotice(arrival) {
  return NOTICE_TEMPLATE({
    vessel: arrival.vessel,
    berth: arrival.berth,
    eta: new Date(arrival.etaEpoch * 1000).toISOString(),
  });
}

module.exports = { normalizeVessel, sortArrivals, renderArrivalNotice };
