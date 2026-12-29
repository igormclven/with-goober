"use client";

import { useState } from "react";
import { css, keyframes, styled } from "@/lib/goober";
import { useTheme } from "@/lib/theme-context";
import {
  Badge,
  Button,
  Description,
  Panel,
  PanelHeading,
  Switch,
  SwitchKnob,
  TextInput,
} from "@/components/primitives";

const pulse = keyframes`
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.35); opacity: 0.55; }
`;

const Grid = styled("div")`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: calc(var(--space-unit) * 1.1);
  padding: calc(var(--space-unit) * 1.4);

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

const Demo = styled("div")`
  display: grid;
  align-content: start;
  gap: 1rem;
  min-width: 0;
  padding: calc(var(--space-unit) * 1.15);
  border: 1px solid var(--border);
  border-radius: calc(var(--radius) * 0.8);
  background: var(--page);
`;

const DemoWide = styled(Demo)`
  grid-column: 1 / -1;
`;

const DemoLabel = styled("h3")`
  margin: 0;
  color: var(--muted);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

const ButtonRow = styled("div")`
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
`;

const Counter = styled("output")`
  display: block;
  color: var(--muted);
  font-size: 0.82rem;
`;

const Field = styled("div")`
  display: grid;
  gap: 0.45rem;
`;

const Label = styled("label")`
  color: var(--text);
  font-size: 0.8rem;
  font-weight: 750;
`;

const ControlText = styled("span")`
  color: var(--text);
  font-size: 0.8rem;
  font-weight: 750;
`;

const SwitchLine = styled("div")`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;

const Card = styled("article")`
  display: grid;
  gap: 0.75rem;
  padding: calc(var(--space-unit) * 1.25);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  color: var(--text);
`;

const FeaturedCard = styled(Card)`
  border-color: var(--accent);
  box-shadow: inset 4px 0 0 var(--accent);
`;

const CardTitle = styled("h3")`
  margin: 0;
  font-size: 1.05rem;
  letter-spacing: -0.02em;
`;

const LiveDot = styled("span")`
  display: inline-block;
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background: var(--accent);
  animation: ${pulse} 1.8s ease-in-out infinite;

  [data-motion="off"] & {
    animation: none;
  }
`;

const tokenClass = css`
  font-family: "SFMono-Regular", Consolas, "Liberation Mono", monospace;
  font-size: 0.78rem;
`;

export function ComponentGallery() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("Ada");
  const [enabled, setEnabled] = useState(true);
  const { settings } = useTheme();

  return (
    <Panel aria-labelledby="gallery-heading">
      <PanelHeading
        eyebrow="Component gallery"
        title="Small parts, real interactions"
        description="Buttons, fields, switches and composed cards share the same token contract."
        aside={
          <Badge>
            <LiveDot aria-hidden="true" />
            Live
          </Badge>
        }
        titleId="gallery-heading"
      />
      <Grid>
        <DemoWide>
          <DemoLabel>Buttons</DemoLabel>
          <ButtonRow>
            <Button type="button" onClick={() => setCount((value) => value + 1)}>
              Primary action
            </Button>
            <Button type="button" $variant="secondary">
              Secondary
            </Button>
            <Button type="button" $variant="ghost">
              Ghost
            </Button>
            <Button type="button" disabled>
              Disabled
            </Button>
          </ButtonRow>
          <Counter aria-live="polite">
            Primary action clicked {count} {count === 1 ? "time" : "times"}.
          </Counter>
        </DemoWide>

        <Demo>
          <DemoLabel>Form controls</DemoLabel>
          <Field>
            <Label htmlFor="demo-name">Your name</Label>
            <TextInput
              id="demo-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="off"
            />
          </Field>
          <SwitchLine>
            <div>
              <ControlText id="notifications-label">Notifications</ControlText>
              <Description>{enabled ? "Enabled" : "Paused"} for this demo.</Description>
            </div>
            <Switch
              type="button"
              role="switch"
              aria-checked={enabled}
              aria-labelledby="notifications-label"
              $checked={enabled}
              onClick={() => setEnabled((value) => !value)}
            >
              <SwitchKnob $checked={enabled} />
            </Switch>
          </SwitchLine>
        </Demo>

        <Demo>
          <DemoLabel>Composition</DemoLabel>
          <FeaturedCard as="aside">
            <Badge>{settings.theme} theme</Badge>
            <CardTitle>Styles that survive the server</CardTitle>
            <Description>
              This card extends a base component and changes its element with{" "}
              <code className={tokenClass}>as</code>.
            </Description>
          </FeaturedCard>
        </Demo>
      </Grid>
    </Panel>
  );
}
