import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { ResultScreen } from "../components/ResultScreen";
import { mockDestinations } from "../test/fixtures";

describe("ResultScreen", () => {
  it("shows staying home message when liked list is empty", () => {
    render(<ResultScreen liked={[]} onRestart={vi.fn()} />);
    expect(screen.getByText("¡Te quedas en casa!")).toBeInTheDocument();
    expect(screen.getByText(/Netflix y mantita/)).toBeInTheDocument();
  });

  it("shows a destination from the liked list when not empty", () => {
    render(<ResultScreen liked={mockDestinations} onRestart={vi.fn()} />);
    expect(screen.getByText(/¡Te vas a/)).toBeInTheDocument();
  });

  it("calls onRestart when the play again button is clicked", async () => {
    const onRestart = vi.fn();
    render(<ResultScreen liked={[]} onRestart={onRestart} />);

    await userEvent.click(screen.getByText(/Jugar de nuevo/));

    expect(onRestart).toHaveBeenCalledOnce();
  });
});
