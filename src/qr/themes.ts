export type ThemeId =
  | 'kitty'
  | 'rocket'
  | 'dino'
  | 'coffee'
  | 'robot'
  | 'donut'
  | 'flower'
  | 'game';

export type PatternShape =
  | 'auto'
  | 'rounded'
  | 'dots'
  | 'stars'
  | 'hearts'
  | 'diamonds'
  | 'hexagons'
  | 'leaves';
export type ModuleShape = Exclude<PatternShape, 'auto'>;
export type FinderStyle = 'circle' | 'squircle' | 'rounded' | 'square';
export type QrShape = 'square' | 'sphere' | 'heart' | 'triangle' | 'hexagon' | 'star' | 'cloud';

export interface Theme {
  id: ThemeId;
  name: string;
  tagline: string;
  ink: string;
  card: string;
  outline: string;
  cardRadius: number;
  shape: ModuleShape;
  finder: FinderStyle;
  accent: string;
  bg: [string, string];
}

export const THEMES: Theme[] = [
  {
    id: 'kitty',
    name: 'Kitty',
    tagline: 'Soft paws, pointy ears, zero fuss.',
    ink: '#5A2434',
    card: '#FFF9F3',
    outline: '#5A2D3A',
    cardRadius: 66,
    shape: 'hearts',
    finder: 'squircle',
    accent: '#FF7E9D',
    bg: ['#FFD9DA', '#FFB7C5'],
  },
  {
    id: 'rocket',
    name: 'Rocket',
    tagline: 'A link that is ready for lift-off.',
    ink: '#1A2A6C',
    card: '#F7FBFF',
    outline: '#12163B',
    cardRadius: 58,
    shape: 'stars',
    finder: 'circle',
    accent: '#FFB23F',
    bg: ['#15183F', '#34337A'],
  },
  {
    id: 'dino',
    name: 'Dino',
    tagline: 'Stompy, spotty and very friendly.',
    ink: '#174A36',
    card: '#FFFCF2',
    outline: '#1F4B3A',
    cardRadius: 62,
    shape: 'rounded',
    finder: 'squircle',
    accent: '#FF8A5B',
    bg: ['#C6F0D0', '#8BD8AC'],
  },
  {
    id: 'coffee',
    name: 'Coffee',
    tagline: 'Fresh link, served hot.',
    ink: '#42261A',
    card: '#FFF9EE',
    outline: '#3F261A',
    cardRadius: 60,
    shape: 'rounded',
    finder: 'squircle',
    accent: '#C68552',
    bg: ['#F4D7B8', '#E5B98D'],
  },
  {
    id: 'robot',
    name: 'Robot',
    tagline: 'Beep boop. Link received.',
    ink: '#172B55',
    card: '#F6FAFF',
    outline: '#1E2A4A',
    cardRadius: 54,
    shape: 'rounded',
    finder: 'rounded',
    accent: '#FFD24A',
    bg: ['#D5E9FF', '#A8CFFF'],
  },
  {
    id: 'donut',
    name: 'Donut',
    tagline: 'Sprinkles make every link better.',
    ink: '#4A241C',
    card: '#FFF9F1',
    outline: '#4A2A26',
    cardRadius: 70,
    shape: 'dots',
    finder: 'circle',
    accent: '#FF6F9F',
    bg: ['#FFD1E0', '#FFA9C8'],
  },
  {
    id: 'flower',
    name: 'Flower',
    tagline: 'A little blooming lovely.',
    ink: '#1D4A3A',
    card: '#FFFDF5',
    outline: '#244C3B',
    cardRadius: 76,
    shape: 'dots',
    finder: 'circle',
    accent: '#FF8FAE',
    bg: ['#DDF3D2', '#B6E3B0'],
  },
  {
    id: 'game',
    name: 'Game',
    tagline: 'Press start on your next link.',
    ink: '#2B1B6B',
    card: '#FCFAFF',
    outline: '#241E45',
    cardRadius: 52,
    shape: 'rounded',
    finder: 'square',
    accent: '#FFD34E',
    bg: ['#D2CCFF', '#A99BFF'],
  },
];

export const DEFAULT_THEME: ThemeId = 'kitty';

export function getTheme(id: ThemeId): Theme {
  return THEMES.find((theme) => theme.id === id) ?? THEMES[0];
}

export const PATTERN_OPTIONS: { id: PatternShape; label: string }[] = [
  { id: 'auto', label: 'Auto' },
  { id: 'rounded', label: 'Rounded' },
  { id: 'dots', label: 'Dots' },
  { id: 'stars', label: 'Stars' },
  { id: 'hearts', label: 'Hearts' },
  { id: 'diamonds', label: 'Diamonds' },
  { id: 'hexagons', label: 'Hexagons' },
  { id: 'leaves', label: 'Leaves' },
];

export const SHAPE_OPTIONS: { id: QrShape; label: string }[] = [
  { id: 'square', label: 'Square' },
  { id: 'sphere', label: 'Sphere' },
  { id: 'heart', label: 'Heart' },
  { id: 'triangle', label: 'Triangle' },
  { id: 'hexagon', label: 'Hexagon' },
  { id: 'star', label: 'Star' },
  { id: 'cloud', label: 'Cloud' },
];

export const DEFAULT_SHAPE: QrShape = 'square';

export const INK_PRESETS: { name: string; value: string }[] = [
  { name: 'Ink', value: '#201A2B' },
  { name: 'Cocoa', value: '#4A2C20' },
  { name: 'Forest', value: '#1F4B3A' },
  { name: 'Navy', value: '#172B55' },
  { name: 'Berry', value: '#5B1E4A' },
];
