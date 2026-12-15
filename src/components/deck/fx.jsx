import React, { createContext, useContext, useMemo } from "react";

/* ------------------------------------------------------------------ */
/*  Letter-by-letter "power" FX                                        */
/*                                                                     */
/*  Every text run on a page is split into per-character <span>s.       */
/*  Each span carries a CSS delay (`--d`) so, when the page's power     */
/*  toggles, characters switch off (and on) — like an LED sign losing   */
/*  its pixels. The whole-page surface (cards, icons, inputs) fades      */
/*  slightly later so nothing is left glowing after the letters die.     */
/*                                                                     */
/*  Characters switch in a RANDOM order (each has an independent delay), */
/*  not a left-to-right sweep — no line reads as a directional wave.     */
/*  Layout is preserved: spans are inline, spaces stay as real spaces,   */
/*  and opacity changes never reflow, so nothing shifts mid-transition.  */
/* ------------------------------------------------------------------ */

/* Timing knob (ms). A page's letters take this long to go out (and back
   in). Each character draws an independent random delay inside it, so the
   blink feels scattered rather than sequential. */
const CHAR_WINDOW = 600;

/* The parent block's reveal index, provided by <Reveal index={…}>. */
export const FxBaseContext = createContext(0);

export const useFxBase = () => useContext(FxBaseContext);

/** Random per-character delay (ms) within the power window. */
const charDelay = () => Math.random() * CHAR_WINDOW;

/** Deterministic 3D pose each character flips to when the page powers down
    (seeded, so re-renders don't reshuffle mid-transition). */
const rand = (n) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};
const charPose = (seed) => ({
  "--rx": `${(rand(seed) * 170 - 85).toFixed(1)}deg`,
  "--ry": `${(rand(seed + 1.3) * 240 - 120).toFixed(1)}deg`,
  "--tz": `${(-40 - rand(seed + 2.7) * 80).toFixed(1)}px`,
});

/* Host elements we must not clone or reparent. `form` is safe to clone —
   React.cloneElement preserves a host element's ref — but inputs keep user
   content and controls, images/canvas are media, void elements carry no text. */
const PROTECTED_TAGS = new Set([
  "img",
  "input",
  "textarea",
  "select",
  "option",
  "br",
  "hr",
  "svg",
  "canvas",
  "video",
]);

const WHITESPACE = /\s/;

/**
 * Recursively turns the text inside `children` into character spans.
 * Host elements are cloned (so tags/classes/handlers survive); custom
 * components are treated as opaque and left untouched (they letter-split
 * themselves by rendering through <FxSplit>, see Reveal / Works / …).
 */
const makeRun = (text, block, run, keyBase) => {
  const chars = Array.from(String(text));
  if (chars.every((ch) => WHITESPACE.test(ch))) {
    // A whitespace-only run (e.g. JSX `{a} {b}`) must be an element: flex
    // containers drop bare whitespace text nodes, which would glue words
    // together once their runs are split into spans.
    return React.createElement(
      "span",
      { key: `${keyBase}-s`, className: "fx-space" },
      text
    );
  }
  const out = [];
  let word = [];
  let pos = 0;
  const flushWord = () => {
    if (!word.length) return;
    // Inline-block chars would allow a mid-word line break; group each word
    // in a nowrap inline-block so names and words stay on one line.
    out.push(
      React.createElement(
        "span",
        { key: `${keyBase}-w${out.length}`, className: "fx-word" },
        word
      )
    );
    word = [];
  };
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (WHITESPACE.test(ch)) {
      flushWord();
      // keep real spaces so wrapping/spacing is unchanged
      out.push(" ");
    } else {
      const delay = charDelay(block, run, pos, chars.length).toFixed(1);
      word.push(
        React.createElement(
          "span",
          {
            key: `${keyBase}-${i}`,
            className: "fx-char",
            style: { "--d": `${delay}ms`, ...charPose((keyBase + 1) * 97 + i) },
          },
          ch
        )
      );
      pos++;
    }
  }
  flushWord();
  if (out.length === 0) return null;
  // Wrap the run in one inline span so a flex parent treats the whole run as
  // a single item (with normal inline spacing) instead of discarding spaces.
  return React.createElement(
    "span",
    { key: `${keyBase}-r`, className: "fx-run" },
    out
  );
};

const splitChildren = (children, block, runState) => {
  const next = (child) => splitNode(child, block, runState);
  const arr = React.Children.toArray(children);
  const out = [];
  for (const child of arr) {
    const r = next(child);
    if (r == null) continue;
    if (Array.isArray(r)) out.push(...r);
    else out.push(r);
  }
  return out;
};

const splitNode = (node, block, runState) => {
  // Leaf primitive → a run of character spans.
  if (typeof node === "string" || typeof node === "number") {
    const run = runState.seq;
    runState.seq += 1;
    return makeRun(node, block, run, runState.keySeed + run);
  }
  if (!React.isValidElement(node)) return node;

  const { type, props } = node;

  // Custom components are opaque — leave untouched (no cloning).
  if (typeof type !== "string") return node;

  // Void / interactive elements we must not reparent or clone.
  if (PROTECTED_TAGS.has(type) || props.children == null) return node;

  const transformed = splitChildren(props.children, block, runState);
  return React.cloneElement(node, { key: node.key }, transformed);
};

/**
 * Renders `children` as letter-spans that participate in the page's power
 * on/off sweep. `block` overrides the reveal order (defaults to the nearest
 * <Reveal index={…}> ancestor, or 0).
 */
export const FxSplit = ({ children, block }) => {
  const inherited = useFxBase();
  const base = block ?? inherited;
  const tree = useMemo(
    () => splitChildren(children ?? "", base, { seq: 0, keySeed: 0 }),
    [base, children]
  );
  return React.createElement(React.Fragment, null, tree);
};
