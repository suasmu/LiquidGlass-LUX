import { type GlassOptics } from './layer';
export type Entry = {
    value: string;
    disabled: boolean;
};
/**
 * The tiles' motion, measured on Skiper UI's "Bouncy accordion" (skiper-ui.com/v1/skiper103) from a
 * 16 ms recording of its DOM. The height is a spring of stiffness 300 and damping 20 on a mass
 * of 1 (zeta 0.58): it goes 11% past its size about 240 ms in and has settled by 650 ms, and
 * closing it sinks as far under nothing and comes back. Without the bounce the same spring is
 * critically damped (2√300 ≈ 35). The space around the open tile and the corners run on the
 * same spring.
 */
declare const STIFFNESS = 300;
declare const DAMPING: {
    bounce: number;
    flat: number;
};
/**
 * The quick tempo: quicker, and its bounce subtler, in Emil Kowalski's budget (under 300 ms, a
 * bounce of 0.1–0.3). Stiffness 545 and damping 35 (zeta 0.75) go about 3% past the size and are
 * within 2% of it by 250 ms; without the bounce, critically damped (2√545 ≈ 47), also 250 ms.
 */
declare const TILES_QUICK: {
    stiffness: number;
    bounce: number;
    flat: number;
};
/**
 * The accordion's own glass: that of every surface that opens over the page (Dialog's pane and
 * GlassPopup's surfaces have the same values). Card's saturation under a 60% tint (white, or
 * black on a dark page), a 10.25 px frost that lets 11% of the sharp page through and is a
 * little heavier at the rim, a bend that stays close to the edge, and a 0.3 px line: black at
 * 8% on light glass, white at 79% on dark. No light of its own: a pill, a card and a tile are
 * surfaces. (The up, down and close buttons are the kit's GlassButton, with its own glass.)
 */
declare const TINT = 0.6;
declare const BLUR = 10.25;
declare const OPTICS: GlassOptics;
declare const DARK: {
    tintColor: string;
    borderColor: string;
    borderAlpha: number;
};
/**
 * The tiles travel over a page that stays where it is. Each takes its picture of that page this
 * many px taller than itself, above and below (a tile only goes up and down), and reads from it
 * while it moves, instead of picturing the page again on every frame of the spring; a tile that
 * goes further takes one more. The other tiles are left out of the picture: they lie beside it,
 * not behind it, and they move too.
 */
declare const SLACK: {
    y: number;
};
declare const TILES = "[data-glass-accordion-item]";
/**
 * A pill travels up and down as the tiles do, and grows sideways into its card as well: by up
 * to the card's 400 px less its own width. Its picture has that much room beside it too. The
 * other pills and the buttons are left out of it.
 */
declare const ROOM: {
    x: number;
    y: number;
};
declare const PILLS = "[data-glass-accordion-item],[data-glass-accordion-control]";
/**
 * A tile at rest, in CSS, so the first paint is right before any script runs. Alone at an end of
 * the block its outer corners are round; open, all four are, it keeps 10 px to each side, and
 * the tile above and the tile below round the corners that face it. Two closed tiles overlap by
 * 1 px, so their lines do not double. (The spring writes the same values inline while it moves,
 * and lets go once it rests.)
 */
declare const TILE = "px-6 rounded-none first:rounded-t-[18px] last:rounded-b-[18px] data-[open]:my-[10px] data-[open]:rounded-[18px] [[data-open]+&]:rounded-t-[18px] has-[+[data-open]]:rounded-b-[18px] [[data-closed]+&]:data-[closed]:-mt-px";
declare const FALLBACK = "border border-black/8 bg-white/(--glass-accordion-tint) text-neutral-900 backdrop-blur-(--glass-accordion-blur) backdrop-saturate-150 dark:border-white/8 dark:bg-black/(--glass-accordion-tint) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900";
/** The answer clears as it comes: 0.3 s, from a 2 px blur and nothing to sharp, and back as it goes. */
declare const ANSWER = "transition-[opacity,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[closed]/panel:opacity-0 group-data-[closed]/panel:blur-[2px] group-data-[starting-style]/panel:opacity-0 group-data-[starting-style]/panel:blur-[2px] motion-reduce:blur-none! motion-reduce:transition-none";
/**
 * A pill at rest, in CSS: it is as large as what it shows. Its label is at least 56 px tall.
 * Both the label and the open card leave 48 px for the controls, so opening a different
 * item never changes the line breaks. When open, the label lies over the card, unseen. (The line is a ring, not a border: it
 * takes no room, so the pill is exactly as large as its label.)
 */
declare const PILL = "group/item w-fit max-w-full rounded-[28px]";
declare const FROST = "bg-white/(--glass-accordion-tint) text-neutral-900 ring-1 ring-black/8 backdrop-blur-(--glass-accordion-blur) backdrop-saturate-150 dark:bg-black/(--glass-accordion-tint) dark:text-white dark:ring-white/8 data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900";
declare const HEADING = "flex w-max max-w-[calc(100cqw-3rem)] rounded-[inherit] group-data-[open]/item:absolute group-data-[open]/item:start-0 group-data-[open]/item:top-0";
declare const LABEL: string;
declare const LABEL_QUICK: string;
/** The card's content is sized by its own text, not by the pill it grows out of. (It stays to be seen until the card has shrunk back: 450 ms, 250 when quick.) */
declare const CARD = "group/panel absolute start-0 top-0 w-max max-w-[min(25rem,100cqw-3rem)] rounded-[inherit] outline-none transition-[visibility] duration-[450ms] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] data-[open]:relative data-[closed]:not-[[hidden=until-found]]:invisible motion-reduce:transition-none";
declare const CARD_QUICK = "group/panel absolute start-0 top-0 w-max max-w-[min(25rem,100cqw-3rem)] rounded-[inherit] outline-none transition-[visibility] duration-[250ms] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] data-[open]:relative data-[closed]:not-[[hidden=until-found]]:invisible motion-reduce:transition-none";
/** The content leaves fast, and arrives once the card has room for it. */
declare const CONTENT = "flex flex-col gap-3 p-7 text-base text-pretty transition-[opacity,translate] delay-150 duration-[400ms] ease-out group-data-[closed]/panel:translate-y-4 group-data-[closed]/panel:opacity-0 group-data-[closed]/panel:delay-0 group-data-[closed]/panel:duration-150 group-data-[starting-style]/panel:translate-y-4 group-data-[starting-style]/panel:opacity-0 motion-reduce:group-data-[closed]/panel:translate-y-0 motion-reduce:group-data-[starting-style]/panel:translate-y-0";
declare const CONTENT_QUICK = "flex flex-col gap-3 p-7 text-base text-pretty transition-[opacity,translate] delay-100 duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-data-[closed]/panel:translate-y-4 group-data-[closed]/panel:opacity-0 group-data-[closed]/panel:delay-0 group-data-[closed]/panel:duration-[120ms] group-data-[starting-style]/panel:translate-y-4 group-data-[starting-style]/panel:opacity-0 motion-reduce:group-data-[closed]/panel:translate-y-0 motion-reduce:group-data-[starting-style]/panel:translate-y-0";
/** The span around an up, down or close button: it shows the button only while a card is open. */
declare const CONTROL = "inline-flex shrink-0 scale-90 opacity-0 transition-[opacity,scale] duration-150 ease-out data-[shown]:scale-100 data-[shown]:opacity-100 data-[shown]:duration-[250ms,150ms] motion-reduce:scale-100";
/**
 * Drives the pills of one accordion: reads which are open from the DOM whenever that changes,
 * heads each pill that changed for its new size, and writes width and height every frame until
 * it is there. Focus follows the card. `report` is told the items, in order, when they change.
 * Returns the cleanup.
 */
declare function bindPills(root: HTMLElement, report: (entries: Entry[]) => void, quick: () => boolean): () => void;
/**
 * Drives the tiles of one accordion: reads which are open from the DOM whenever that changes,
 * aims each tile's springs at its new rest, and writes height, space and corners every frame
 * until they rest. Returns the cleanup.
 */
declare function bindTiles(root: HTMLElement, feel: () => {
    k: number;
    c: number;
}): () => void;
export { STIFFNESS, DAMPING, TILES_QUICK, TINT, BLUR, OPTICS, DARK, SLACK, TILES, ROOM, PILLS, TILE, FALLBACK, ANSWER, PILL, FROST, HEADING, LABEL, LABEL_QUICK, CARD, CARD_QUICK, CONTENT, CONTENT_QUICK, CONTROL, bindTiles, bindPills, };
