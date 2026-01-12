
export interface ImageState {
  original: string | null;
  transformed: string | null;
  isLoading: boolean;
  error: string | null;
}

export enum PortraitStyle {
  MODERN_NAVY = 'Modern Navy',
  CLASSIC_GRAY = 'Classic Gray',
  WARM_BEIGE = 'Warm Beige',
  WHITE_CLEAN = 'White Clean'
}

export interface StyleOption {
  id: PortraitStyle;
  label: string;
  description: string;
  color: string;
}
