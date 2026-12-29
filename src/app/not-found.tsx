"use client";

import Link from "next/link";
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
  padding: 2rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  text-align: center;
`;

const HomeLink = styled(Link)`
  display: inline-block;
  margin-top: 1rem;
  padding: 0.75rem 1rem;
  border-radius: var(--radius);
  background: var(--accent);
  color: var(--on-accent);
  text-decoration: none;
`;

export default function NotFound() {
  return (
    <Screen>
      <Panel aria-labelledby="not-found-title">
        <p>404</p>
        <h1 id="not-found-title">This component does not exist.</h1>
        <p>The page may have moved, but the theme lab is still right here.</p>
        <HomeLink href="/">Back to the lab</HomeLink>
      </Panel>
    </Screen>
  );
}
