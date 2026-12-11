import React from "react";
import "./team.css";

const people = [
  {
    "name": "Anjali Raghavan",
    "role": "Financial Workflow Research",
    "bio": "Anjali studies how owners and accountants use a short weekly memo to agree on the facts and the next decision.",
    "image": "/team-portraits/anjali-raghavan.jpg"
  },
  {
    "name": "Mateo Arriaga",
    "role": "Product Engineering",
    "bio": "Mateo builds the working papers that connect the memo to its inputs and show which assumptions changed.",
    "image": "/team-portraits/mateo-arriaga.jpg"
  },
  {
    "name": "Judith Keating",
    "role": "Accounting Practice",
    "bio": "Judith defines which figures need review and how an accountant can leave a clear note for the owner.",
    "image": "/team-portraits/judith-keating.jpg"
  }
];

export function Team({ standalone = false, showPageLink = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="portfolio-team team-runwaymemo" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">New York, United States</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the RunwayMemo team</Heading>
          <p>We work on the weekly handoff between business owners and accountants, from changes in cash to the next decision.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {showPageLink && <p className="portfolio-team-page-link"><a href="/team">View the Team page</a></p>}
        <p className="portfolio-team-note">Fictional team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
