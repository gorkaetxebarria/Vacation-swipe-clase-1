import type { Destination } from "../types/destination";

const BASE_URL = "/api/destinations";

export async function fetchDestinations(): Promise<Destination[]> {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Failed to fetch destinations");
  return res.json();
}
