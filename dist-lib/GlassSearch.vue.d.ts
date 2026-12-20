import { type Component } from 'vue';
import { type GlassTempo } from './upstream/engine';
import { type GlassMaterial, type GlassOptics } from './upstream/layer';
interface GlassSearchItem {
    value: string;
    label: string;
    description?: string;
    icon?: Component;
    keywords?: string[];
    disabled?: boolean;
}
interface GlassSearchLayer {
    value: string;
    label: string;
    icon?: Component;
    items?: GlassSearchItem[];
    search?: (query: string, signal: AbortSignal) => Promise<GlassSearchItem[]>;
}
type __VLS_Props = {
    layers?: GlassSearchLayer[];
    items?: GlassSearchItem[];
    label: string;
    placeholder?: string;
    onAction?: (item: GlassSearchItem, layer: GlassSearchLayer) => unknown;
    defaultLayer?: string | null;
    layersAfter?: number;
    arrive?: boolean;
    empty?: string;
    limit?: number;
    material?: GlassMaterial;
    tint?: number;
    blur?: number;
    optics?: GlassOptics;
    tempo?: GlassTempo;
};
type __VLS_ModelProps = {
    modelValue?: string;
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare const __VLS_export: import("vue").DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    select: (value: string) => any;
    "update:modelValue": (value: string) => any;
    layerChange: (value: string | null) => any;
    queryChange: (value: string) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    onSelect?: ((value: string) => any) | undefined;
    "onUpdate:modelValue"?: ((value: string) => any) | undefined;
    onLayerChange?: ((value: string | null) => any) | undefined;
    onQueryChange?: ((value: string) => any) | undefined;
}>, {
    blur: number;
    material: GlassMaterial;
    tint: number;
    modelValue: string;
    limit: number;
    defaultLayer: string | null;
    layersAfter: number;
    empty: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
