import { afterEach } from "node:test";
import { JSDOM } from "jsdom";

const dom = new JSDOM("<!doctype html><html><head></head><body></body></html>", { url: "http://localhost" });

function ResizeObserverPolyfill(this: ResizeObserver) {
  this.observe = () => {};
  this.unobserve = () => {};
  this.disconnect = () => {};
}

if (!dom.window.ResizeObserver) {
  Object.defineProperty(dom.window, "ResizeObserver", { value: ResizeObserverPolyfill, configurable: true });
}

if (!dom.window.HTMLElement.prototype.hasPointerCapture) {
  dom.window.HTMLElement.prototype.hasPointerCapture = () => false;
}
if (!dom.window.HTMLElement.prototype.setPointerCapture) {
  dom.window.HTMLElement.prototype.setPointerCapture = () => {};
}
if (!dom.window.HTMLElement.prototype.releasePointerCapture) {
  dom.window.HTMLElement.prototype.releasePointerCapture = () => {};
}
if (!dom.window.HTMLElement.prototype.scrollIntoView) {
  dom.window.HTMLElement.prototype.scrollIntoView = () => {};
}

Object.defineProperties(globalThis, {
  window: { value: dom.window, configurable: true },
  document: { value: dom.window.document, configurable: true },
  navigator: { value: dom.window.navigator, configurable: true },
  HTMLElement: { value: dom.window.HTMLElement, configurable: true },
  HTMLFormElement: { value: dom.window.HTMLFormElement, configurable: true },
  HTMLSelectElement: { value: dom.window.HTMLSelectElement, configurable: true },
  HTMLInputElement: { value: dom.window.HTMLInputElement, configurable: true },
  HTMLButtonElement: { value: dom.window.HTMLButtonElement, configurable: true },
  HTMLOptionElement: { value: dom.window.HTMLOptionElement, configurable: true },
  Element: { value: dom.window.Element, configurable: true },
  SVGElement: { value: dom.window.SVGElement, configurable: true },
  Document: { value: dom.window.Document, configurable: true },
  DocumentFragment: { value: dom.window.DocumentFragment, configurable: true },
  ShadowRoot: { value: dom.window.ShadowRoot, configurable: true },
  Text: { value: dom.window.Text, configurable: true },
  Range: { value: dom.window.Range, configurable: true },
  Node: { value: dom.window.Node, configurable: true },
  NodeFilter: { value: dom.window.NodeFilter, configurable: true },
  Event: { value: dom.window.Event, configurable: true },
  EventTarget: { value: dom.window.EventTarget, configurable: true },
  CustomEvent: { value: dom.window.CustomEvent, configurable: true },
  FocusEvent: { value: dom.window.FocusEvent, configurable: true },
  KeyboardEvent: { value: dom.window.KeyboardEvent, configurable: true },
  MouseEvent: { value: dom.window.MouseEvent, configurable: true },
  PointerEvent: { value: dom.window.PointerEvent ?? dom.window.MouseEvent, configurable: true },
  MutationObserver: { value: dom.window.MutationObserver, configurable: true },
  ResizeObserver: { value: dom.window.ResizeObserver ?? ResizeObserverPolyfill, configurable: true },
  getComputedStyle: { value: dom.window.getComputedStyle.bind(dom.window), configurable: true },
});

const { cleanup } = await import("@testing-library/react");

afterEach(() => cleanup());
