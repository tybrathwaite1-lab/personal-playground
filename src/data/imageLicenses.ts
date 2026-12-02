/**
 * The approved open-licence policy for editorial images: the only licences an image may carry,
 * for the registry (src/data/images.ts) and for anything that references it (discovery records,
 * src/discovery/validate.ts). One definition, so they can't drift apart. Changing this list is a
 * policy decision, not a code change.
 */
export const PERMITTED_IMAGE_LICENSES = ['CC0', 'Public domain', 'CC BY 2.0', 'CC BY 3.0', 'CC BY 4.0', 'CC BY-SA 2.0', 'CC BY-SA 3.0', 'CC BY-SA 4.0'] as const;
export type ImageLicense = (typeof PERMITTED_IMAGE_LICENSES)[number];
export const isPermittedImageLicense = (v: unknown): v is ImageLicense => typeof v === 'string' && (PERMITTED_IMAGE_LICENSES as readonly string[]).includes(v);

/** The deed for each licence (or the Commons public-domain help page), linked from every caption. */
export const LICENSE_URLS: Record<ImageLicense, string> = {
  CC0: 'https://creativecommons.org/publicdomain/zero/1.0/',
  'Public domain': 'https://commons.wikimedia.org/wiki/Help:Public_domain',
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
  'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/',
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/',
  'CC BY-SA 2.0': 'https://creativecommons.org/licenses/by-sa/2.0/',
  'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
};
