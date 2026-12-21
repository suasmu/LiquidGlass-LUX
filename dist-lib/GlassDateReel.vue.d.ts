import { type DateMatchers } from '@ui-sdk/vue/date-input';
import { type GlassDateReelMode } from './upstream/date-reel';
type __VLS_Props = {
    label?: string;
    mode?: GlassDateReelMode;
    min?: string;
    max?: string;
    startYear?: number;
    endYear?: number;
    locale?: string;
    hourCycle?: 12 | 24;
    minuteStep?: 1 | 5 | 10 | 15 | 30;
    intro?: boolean;
    unavailable?: DateMatchers;
    name?: string;
    form?: string;
    disabled?: boolean;
    readOnly?: boolean;
    required?: boolean;
    defaultValue?: string | null;
};
type __VLS_ModelProps = {
    modelValue?: string | null;
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare const __VLS_export: import("vue").DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: string | null | undefined) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: string | null | undefined) => any) | undefined;
}>, {
    label: string;
    mode: GlassDateReelMode;
    minuteStep: 1 | 5 | 10 | 30 | 15;
    intro: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
