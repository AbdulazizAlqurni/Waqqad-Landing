// Types for the approved motion kit (waqqad-symbol-motion.js), which sets window.WaqqadSymbol.
interface WaqqadSymbolApi {
  /** Hover / focus / tap on `el` lights the spark. */
  bind(el: Element, svg?: SVGSVGElement | null): void;
  ignite(svg: SVGSVGElement): void;
  settle(svg: SVGSVGElement): void;
  entrance(svg: SVGSVGElement): void;
  burn(svg: SVGSVGElement, on: boolean): void;
}

interface Window {
  WaqqadSymbol?: WaqqadSymbolApi;
}
