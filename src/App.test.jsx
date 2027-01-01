import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import App from "./App.js";

describe("App", () => {
  it("shows the demo heading and sidebar links", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: "iHubGo Clone" })).toBeInTheDocument();
    expect(screen.getByText("Trending")).toBeInTheDocument();
  });

  it("renders the post cards", () => {
    render(<App />);
    expect(screen.getAllByRole("button", { name: "Read More" })).toHaveLength(4);
  });
});
