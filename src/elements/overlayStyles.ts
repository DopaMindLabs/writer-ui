/** Keep plugin utilities in JS so Tailwind hosts can opt into tailwindcss-animate. */
export const overlayFadeClass =
  'writer-animated data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0';

export const overlayZoomClass =
  `${overlayFadeClass} data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95`;
