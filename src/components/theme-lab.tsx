"use client";

import { CodePanel } from "@/components/code-panel";
import { ComponentGallery } from "@/components/component-gallery";
import { ControlPanel } from "@/components/control-panel";
import { Badge, Description, Eyebrow } from "@/components/primitives";
import { styled } from "@/lib/goober";

const Screen = styled("main")`
  min-height: 100vh;
  padding: 1.25rem clamp(1rem, 4vw, 3rem) 2rem;
  overflow: hidden;
  background: radial-gradient(circle at 85% 0%, var(--accent-soft), transparent 30rem), var(--page);
  color: var(--text);
`;

const SkipLink = styled("a")`
  position: fixed;
  top: 0.75rem;
  left: 0.75rem;
  z-index: 1000;
  transform: translateY(-200%);
  padding: 0.75rem 1rem;
  border-radius: var(--radius);
  background: var(--accent);
  color: var(--on-accent);
  font-weight: 750;
  text-decoration: none;
  transition: transform var(--motion-duration) ease;

  &:focus {
    transform: translateY(0);
    outline: 3px solid var(--text);
    outline-offset: 3px;
  }
`;

const Shell = styled("div")`
  width: min(100%, 74rem);
  margin: 0 auto;
`;

const Header = styled("header")`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.75rem 0 1.5rem;
`;

const Brand = styled("a")`
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  color: var(--text);
  font-weight: 850;
  letter-spacing: -0.035em;
  text-decoration: none;
`;

const Mark = styled("span")`
  display: grid;
  width: 2.2rem;
  height: 2.2rem;
  place-items: center;
  border-radius: calc(var(--radius) * 0.65);
  background: var(--accent);
  color: var(--on-accent);
  font-size: 1.2rem;
  box-shadow: 0 8px 18px var(--accent-soft);
`;

const Nav = styled("nav")`
  display: flex;
  align-items: center;
  gap: 1.2rem;

  @media (max-width: 620px) {
    display: none;
  }
`;

const NavLink = styled("a")`
  color: var(--muted);
  font-size: 0.82rem;
  font-weight: 700;
  text-decoration: none;

  &:hover {
    color: var(--accent-text);
  }

  &:focus-visible {
    outline: 3px solid var(--accent);
    outline-offset: 4px;
    border-radius: 2px;
  }
`;

const Hero = styled("section")`
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(16rem, 0.75fr);
  gap: clamp(1.5rem, 5vw, 4rem);
  align-items: end;
  padding: clamp(2rem, 7vw, 5.5rem) 0 clamp(2rem, 5vw, 3.5rem);

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

const Title = styled("h1")`
  max-width: 12ch;
  margin: 0;
  font-size: clamp(2.8rem, 7vw, 5.9rem);
  line-height: 0.94;
  letter-spacing: -0.075em;
`;

const AccentText = styled("span")`
  color: var(--accent-text);
`;

const HeroCopy = styled("p")`
  max-width: 38rem;
  margin: 1.4rem 0 0;
  color: var(--muted);
  font-size: clamp(1rem, 1.8vw, 1.16rem);
  line-height: 1.65;
`;

const HeroAside = styled("div")`
  display: grid;
  gap: 1rem;
  padding: 1.2rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: color-mix(in srgb, var(--surface) 88%, transparent);
`;

const AsideTitle = styled("h2")`
  margin: 0;
  font-size: 0.78rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

const BadgeRow = styled("div")`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
`;

const Workspace = styled("div")`
  display: grid;
  grid-template-columns: minmax(17rem, 20rem) minmax(0, 1fr);
  gap: calc(var(--space-unit) * 1.4);
  align-items: start;
  scroll-margin-top: 1rem;

  @media (max-width: 960px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Sidebar = styled("aside")`
  position: sticky;
  top: 1rem;

  @media (max-width: 960px) {
    position: static;
  }
`;

const Content = styled("div")`
  display: grid;
  gap: calc(var(--space-unit) * 1.4);
  min-width: 0;

  > * {
    min-width: 0;
  }
`;

const Footer = styled("footer")`
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-top: clamp(2.5rem, 6vw, 4.5rem);
  padding-top: 1.2rem;
  border-top: 1px solid var(--border);
  color: var(--muted);
  font-size: 0.76rem;
  line-height: 1.5;

  @media (max-width: 620px) {
    flex-direction: column;
  }
`;

const FooterLink = styled("a")`
  color: var(--text);
  font-weight: 700;
  text-underline-offset: 0.2em;
`;

export function ThemeLab() {
  return (
    <Screen id="top">
      <SkipLink href="#controls">Skip to controls</SkipLink>
      <Shell>
        <Header>
          <Brand href="#top" aria-label="Goober Theme Lab home">
            <Mark aria-hidden="true">g</Mark>
            <span>goober / lab</span>
          </Brand>
          <Nav aria-label="Page sections">
            <NavLink href="#controls">Controls</NavLink>
            <NavLink href="#gallery">Components</NavLink>
            <NavLink href="#code">Code</NavLink>
          </Nav>
          <Badge>v2.2.0</Badge>
        </Header>

        <Hero>
          <div>
            <Eyebrow>CSS-in-JS at the cost of peanuts</Eyebrow>
            <Title>
              Small library.
              <br />
              <AccentText>Full control.</AccentText>
            </Title>
            <HeroCopy>
              A hands-on playground for Goober, Next.js and server-rendered styles. Change the
              tokens, inspect the components and take the pattern with you.
            </HeroCopy>
          </div>
          <HeroAside>
            <AsideTitle>Built for the modern stack</AsideTitle>
            <BadgeRow>
              <Badge>Next.js 16</Badge>
              <Badge>React 19</Badge>
              <Badge>TypeScript</Badge>
              <Badge>SSR extracted</Badge>
            </BadgeRow>
            <Description>
              Goober styles are present in the initial HTML, then hydrated without a second
              stylesheet request.
            </Description>
          </HeroAside>
        </Hero>

        <Workspace>
          <Sidebar id="controls" tabIndex={-1}>
            <ControlPanel />
          </Sidebar>
          <Content>
            <div id="gallery">
              <ComponentGallery />
            </div>
            <div id="code">
              <CodePanel />
            </div>
          </Content>
        </Workspace>

        <Footer>
          <span>
            Original example by the Next.js and Goober communities. Modernized with App Router and a
            custom theme lab.
          </span>
          <span>
            <FooterLink href="https://goober.rocks" target="_blank" rel="noreferrer">
              Goober docs
            </FooterLink>{" "}
            ·{" "}
            <FooterLink
              href="https://github.com/vercel/next.js/tree/canary/examples/with-goober"
              target="_blank"
              rel="noreferrer"
            >
              Official example
            </FooterLink>
          </span>
        </Footer>
      </Shell>
    </Screen>
  );
}
