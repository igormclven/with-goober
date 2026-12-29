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

const Panel = styled("div")`
  width: min(100%, 34rem);
  padding: 2rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow);
`;

export default function Loading() {
  return (
    <Screen>
      <Panel aria-live="polite" aria-busy="true">
        <h1>Preparing the lab…</h1>
        <p>Rendering styles and theme tokens.</p>
      </Panel>
    </Screen>
  );
}
