import { describe, it, expect, vi, beforeEach } from "vitest";
import { fetchDestinations } from "../api/destinations";
import { mockDestinations } from "../test/fixtures";

describe("fetchDestinations", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("returns destinations on success", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockDestinations),
    } as Response);

    const result = await fetchDestinations();

    expect(result).toEqual(mockDestinations);
    expect(fetch).toHaveBeenCalledWith("/api/destinations");
  });

  it("throws error on HTTP failure", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce({
      ok: false,
      status: 500,
    } as Response);

    await expect(fetchDestinations()).rejects.toThrow(
      "Failed to fetch destinations"
    );
  });
});
