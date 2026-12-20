declare const __VLS_export: <Slide extends {
    id: string | number;
    label?: string;
}>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit" | "slots">>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: import("vue").PublicProps & __VLS_PrettifyLocal<({
        items: readonly Slide[];
        label: string;
        orientation?: "horizontal" | "vertical";
        defaultPage?: number;
        height?: number | string;
        slideSize?: number | string;
        loop?: boolean;
        fade?: boolean;
        bend?: boolean;
        interval?: number;
        autoplay?: boolean;
        labels?: {
            previous?: string;
            next?: string;
            pages?: string;
            page?: string;
            play?: string;
            pause?: string;
        };
    } & {
        modelValue?: number;
    }) & {
        "onUpdate:modelValue"?: ((value: number | undefined) => any) | undefined;
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: {}) => void;
    attrs: any;
    slots: {
        default?: (props: {
            item: Slide;
            index: number;
        }) => any;
    };
    emit: (event: "update:modelValue", value: number | undefined) => void;
}>) => import("vue").VNode & {
    __ctx?: NonNullable<Awaited<typeof __VLS_setup>>;
};
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_PrettifyLocal<T> = (T extends any ? {
    [K in keyof T]: T[K];
} : {
    [K in keyof T as K]: T[K];
}) & {};
