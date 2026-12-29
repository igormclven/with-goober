"use client";

import { styled } from "@/lib/goober";

const Screen = styled("main")`
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 2rem;
  background: var(--page);
  color: var(--text);
`;

const Panel = styled("section")`
  width: min(100%, 36rem);
  padding: clamp(1.5rem, 5vw, 2.5rem);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow);
`;

const Retry = styled("button")`
  margin-top: 1rem;
  padding: 0.75rem 1rem;
  border: 0;
  border-radius: var(--radius);
  background: var(--accent);
  color: var(--on-accent);
  cursor: pointer;
`;

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <Screen>
      <Panel aria-labelledby="error-title">
        <p>Something went wrong while rendering the lab.</p>
        <h1 id="error-title">The styles hit a snag.</h1>
        <p>Try rendering the page again. Your saved theme has not been removed.</p>
        <Retry type="button" onClick={reset}>
          Try again
        </Retry>
      </Panel>
    </Screen>
  );
}
