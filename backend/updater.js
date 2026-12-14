const RELEASES = [
  {
    version: "1.0.0",
    channel: "stable",
    notes: "Initial backend and frontend setup",
  },
  {
    version: "1.1.0",
    channel: "stable",
    notes: "Added update changelog endpoint and refreshed UI cards",
  },
];

/**
 * Return the latest simulated release metadata.
 */
function getLatestRelease() {
  return RELEASES[RELEASES.length - 1];
}

/**
 * Return all simulated releases in reverse chronological order.
 */
function listReleases() {
  return [...RELEASES].reverse();
}

module.exports = { getLatestRelease, listReleases };
