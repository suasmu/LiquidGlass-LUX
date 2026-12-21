export type ThinkingOrbState = 'idle' | 'listening' | 'thinking' | 'planning' | 'searching' | 'connecting' | 'working' | 'solving' | 'writing';
export declare function scheduleOrb(draw: FrameRequestCallback, running: boolean): void;
export declare function createOrbRenderer(ctx: CanvasRenderingContext2D, size: number): (state: ThinkingOrbState, time: number, delta: number, still: boolean) => void;
