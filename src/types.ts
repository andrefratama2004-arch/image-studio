export type StudioTab = 'bg-remover' | 'compressor' | 'cropper' | 'filters';

export type OutputFormat = 'image/webp' | 'image/jpeg' | 'image/png';

export type BgRemoveMode = 'flood-edge' | 'magic-wand' | 'global-color';

export interface BgPreset {
  id: string;
  label: string;
  type: 'transparent' | 'solid' | 'gradient';
  value: string;
  swatch: string;
}

export interface CropPreset {
  id: string;
  label: string;
  badge: string;
  width: number;
  height: number;
}

export interface FilterValues {
  brightness: number;
  contrast: number;
  saturate: number;
  sepia: number;
  hueRotate: number;
  blur: number;
  grayscale: number;
}

export interface FilterPreset {
  id: string;
  label: string;
  values: FilterValues;
}

export interface BatchItem {
  id: string;
  file: File;
  name: string;
  originalSize: number;
  originalWidth: number;
  originalHeight: number;
  previewUrl: string;
  compressedBlob: Blob | null;
  compressedSize: number;
  outputWidth: number;
  outputHeight: number;
  outputExt: string;
  status: 'pending' | 'processing' | 'done' | 'error';
}

export const BG_PRESETS: BgPreset[] = [
  {
    id: 'transparent',
    label: 'Transparan',
    type: 'transparent',
    value: 'transparent',
    swatch:
      'repeating-conic-gradient(#cbd5e1 0% 25%, #ffffff 0% 50%) 50% / 12px 12px',
  },
  {
    id: 'white',
    label: 'Putih Bersih',
    type: 'solid',
    value: '#ffffff',
    swatch: '#ffffff',
  },
  {
    id: 'pas-red',
    label: 'Pas Foto Merah',
    type: 'solid',
    value: '#d92626',
    swatch: '#d92626',
  },
  {
    id: 'pas-blue',
    label: 'Pas Foto Biru',
    type: 'solid',
    value: '#1d4ed8',
    swatch: '#1d4ed8',
  },
  {
    id: 'studio-dark',
    label: 'Studio Gelap',
    type: 'solid',
    value: '#0f172a',
    swatch: '#0f172a',
  },
  {
    id: 'grad-indigo',
    label: 'Indigo Glow',
    type: 'gradient',
    value: 'linear-gradient(135deg, #6366f1, #ec4899)',
    swatch: 'linear-gradient(135deg, #6366f1, #ec4899)',
  },
  {
    id: 'grad-sunset',
    label: 'Warm Sunset',
    type: 'gradient',
    value: 'linear-gradient(135deg, #f97316, #facc15)',
    swatch: 'linear-gradient(135deg, #f97316, #facc15)',
  },
  {
    id: 'grad-ocean',
    label: 'Ocean Mint',
    type: 'gradient',
    value: 'linear-gradient(135deg, #0ea5e9, #10b981)',
    swatch: 'linear-gradient(135deg, #0ea5e9, #10b981)',
  },
];

export const CROP_PRESETS: CropPreset[] = [
  { id: 'ig-square', label: 'IG Feed', badge: '1:1', width: 1080, height: 1080 },
  { id: 'ig-portrait', label: 'IG Portrait', badge: '4:5', width: 1080, height: 1350 },
  { id: 'story-tiktok', label: 'Story / TikTok', badge: '9:16', width: 1080, height: 1920 },
  { id: 'yt-thumb', label: 'YouTube Thumb', badge: '16:9', width: 1280, height: 720 },
  { id: 'pas-foto', label: 'Pas Foto', badge: '3:4', width: 600, height: 800 },
  { id: 'twitter-card', label: 'Banner / Web', badge: '16:9', width: 1600, height: 900 },
];

export const DEFAULT_FILTERS: FilterValues = {
  brightness: 100,
  contrast: 100,
  saturate: 100,
  sepia: 0,
  hueRotate: 0,
  blur: 0,
  grayscale: 0,
};

export const FILTER_PRESETS: FilterPreset[] = [
  { id: 'original', label: 'Original', values: { ...DEFAULT_FILTERS } },
  {
    id: 'vivid',
    label: 'Vivid Pop',
    values: { ...DEFAULT_FILTERS, brightness: 106, contrast: 115, saturate: 138 },
  },
  {
    id: 'warm',
    label: 'Warm Sunset',
    values: { ...DEFAULT_FILTERS, brightness: 105, contrast: 108, saturate: 122, sepia: 22 },
  },
  {
    id: 'cool',
    label: 'Cool Clean',
    values: { ...DEFAULT_FILTERS, brightness: 104, contrast: 110, saturate: 92, hueRotate: 190 },
  },
  {
    id: 'bw-classic',
    label: 'B&W Classic',
    values: { ...DEFAULT_FILTERS, contrast: 125, brightness: 102, grayscale: 100 },
  },
  {
    id: 'vintage',
    label: 'Vintage Film',
    values: { ...DEFAULT_FILTERS, brightness: 98, contrast: 112, saturate: 82, sepia: 45 },
  },
  {
    id: 'dramatic',
    label: 'Dramatic',
    values: { ...DEFAULT_FILTERS, brightness: 94, contrast: 142, saturate: 112 },
  },
  {
    id: 'pastel',
    label: 'Soft Pastel',
    values: { ...DEFAULT_FILTERS, brightness: 112, contrast: 90, saturate: 88, sepia: 10 },
  },
];

export function formatBytes(bytes: number): string {
  if (bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const val = bytes / Math.pow(1024, i);
  return `${val.toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}

export function getExtensionForFormat(format: OutputFormat): string {
  switch (format) {
    case 'image/webp':
      return 'webp';
    case 'image/jpeg':
      return 'jpg';
    case 'image/png':
      return 'png';
  }
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
