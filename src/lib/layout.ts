/** The page has its side panels, with room for the full Move and Rotate column. Sizes as in tailwind.config.js. */
export const RAILS_WITH_HEIGHT =
  '(min-width: 1024px) and (min-height: 501px), (min-width: 768px) and (orientation: landscape) and (min-height: 501px)';

/**
 * A phone held sideways. Too low for stacked pictures, so beside a scan the two sit side by side and fill the page.
 * The width keeps out an upright phone made low by its keyboard.
 */
export const PHONE_ON_SIDE =
  '(orientation: landscape) and (max-height: 500px) and (min-width: 560px) and (pointer: coarse)';

/** A phone held upright, which has the width for one large scan. */
export const PHONE_UPRIGHT = '(orientation: portrait) and (max-width: 599.98px)';

/** A computer window with room for the model, the CT and the MRI side by side once the side panels are closed. */
export const FITS_THREE_PICTURES = '(min-width: 1280px) and (min-height: 501px)';
