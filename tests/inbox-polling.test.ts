import { describe, expect, it } from "vitest";
import { INBOX_POLL_INTERVAL_MS, INBOX_RECONCILE_INTERVAL_MS, INBOX_SYNC_LABEL } from "@/lib/inbox/polling";

describe("inbox usage budget", () => {
  it("budgets 24 regular feed checks per visible tab per hour", () => {
    expect(INBOX_POLL_INTERVAL_MS).toBe(300_000);
    expect(INBOX_SYNC_LABEL).toBe("自動更新中（約5分ごと）");
    expect(2 * 3_600_000 / INBOX_POLL_INTERVAL_MS).toBe(24);
  });
  it("limits idle full reconciliations to four per hour", () => {
    expect(INBOX_RECONCILE_INTERVAL_MS).toBe(900_000);
  });
});
