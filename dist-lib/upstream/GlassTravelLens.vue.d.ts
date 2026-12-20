export type GlassLensProps = {
    /** The selected value (any change slides the lens). `null` = nothing selected. */
    value: string | number | null;
    /** Drag axis. Omit to follow `aria-orientation` / `data-orientation` on the container, or the options' layout. */
    orientation?: 'horizontal' | 'vertical';
    disabled?: boolean;
};
declare const __VLS_export: import("vue").DefineComponent<GlassLensProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<GlassLensProps> & Readonly<{}>, {
    disabled: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
