/*
 * Agents with an illustrated, animated character instead of a pixel pal.
 *
 * Each is one horizontal strip of equally sized frames. A strip rather than an
 * animated image because the home wall paints into a canvas texture, and a
 * canvas can only ever draw the first frame of an animated WebP or GIF.
 *
 * Any agent not listed here keeps its sprite from pixelPals.js.
 */
export const MASCOTS = {
  // Midd Kid typing at his laptop: the MiddApp animation, at the app's timing.
  kidd: {
    src: '/assets/pals/kidd-typing.webp',
    frames: 6,
    frameMs: 160,
    width: 299,
    height: 320,
  },
};

// The same characters leaning on the top edge of their card (Agents page).
export const PERCHED_MASCOTS = {
  // Midd Kid resting on his mitts and blinking: the MiddApp idle animation.
  kidd: {
    src: '/assets/pals/kidd-idle.webp',
    frames: 4,
    frameMs: 700,
    width: 264,
    height: 320,
  },
};
