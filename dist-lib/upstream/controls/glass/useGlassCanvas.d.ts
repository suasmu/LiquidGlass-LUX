import type { GlassViewSpec } from './runtime';
export declare function useGlassCanvas(spec: () => GlassViewSpec): {
    canvasRef: import("vue").ShallowRef<HTMLCanvasElement | undefined, HTMLCanvasElement | undefined>;
    ready: import("vue").ShallowRef<boolean, boolean>;
    invalidate: () => void | undefined;
};
