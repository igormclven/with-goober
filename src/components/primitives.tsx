"use client";

import type { ReactNode } from "react";
import { styled } from "@/lib/goober";

export const Panel = styled("section")`
  min-width: 0;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow);
`;

export const PanelHeader = styled("div")`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: calc(var(--space-unit) * 1.4);
  border-bottom: 1px solid var(--border);
`;

export const PanelBody = styled("div")`
  min-width: 0;
  padding: calc(var(--space-unit) * 1.4);
`;

export const Eyebrow = styled("p")`
  margin: 0 0 0.65rem;
  color: var(--accent-text);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
`;

export const SectionTitle = styled("h2")`
  margin: 0;
  color: var(--text);
  font-size: clamp(1.2rem, 2vw, 1.5rem);
  letter-spacing: -0.035em;
`;

export const Description = styled("p")`
  margin: 0.4rem 0 0;
  color: var(--muted);
  font-size: 0.92rem;
  line-height: 1.55;
`;

export const Badge = styled("span")`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.6rem;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface-muted);
  color: var(--text);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  white-space: nowrap;
`;

type ButtonVariant = "primary" | "secondary" | "ghost";

export const Button = styled("button")<{
  $variant?: ButtonVariant;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 2.7rem;
  padding: 0.65rem 1rem;
  border: 1px solid transparent;
  border-radius: var(--radius);
  font-weight: 750;
  line-height: 1;
  cursor: pointer;
  transition:
    transform var(--motion-duration) ease,
    background-color var(--motion-duration) ease,
    border-color var(--motion-duration) ease;
  ${({ $variant = "primary" }) => {
    if ($variant === "secondary") {
      return `
        border-color: var(--border);
        background: var(--surface-muted);
        color: var(--text);
      `;
    }
    if ($variant === "ghost") {
      return `
        background: transparent;
        color: var(--text);
      `;
    }
    return `
      background: var(--accent);
      color: var(--on-accent);
    `;
  }}

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    border-color: var(--accent);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:focus-visible {
    outline: 3px solid var(--accent);
    outline-offset: 3px;
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`;

export const TextInput = styled("input")`
  width: 100%;
  min-height: 2.8rem;
  padding: 0.7rem 0.85rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--page);
  color: var(--text);
  transition:
    border-color var(--motion-duration) ease,
    box-shadow var(--motion-duration) ease;

  &:focus {
    outline: none;
    border-color: var(--accent);
    box-shadow: 0 0 0 3px var(--accent-soft);
  }
`;

export const Switch = styled("button")<{ $checked: boolean }>`
  position: relative;
  width: 3rem;
  height: 1.7rem;
  flex: 0 0 auto;
  padding: 0;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: ${({ $checked }) => ($checked ? "var(--accent)" : "var(--surface-muted)")};
  cursor: pointer;
  transition: background-color var(--motion-duration) ease;

  &:focus-visible {
    outline: 3px solid var(--accent);
    outline-offset: 3px;
  }
`;

export const SwitchKnob = styled("span")<{ $checked: boolean }>`
  position: absolute;
  top: 0.2rem;
  left: ${({ $checked }) => ($checked ? "1.5rem" : "0.2rem")};
  width: 1.15rem;
  height: 1.15rem;
  border-radius: 50%;
  background: ${({ $checked }) => ($checked ? "var(--on-accent)" : "var(--surface)")};
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
  transition: left var(--motion-duration) ease;
`;

export function PanelHeading({
  eyebrow,
  title,
  description,
  aside,
  titleId,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  aside?: ReactNode;
  titleId?: string;
}) {
  return (
    <PanelHeader>
      <div>
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <SectionTitle id={titleId}>{title}</SectionTitle>
        {description ? <Description>{description}</Description> : null}
      </div>
      {aside}
    </PanelHeader>
  );
}
