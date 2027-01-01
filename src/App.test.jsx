import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import App from "./App.js";
import { cardConfig } from "./card.config.js";

describe("App digital card", () => {
  it("shows the name, job title, and bio from the config", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1, name: cardConfig.name })).toBeInTheDocument();
    expect(screen.getByText(cardConfig.jobTitle)).toBeInTheDocument();
    expect(screen.getByText(cardConfig.bio)).toBeInTheDocument();
  });

  it("renders the phone, email, and inventory links from the config", () => {
    render(<App />);
    const links = screen.getAllByRole("link");

    const phoneLinks = links.filter(link => link.getAttribute("href") === cardConfig.phone.href);
    const emailLinks = links.filter(link => link.getAttribute("href") === cardConfig.email.href);
    const inventoryLinks = links.filter(link => link.getAttribute("href") === cardConfig.inventory.href);

    expect(cardConfig.phone.href.startsWith("tel:")).toBe(true);
    expect(cardConfig.email.href.startsWith("mailto:")).toBe(true);
    expect(phoneLinks.length).toBeGreaterThan(0);
    expect(emailLinks.length).toBeGreaterThan(0);
    expect(inventoryLinks.length).toBeGreaterThan(0);
  });

  it("shows the same contact details as text in the Contact section", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: "Contact" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: cardConfig.phone.display })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: cardConfig.email.display })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: cardConfig.inventory.href })).toBeInTheDocument();
  });
});
