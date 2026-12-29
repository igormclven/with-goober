"use client";

import { styled } from "@/lib/goober";
import {
  ACCENT_NAMES,
  ACCENT_SWATCHES,
  DENSITIES,
  RADII,
  THEME_NAMES,
  type Density,
  type Radius,
  type ThemeName,
} from "@/lib/theme";
import { useTheme } from "@/lib/theme-context";
import {
  Button,
  Description,
  Panel,
  PanelHeading,
  Switch,
  SwitchKnob,
} from "@/components/primitives";

const Controls = styled("div")`
  display: grid;
  gap: calc(var(--space-unit) * 1.25);
  padding: calc(var(--space-unit) * 1.4);
`;

const ControlGroup = styled("fieldset")`
  display: grid;
  gap: 0.65rem;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
`;

const Legend = styled("legend")`
  margin-bottom: 0.65rem;
  padding: 0;
  color: var(--text);
  font-size: 0.82rem;
  font-weight: 750;
`;

const Choices = styled("div")`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
`;

const Choice = styled("button")<{ $selected: boolean }>`
  min-height: 2.35rem;
  padding: 0.5rem 0.75rem;
  border: 1px solid ${({ $selected }) => ($selected ? "var(--accent)" : "var(--border)")};
  border-radius: calc(var(--radius) * 0.7);
  background: ${({ $selected }) => ($selected ? "var(--accent-soft)" : "transparent")};
  color: var(--text);
  font-size: 0.8rem;
  font-weight: 700;
  cursor: pointer;
  transition:
    border-color var(--motion-duration) ease,
    background-color var(--motion-duration) ease;

  &:hover {
    border-color: var(--accent);
  }

  &:focus-visible {
    outline: 3px solid var(--accent);
    outline-offset: 2px;
  }
`;

const Swatches = styled("div")`
  display: flex;
  gap: 0.6rem;
`;

const Swatch = styled("button")<{ $selected: boolean; $color: string }>`
  position: relative;
  width: 2.25rem;
  height: 2.25rem;
  padding: 0;
  border: 3px solid var(--surface);
  border-radius: 50%;
  background: ${({ $color }) => $color};
  box-shadow: 0 0 0 1px ${({ $selected }) => ($selected ? "var(--text)" : "var(--border)")};
  cursor: pointer;

  &:focus-visible {
    outline: 3px solid var(--accent);
    outline-offset: 3px;
  }
`;

const SwitchRow = styled("div")`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;

const ControlName = styled("span")`
  display: block;
  color: var(--text);
  font-size: 0.82rem;
  font-weight: 750;
`;

const StorageStatus = styled("output")`
  display: block;
  padding-top: 0.9rem;
  border-top: 1px solid var(--border);
  color: var(--muted);
  font-size: 0.75rem;
  line-height: 1.5;
`;

const labels: Record<string, Record<string, string>> = {
  theme: { light: "Light", dark: "Dark", contrast: "Contrast" },
  accent: { tomato: "Tomato", cobalt: "Cobalt", emerald: "Emerald", violet: "Violet" },
  density: { compact: "Compact", comfortable: "Comfortable" },
  radius: { sharp: "Sharp", rounded: "Rounded", pill: "Pill" },
} as const;

function GenericChoices<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly T[];
  onChange: (value: T) => void;
}) {
  return (
    <ControlGroup>
      <Legend>{label}</Legend>
      <Choices>
        {options.map((option) => (
          <Choice
            key={option}
            type="button"
            $selected={value === option}
            aria-pressed={value === option}
            onClick={() => onChange(option)}
          >
            {labels[label.toLowerCase()]?.[option]}
          </Choice>
        ))}
      </Choices>
    </ControlGroup>
  );
}

export function ControlPanel() {
  const { settings, storageStatus, updateSettings, resetSettings } = useTheme();

  const storageMessage = {
    restoring: "Restoring your saved preferences…",
    saved: "Saved in this browser. Reload to see your theme restored.",
    unavailable: "Browser storage is unavailable. Changes will last for this visit.",
  }[storageStatus];

  return (
    <Panel aria-labelledby="controls-title">
      <PanelHeading
        eyebrow="Live controls"
        title="Make it yours"
        description="Every choice updates CSS variables without regenerating the stylesheet."
        aside={<span aria-hidden="true">✦</span>}
        titleId="controls-title"
      />
      <Controls>
        <GenericChoices
          label="Theme"
          value={settings.theme}
          options={THEME_NAMES}
          onChange={(theme: ThemeName) => updateSettings({ theme })}
        />
        <ControlGroup>
          <Legend>Accent</Legend>
          <Swatches>
            {ACCENT_NAMES.map((accent) => (
              <Swatch
                key={accent}
                type="button"
                $selected={settings.accent === accent}
                $color={ACCENT_SWATCHES[accent]}
                aria-label={`${labels.accent[accent]} accent`}
                aria-pressed={settings.accent === accent}
                title={labels.accent[accent]}
                onClick={() => updateSettings({ accent })}
              />
            ))}
          </Swatches>
        </ControlGroup>
        <GenericChoices
          label="Density"
          value={settings.density}
          options={DENSITIES}
          onChange={(density: Density) => updateSettings({ density })}
        />
        <GenericChoices
          label="Radius"
          value={settings.radius}
          options={RADII}
          onChange={(radius: Radius) => updateSettings({ radius })}
        />
        <div>
          <SwitchRow>
            <div>
              <ControlName id="motion-label">Motion</ControlName>
              <Description>Transitions and the live indicator.</Description>
            </div>
            <Switch
              type="button"
              role="switch"
              aria-checked={settings.motion}
              aria-labelledby="motion-label"
              $checked={settings.motion}
              onClick={() => updateSettings({ motion: !settings.motion })}
            >
              <SwitchKnob $checked={settings.motion} />
            </Switch>
          </SwitchRow>
        </div>
        <Button type="button" $variant="ghost" onClick={resetSettings}>
          Reset preferences
        </Button>
        <StorageStatus aria-live="polite">{storageMessage}</StorageStatus>
      </Controls>
    </Panel>
  );
}
