import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Home from "./Home";

describe("Home Component", () => {
  it("should render the counter button with initial count 0", () => {
    render(<Home />);
    const button = screen.getByRole("button", { name: /Count is 0/i });
    expect(button).toBeInTheDocument();
  });

  it("should increment counter when button is clicked", async () => {
    const user = userEvent.setup();
    render(<Home />);

    const button = screen.getByRole("button");
    expect(button).toHaveTextContent("Count is 0");

    await user.click(button);
    expect(button).toHaveTextContent("Count is 1");
  });

  it("should increment counter multiple times", async () => {
    const user = userEvent.setup();
    render(<Home />);

    const button = screen.getByRole("button");

    await user.click(button);
    await user.click(button);
    await user.click(button);

    expect(button).toHaveTextContent("Count is 3");
  });

  it("should render the section with center id", () => {
    render(<Home />);
    const section = document.querySelector("#center");
    expect(section).toBeInTheDocument();
  });

  it("should have counter class on button", () => {
    render(<Home />);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("counter");
  });
});
