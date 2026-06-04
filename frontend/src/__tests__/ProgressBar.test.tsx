import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { ProgressBar } from "../components/ProgressBar";

describe("ProgressBar", () => {
  it("displays the correct counter text", () => {
    render(<ProgressBar current={2} total={10} />);
    expect(screen.getByText("3 de 10")).toBeInTheDocument();
  });

  it("sets the progress fill width based on percentage", () => {
    const { container } = render(<ProgressBar current={5} total={10} />);
    const fill = container.querySelector(".progress-fill") as HTMLElement;
    expect(fill.style.width).toBe("50%");
  });

  it("handles zero total without crashing", () => {
    const { container } = render(<ProgressBar current={0} total={0} />);
    const fill = container.querySelector(".progress-fill") as HTMLElement;
    expect(fill.style.width).toBe("0%");
  });
});
