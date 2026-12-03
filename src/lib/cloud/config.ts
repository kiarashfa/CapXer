// Cloud save settings of this app. The cloud code itself is shared (types.ts, engine.ts, ...).
// Keep this file small: pages that only show the dot import it. Never rename the file or the
// keys: visitors who connected a cloud already have saves and settings under these names.

import { SAVE_EVENT } from '../../storage/events.ts';
import { SAVE_KEY } from '../../storage/schema.ts';
import { savedHead } from '../../user/local.ts';
import { url } from '../url.ts';
import type { CloudConfig } from './types.ts';

export const cloudConfig: CloudConfig = {
  fileName: 'capxer-save.json',
  // The save file itself is the changed marker: its savedAt says when the data last changed.
  keys: { cloud: 'capxer.cloud', changed: SAVE_KEY, pkce: 'capxer.dropboxPkce' },
  events: { cloud: 'capxer:cloud', changed: SAVE_EVENT },
  googleClientId: import.meta.env.PUBLIC_GOOGLE_CLIENT_ID ?? '',
  dropboxAppKey: import.meta.env.PUBLIC_DROPBOX_APP_KEY ?? '',
  redirectUri: () => new URL(url('user'), location.origin).href,
  changedAt: () => Date.parse(savedHead().savedAt ?? '') || 0,
};
