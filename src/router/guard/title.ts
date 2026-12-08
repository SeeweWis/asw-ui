import type { Router } from 'vue-router';
import { useAppStore } from '@/store/modules/app';

export function createDocumentTitleGuard(router: Router) {
  router.afterEach(() => {
    useAppStore().updateDocumentTitleByLocale();
  });
}
