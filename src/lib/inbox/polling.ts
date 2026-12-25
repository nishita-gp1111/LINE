// Keep both inbox refresh and notification polling within the same usage budget.
// These are client timers, not a guarantee of delivery latency (sleep/network add delay).
const POLL_MINUTES = 5;
export const INBOX_POLL_INTERVAL_MS = POLL_MINUTES * 60_000;
// Don't force a full server render on every unchanged revision check.
export const INBOX_RECONCILE_INTERVAL_MS = 3 * INBOX_POLL_INTERVAL_MS;
export const INBOX_POLL_FREQUENCY = `約${POLL_MINUTES}分ごと`;
export const INBOX_SYNC_LABEL = `自動更新中（${INBOX_POLL_FREQUENCY}）`;
