/**
 * @file styles/tokens.ts
 * @description Design tokens bruts du moteur PDF.
 *
 * Ce fichier contient les valeurs primitives (couleurs, tailles, espacement)
 * utilisées par tous les autres fichiers de styles.
 * Modifier ces tokens propage les changements à l'ensemble du document.
 *
 * Règle : ne jamais écrire de valeur hexadécimale ou de taille en dur dans
 * un composant — toujours utiliser un token de ce fichier.
 */

// ---------------------------------------------------------------------------
// Palette de couleurs
// ---------------------------------------------------------------------------

export const colors = {
  // Couleurs primaires (accent)
  primary: '#3b82f6',        // Bleu principal
  primaryDark: '#1e40af',    // Bleu foncé (titres, badges)
  primaryLight: '#dbeafe',   // Bleu très clair (fonds légers)

  // Tons neutres (texte)
  textDark: '#0f172a',       // Quasi-noir (titres principaux)
  textBase: '#1e293b',       // Noir doux (texte courant)
  textBody: '#334155',       // Gris foncé (paragraphes)
  textMuted: '#475569',      // Gris moyen (sous-titres, labels)
  textSubtle: '#64748b',     // Gris clair (légendes, meta)
  textPlaceholder: '#94a3b8',// Gris très clair (placeholders)

  // Tons neutres (fonds & bordures)
  bgPage: '#ffffff',         // Fond de page
  bgSection: '#f8fafc',      // Fond de bloc de section
  bgCode: '#f1f5f9',         // Fond de bloc de code
  borderLight: '#e2e8f0',    // Bordure légère (séparateurs)
  borderCode: '#cbd5e1',     // Bordure de bloc de code

  // Couleurs sémantiques
  success: '#16a34a',
  warning: '#d97706',
  error: '#dc2626',
  info: '#0284c7',

  // Divers
  white: '#ffffff',
  transparent: 'transparent',
} as const

export type ColorToken = keyof typeof colors

// ---------------------------------------------------------------------------
// Typographie
// ---------------------------------------------------------------------------

export const fontFamilies = {
  base: 'Helvetica',
  bold: 'Helvetica-Bold',
  italic: 'Helvetica-Oblique',
  boldItalic: 'Helvetica-BoldOblique',
  mono: 'Courier',
  monoBold: 'Courier-Bold',
} as const

export const fontSizes = {
  xxs: 6,    // Microtext (labels très petits)
  xs: 7.5,   // Légendes, meta
  sm: 9,     // Texte compact (sections denses)
  base: 11,  // Texte courant
  md: 12,    // Sous-titres de section
  lg: 14,    // Titres intermédiaires
  xl: 18,    // Titres de chapitre
  xxl: 20,   // Titre principal (couverture)
  hero: 28,  // Très grand titre
} as const

export const lineHeights = {
  tight: 1.3,
  normal: 1.5,
  relaxed: 1.6,
  loose: 1.7,
  spacious: 1.75,
} as const

export const letterSpacings = {
  tight: -0.2,
  normal: 0,
  wide: 0.2,
  wider: 0.3,
  widest: 0.5,
} as const

// ---------------------------------------------------------------------------
// Espacement
// ---------------------------------------------------------------------------

export const spacing = {
  none: 0,
  xxs: 2,
  xs: 4,
  sm: 6,
  md: 8,
  lg: 12,
  xl: 14,
  xxl: 18,
  '3xl': 20,
  '4xl': 24,
  '5xl': 32,
  '6xl': 40,
  '7xl': 48,
  '8xl': 56,
} as const

// ---------------------------------------------------------------------------
// Bordures & rayons
// ---------------------------------------------------------------------------

export const borders = {
  radiusSmall: 2,
  radiusMedium: 4,
  radiusLarge: 8,
  widthThin: 1,
  widthBase: 2,
  widthThick: 3,
  accentWidth: 3,       // Bordure gauche des blocs de section
  accentWidthCompact: 2,// Idem pour la variante compacte
} as const

// ---------------------------------------------------------------------------
// Dimensions
// ---------------------------------------------------------------------------

export const dimensions = {
  // Icônes / badges
  badgeSize: 16,
  badgeRadius: 8,

  // Règle sous les titres de chapitre
  chapterRuleWidth: 48,

  // Page PDF (A4)
  pagePaddingH: 56,
  pagePaddingV: 48,
  pagePaddingCompact: 32,
} as const
