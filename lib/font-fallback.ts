type FontFallbackOptions = {
  variable?: string;
  [key: string]: unknown;
};

/**
 * Build-safe replacement for next/font/google.
 * Proposal pages keep their CSS variable API while using
 * deterministic local/system font stacks in production builds.
 */
export function fontFallback(_options: FontFallbackOptions = {}) {
  return { variable: "font-fallback" };
}

export const Cinzel = fontFallback;
export const Inter = fontFallback;
export const Cormorant_Garamond = fontFallback;
export const Montserrat = fontFallback;
export const Libre_Baskerville = fontFallback;
export const Playfair_Display = fontFallback;
export const DM_Sans = fontFallback;
export const Poppins = fontFallback;
export const Work_Sans = fontFallback;
export const Barlow = fontFallback;
export const Barlow_Condensed = fontFallback;
export const Bodoni_Moda = fontFallback;
export const Outfit = fontFallback;
export const Fraunces = fontFallback;
export const Manrope = fontFallback;
export const Raleway = fontFallback;
