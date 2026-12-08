import { addAPIProvider, addCollection } from '@iconify/vue';
import mdi from '@iconify/json/json/mdi.json';

/** Setup the iconify offline */
export function setupIconifyOffline() {
  // Server menu icons use MDI and must render without the public Iconify API.
  addCollection(mdi);

  const { VITE_ICONIFY_URL } = import.meta.env;

  if (VITE_ICONIFY_URL) {
    addAPIProvider('', { resources: [VITE_ICONIFY_URL] });
  }
}
