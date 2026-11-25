export interface WaqqadHeroOptions {
  igniteRadius?: number;
  settleRadius?: number;
  armDelay?: number;
  parallax?: boolean;
  gridOpacity?: number | null;
  pulseOpacity?: number | null;
}
export interface WaqqadHeroInstance { ignite(): void; settle(): void; destroy(): void }
export function init(root: HTMLElement, options?: WaqqadHeroOptions): WaqqadHeroInstance | null;
export function autoInit(): void;
declare const _default: { init: typeof init; autoInit: typeof autoInit; version: string };
export default _default;
