// Cloud problems in this site's own words: its error table (i18n/en.ts) instead of the core's
// default English text.

import { t } from '../../i18n/en.ts';
import { CloudError } from './errors.ts';

export function cloudText(error: unknown): string {
  const E = t.user.errors;
  if (!(error instanceof CloudError)) return E.generic;
  const p = error.params;
  const where = String(p['where'] ?? '');
  switch (error.code) {
    case 'gisStart':
      return E.googleStart;
    case 'gisLoad':
      return E.googleLoad;
    case 'googleUnfinished':
      return E.googleUnfinished;
    case 'googleScope':
      return E.googleScope;
    case 'popupClosed':
      return E.googleClosed;
    case 'popupBlocked':
      return E.googlePopup;
    case 'googleAgain':
      return E.googleAgain;
    case 'googleClick':
      return E.googleClick;
    case 'dropboxAgain':
      return E.dropboxAgain;
    case 'wrongAccount':
      return E.wrongAccount(String(p['account'] ?? ''));
    case 'http':
      return E.failed(where, Number(p['status']));
    case 'offline':
      return E.offline(where);
    case 'conflict':
      return E.conflict;
    case 'storage':
      return E.storage;
    case 'denied':
      return E.dropboxDenied;
    case 'dropboxUnfinished':
      return E.dropboxUnfinished;
    case 'foreign':
      return E.dropboxForeign;
    case 'expired':
      return E.expired;
    case 'unreadable':
      return p['reason'] === 'newer' ? E.newer : E.unreadable(where, String(p['file'] ?? ''));
    default:
      return E.generic;
  }
}
