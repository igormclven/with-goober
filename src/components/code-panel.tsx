"use client";

import { useState } from "react";
import { getThemeSnippet } from "@/lib/theme";
import { useTheme } from "@/lib/theme-context";
import { Badge, Button, Panel, PanelBody, PanelHeading } from "@/components/primitives";
import { styled } from "@/lib/goober";

const Toolbar = styled("div")`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 0.8rem;
`;

const FileName = styled("span")`
  color: var(--muted);
  font-family: "SFMono-Regular", Consolas, "Liberation Mono", monospace;
  font-size: 0.78rem;
`;

const Code = styled("pre")`
  max-width: 100%;
  margin: 0;
  padding: calc(var(--space-unit) * 1.25);
  overflow-x: auto;
  border-radius: calc(var(--radius) * 0.8);
  background: var(--code-bg);
  color: var(--code-text);
  font-family: "SFMono-Regular", Consolas, "Liberation Mono", monospace;
  font-size: 0.78rem;
  line-height: 1.65;
  tab-size: 2;
`;

const Status = styled("output")`
  display: block;
  min-height: 1.2rem;
  margin-top: 0.65rem;
  color: var(--muted);
  font-size: 0.75rem;
`;

const Tokens = styled("div")`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: 1rem;
`;

export function CodePanel() {
  const { settings } = useTheme();
  const [copyStatus, setCopyStatus] = useState("Ready to copy the active example.");
  const snippet = getThemeSnippet(settings);

  async function copySnippet() {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopyStatus("Copied to clipboard.");
    } catch {
      setCopyStatus("Clipboard access was blocked. Select the code to copy it manually.");
    }
  }

  return (
    <Panel aria-labelledby="code-heading">
      <PanelHeading
        eyebrow="Under the hood"
        title="Tokens in, styles out"
        description="The snippet stays readable while the live tokens change underneath it."
        titleId="code-heading"
      />
      <PanelBody>
        <Toolbar>
          <FileName>card.tsx</FileName>
          <Button type="button" $variant="secondary" onClick={copySnippet}>
            Copy code
          </Button>
        </Toolbar>
        <Code tabIndex={0} aria-label="Goober component example">
          {snippet}
        </Code>
        <Status aria-live="polite">{copyStatus}</Status>
        <Tokens aria-label="Active theme tokens">
          <Badge>{settings.theme}</Badge>
          <Badge>{settings.accent}</Badge>
          <Badge>{settings.density}</Badge>
          <Badge>{settings.radius}</Badge>
          <Badge>motion:{settings.motion ? "on" : "off"}</Badge>
        </Tokens>
      </PanelBody>
    </Panel>
  );
}
