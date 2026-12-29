"use client";

import { createElement } from "react";
import { setup } from "goober";
import { prefix } from "goober/prefixer";
import { shouldForwardProp } from "goober/should-forward-prop";
import { useTheme } from "@/lib/theme-context";

setup(
  createElement,
  prefix,
  useTheme,
  shouldForwardProp((prop) => !prop.startsWith("$")),
);

export { css, extractCss, keyframes, styled } from "goober";
