import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Accordion from "@/components/Accordion";

describe("Accordion", () => {
  const items = [
    { question: "Question one?", answer: "Answer one." },
    { question: "Question two?", answer: "Answer two." },
  ];

  it("renders the first panel open by default", () => {
    render(<Accordion items={items} />);
    expect(screen.getByText("Answer one.")).toBeInTheDocument();
  });

  it("toggles a panel open and closed on click, with correct aria-expanded", () => {
    render(<Accordion items={items} />);
    const secondButton = screen.getByText("Question two?").closest("button")!;
    expect(secondButton).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(secondButton);
    expect(secondButton).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Answer two.")).toBeInTheDocument();

    fireEvent.click(secondButton);
    expect(secondButton).toHaveAttribute("aria-expanded", "false");
  });
});
