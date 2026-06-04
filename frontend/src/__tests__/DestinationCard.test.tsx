import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { DestinationCard } from "../components/DestinationCard";
import { mockDestination } from "../test/fixtures";

describe("DestinationCard", () => {
  it("renders the destination emoji", () => {
    render(<DestinationCard destination={mockDestination} />);
    expect(screen.getByText("🏝️")).toBeInTheDocument();
  });

  it("renders the destination name", () => {
    render(<DestinationCard destination={mockDestination} />);
    expect(screen.getByText("Isla WiFi Gratis")).toBeInTheDocument();
  });

  it("renders the tagline", () => {
    render(<DestinationCard destination={mockDestination} />);
    expect(
      screen.getByText(/Donde siempre tienes 5 barras/),
    ).toBeInTheDocument();
  });

  it("renders climate and vibe badges", () => {
    render(<DestinationCard destination={mockDestination} />);
    expect(screen.getByText("tropical")).toBeInTheDocument();
    expect(screen.getByText("relax")).toBeInTheDocument();
  });

  it("renders the fun fact", () => {
    render(<DestinationCard destination={mockDestination} />);
    expect(screen.getByText(/El router funciona con cocos/)).toBeInTheDocument();
  });
});
