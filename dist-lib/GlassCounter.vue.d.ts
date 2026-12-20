export interface GlassCounterProps {
    value: number;
    /** Turn in the direction the number changed. By default the drums always turn forward. */
    follow?: boolean;
    locales?: Intl.LocalesArgument;
    format?: Intl.NumberFormatOptions;
}
declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: import("vue").DefineComponent<GlassCounterProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<GlassCounterProps> & Readonly<{}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
