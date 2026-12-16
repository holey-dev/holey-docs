// Generated from src/holey-hole.js by scripts/build-global.js — do not edit.
(() => {
// <holey-hole> — a side-effect hole for markup.
//
//   <holey-hole description="pricing table from the CMS">
//     <table>…temporary markup…</table>
//   </holey-hole>
//
// The children are the temporary implementation and render as usual (HP3). An empty hole renders
// a dashed placeholder showing its description; `missing` marks a missing implementation.
// Every hole announces itself with a bubbling, composed "holey:event" CustomEvent whose detail
// is a runtime event of the Holey specification (§4).

const TAG_NAME = "holey-hole";
const EVENT_NAME = "holey:event";

/** Attribute on <html> that controls the development marks: `data-holey="off"` hides them. */
const MODE_ATTRIBUTE = "data-holey";

const MARKS = `
  ::slotted(*) {
    outline: var(--holey-outline, 2px dashed var(--holey-color, #b45309));
    outline-offset: var(--holey-outline-offset, 2px);
  }
  [part~="placeholder"] {
    display: inline-block;
    box-sizing: border-box;
    padding: 0.5em 0.75em;
    border: 2px dashed var(--holey-color, #b45309);
    border-radius: 0.375em;
    color: var(--holey-color, #b45309);
    font: 0.8125rem/1.4 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  }
  [part~="placeholder"]::before { content: "\\25CC\\00A0"; }
  [part~="missing"] {
    --holey-color: var(--holey-missing-color, #b91c1c);
    border-style: solid;
  }
  [part~="missing"]::before { content: "\\2715\\00A0"; }
`;

const HIDDEN = `[hidden] { display: none !important; }`;

/**
 * Creates the element class for a window. Nothing touches the DOM at import time, so this module
 * is safe to import during server-side rendering.
 * @param {Window & typeof globalThis} win
 */
function createHoleyHoleElement(win) {
  /** Connected holes; one observer on <html> re-renders them when the mode changes. */
  const connected = new Set();
  let modeObserver;

  const marksAreOff = () => win.document.documentElement.getAttribute(MODE_ATTRIBUTE) === "off";

  return class HoleyHoleElement extends win.HTMLElement {
    static observedAttributes = ["description", "tag", "missing"];

    #style;
    #placeholder;
    #slot;
    #announced = false;

    constructor() {
      super();
      const root = this.attachShadow({ mode: "open" });
      const document = this.ownerDocument;
      this.#style = document.createElement("style");
      // The placeholder is development chrome: it never reaches the accessibility tree.
      this.#placeholder = document.createElement("span");
      this.#placeholder.setAttribute("aria-hidden", "true");
      this.#slot = document.createElement("slot");
      this.#slot.addEventListener("slotchange", () => this.#render());
      root.append(this.#style, this.#placeholder, this.#slot);
    }

    get description() {
      return (this.getAttribute("description") ?? "").trim();
    }

    get tag() {
      return this.getAttribute("tag")?.trim() || undefined;
    }

    get missing() {
      return this.hasAttribute("missing");
    }

    /** True when the hole has no temporary markup (comments and whitespace do not count). */
    get empty() {
      return [...this.childNodes].every(
        (node) => node.nodeType === 8 || (node.nodeType === 3 && !node.data.trim()),
      );
    }

    /** Hole information as defined by the Holey specification (§3). */
    get information() {
      const type = this.missing ? "NotImplemented" : this.empty ? "EmptyEffect" : "Value";
      return {
        type,
        description: this.description,
        location: readLocation(this, win),
        ...(this.tag && { todoCommentType: this.tag }),
        ...(type === "Value" && { expressionLiteral: this.innerHTML.trim(), returnType: "HTML" }),
      };
    }

    connectedCallback() {
      connected.add(this);
      modeObserver ??= observeMode(win, () => connected.forEach((hole) => hole.#render()));
      this.#render();
      // While the document is still being parsed the children are not there yet.
      if (this.ownerDocument.readyState === "loading") {
        this.ownerDocument.addEventListener("DOMContentLoaded", () => this.#announce(), { once: true });
      } else {
        win.queueMicrotask(() => this.#announce());
      }
    }

    disconnectedCallback() {
      connected.delete(this);
      this.#announced = false;
    }

    attributeChangedCallback() {
      if (this.isConnected) this.#render();
    }

    #render() {
      const off = marksAreOff();
      const showPlaceholder = !off && (this.missing || this.empty);
      this.#style.textContent = `:host { display: contents; } ${HIDDEN} ${off ? "" : MARKS}`;
      this.#slot.hidden = this.missing;
      this.#placeholder.hidden = !showPlaceholder;
      this.#placeholder.setAttribute("part", this.missing ? "placeholder missing" : "placeholder");
      const tag = this.tag ? `[${this.tag}] ` : "";
      this.#placeholder.textContent = tag + (this.description || "hole without a description (HOLEY0404)");
    }

    #announce() {
      if (this.#announced || !this.isConnected) return;
      this.#announced = true;
      this.#render();
      const information = this.information;
      this.#dispatch({ type: "HoleEncountered", information });
      if (information.type === "Value") {
        this.#dispatch({ type: "ProvideHappened", information, value: information.expressionLiteral });
      } else if (information.type === "EmptyEffect") {
        this.#dispatch({ type: "EffectHappened", information });
      }
    }

    #dispatch(event) {
      const detail = { ...event, language: "html", timestamp: new Date().toISOString() };
      this.dispatchEvent(new win.CustomEvent(EVENT_NAME, { detail, bubbles: true, composed: true }));
    }
  };
}

/**
 * Registers <holey-hole> once per window and returns its class.
 * @param {Window & typeof globalThis} [win]
 */
function defineHoleyHole(win = globalThis) {
  const existing = win.customElements.get(TAG_NAME);
  if (existing) return existing;
  const element = createHoleyHoleElement(win);
  win.customElements.define(TAG_NAME, element);
  return element;
}

function observeMode(win, onChange) {
  const observer = new win.MutationObserver(onChange);
  observer.observe(win.document.documentElement, { attributes: true, attributeFilter: [MODE_ATTRIBUTE] });
  return observer;
}

/**
 * Markup has no source position at runtime. A build step can stamp one onto the element as
 * `data-holey-location="path/to/file.html:12:5"`; without it only the page is known.
 */
function readLocation(element, win) {
  const stamped = /^(.*?):(\d+)(?::(\d+))?$/.exec(element.getAttribute("data-holey-location") ?? "");
  if (!stamped) return { filePath: win.location?.pathname };
  return {
    filePath: stamped[1],
    lineNumber: Number(stamped[2]),
    ...(stamped[3] && { columnNumber: Number(stamped[3]) }),
  };
}

if (typeof globalThis.customElements !== "undefined" && typeof globalThis.document !== "undefined") {
  defineHoleyHole();
}
})();
