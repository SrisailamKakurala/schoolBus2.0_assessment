/**
 * Formats seconds into mm:ss string
 * @param {number} seconds
 * @returns {string}
 */
export function formatSeconds(seconds) {
  if (seconds == null || isNaN(seconds)) return '--:--';
  const mins = Math.floor(seconds / 60)
    .toString()
    .padStart(2, '0');
  const secs = Math.floor(seconds % 60)
    .toString()
    .padStart(2, '0');
  return `${mins}:${secs}`;
}

/**
 * Calculates elapsed time in seconds between two ISO timestamps
 * @param {string} startISO - ISO string of start time
 * @param {string} endISO - ISO string of end time
 * @returns {number} elapsed seconds
 */
export function getElapsedSeconds(startISO, endISO) {
  if (!startISO || !endISO) return 0;
  const start = new Date(startISO).getTime();
  const end = new Date(endISO).getTime();
  return Math.max(0, (end - start) / 1000);
}

/**
 * Formats an ISO timestamp into human-readable time (HH:MM:SS)
 * @param {string} iso
 * @returns {string}
 */
export function formatTimestamp(iso) {
  if (!iso) return '--';
  const date = new Date(iso);
  return date.toLocaleTimeString([], { hour12: false });
}