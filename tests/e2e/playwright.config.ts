import site from './site.config.ts';
import { defineE2E } from './standards/config.ts';

// Chromium's built-in fake webcam (a moving test pattern), allowed without a prompt.
const fakeCamera = {
  permissions: ['camera'],
  launchOptions: { args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] },
};

export default defineE2E(site, {
  // desktop and phone Chrome always; mobile WebKit (the stand-in for iOS Safari, there is no real
  // iPhone to test on) when E2E_BROWSERS=mobile-webkit, which CI sets.
  mobile: true,
  fullyParallel: true,
  engines: ['mobile-webkit'],
  // The fake-webcam tests draw with software WebGL; many browsers at once starve each other
  // and time out on a many-core machine. CI keeps Playwright's default.
  workers: 3,
  // Real Chrome sometimes starts without its fake camera (the page then says "No camera found"), about
  // one run in five when several browsers start together; bundled Chromium was steadier. Retry those.
  retries: 2,
  // The site's service worker would sit between the page and request stubs; pwa.spec.ts allows it.
  use: { serviceWorkers: 'block' },
  chromeUse: fakeCamera,
});
