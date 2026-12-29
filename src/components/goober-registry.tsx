"use client";

import { useRef, type ReactNode } from "react";
import { useServerInsertedHTML } from "next/navigation";
import { extractCss } from "@/lib/goober";

export function GooberRegistry({ children }: { children: ReactNode }) {
  const injected = useRef(false);

  useServerInsertedHTML(() => {
    const css = extractCss();
    const id = injected.current ? undefined : "_goober";
    injected.current = true;

    return <style id={id} data-goober-ssr="" dangerouslySetInnerHTML={{ __html: ` ${css}` }} />;
  });

  return children;
}
