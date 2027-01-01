/**
 * App Component - Digital Business Card
 *
 * Shows a person's name, job title, short bio, and links to call,
 * email, and open the inventory page.
 *
 * Personal details come from src/card.config.js.
 * Styling comes from App.css.
 *
 * Accessibility:
 *   - Uses real link elements for phone, email, and inventory.
 *   - Tap targets are at least 44px tall.
 *   - Text has good contrast on a light background.
 */

import React from "react";
import "./App.css";
import { cardConfig } from "./card.config.js";

function App() {
  const { name, jobTitle, bio, phone, email, inventory } = cardConfig;

  return (
    <div className="app-container">
      <main className="card" aria-labelledby="card-name">
        <header className="header">
          <h1 id="card-name">{name}</h1>
          <p className="job-title">{jobTitle}</p>
        </header>

        <p className="bio">{bio}</p>

        <nav className="actions" aria-label="Quick actions">
          <a className="action action-primary" href={phone.href}>
            Call
          </a>
          <a className="action action-primary" href={email.href}>
            Email
          </a>
          <a className="action action-secondary" href={inventory.href}>
            {inventory.label}
          </a>
        </nav>

        <section className="contact" aria-labelledby="contact-heading">
          <h2 id="contact-heading">Contact</h2>
          <dl>
            <div className="contact-row">
              <dt>Phone</dt>
              <dd>
                <a href={phone.href}>{phone.display}</a>
              </dd>
            </div>
            <div className="contact-row">
              <dt>Email</dt>
              <dd>
                <a href={email.href}>{email.display}</a>
              </dd>
            </div>
            <div className="contact-row">
              <dt>Inventory</dt>
              <dd>
                <a href={inventory.href}>{inventory.href}</a>
              </dd>
            </div>
          </dl>
        </section>
      </main>
    </div>
  );
}

export default App;
