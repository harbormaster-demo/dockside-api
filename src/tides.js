"use strict";

const axios = require("axios");

/** Fetch today's tide windows from the port authority feed. */
async function fetchTideWindows(baseUrl, station) {
  const res = await axios.get(`${baseUrl}/tides/${encodeURIComponent(station)}`, {
    timeout: 5000,
  });
  return res.data.windows || [];
}

module.exports = { fetchTideWindows };
