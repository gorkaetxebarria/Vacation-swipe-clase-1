import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import { SwipeGame } from "../components/SwipeGame";
import { mockDestinations } from "../test/fixtures";

describe("SwipeGame", () => {
  it("renders the first destination card", () => {
    render(<SwipeGame destinations={mockDestinations} />);
    expect(screen.getByText("Isla WiFi Gratis")).toBeInTheDocument();
  });

  it("shows progress bar with correct count", () => {
    render(<SwipeGame destinations={mockDestinations} />);
    expect(screen.getByText("1 de 3")).toBeInTheDocument();
  });

  it("advances to next card when ¡Vamos! button is clicked", async () => {
    render(<SwipeGame destinations={mockDestinations} />);

    await userEvent.click(screen.getByText("✈️"));

    expect(screen.getByText("Monte Fin de Semana Largo")).toBeInTheDocument();
    expect(screen.getByText("2 de 3")).toBeInTheDocument();
  });

  it("advances to next card when Paso button is clicked", async () => {
    render(<SwipeGame destinations={mockDestinations} />);

    await userEvent.click(screen.getByText("🚫"));

    expect(screen.getByText("Monte Fin de Semana Largo")).toBeInTheDocument();
  });

  it("shows ResultScreen when all destinations are viewed", async () => {
    render(<SwipeGame destinations={mockDestinations} />);

    await userEvent.click(screen.getByText("🚫"));
    await userEvent.click(screen.getByText("🚫"));
    await userEvent.click(screen.getByText("🚫"));

    expect(screen.getByText("¡Te quedas en casa!")).toBeInTheDocument();
  });

  it("shows liked destination in results when swiped right", async () => {
    render(<SwipeGame destinations={mockDestinations} />);

    await userEvent.click(screen.getByText("✈️"));
    await userEvent.click(screen.getByText("🚫"));
    await userEvent.click(screen.getByText("🚫"));

    expect(screen.getByText(/¡Te vas a Isla WiFi Gratis/)).toBeInTheDocument();
  });

  it("resets game state when Jugar de nuevo is clicked", async () => {
    render(<SwipeGame destinations={mockDestinations} />);

    await userEvent.click(screen.getByText("🚫"));
    await userEvent.click(screen.getByText("🚫"));
    await userEvent.click(screen.getByText("🚫"));

    await userEvent.click(screen.getByText(/Jugar de nuevo/));

    expect(screen.getByText("Isla WiFi Gratis")).toBeInTheDocument();
    expect(screen.getByText("1 de 3")).toBeInTheDocument();
  });
});
