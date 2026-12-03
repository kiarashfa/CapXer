// What this app saves to the cloud and how a cloud copy is merged in: the save file
// (src/storage). Loaded on demand with the cloud code.

import { FLUSH_EVENT, REPLACED_EVENT } from '../../storage/events.ts';
import { parseFile } from '../../storage/file.ts';
import type { SaveFile } from '../../storage/schema.ts';
import { readSave, writeSave } from '../../storage/store.ts';
import { mergeSync, type SyncChanges } from '../../storage/sync.ts';
import { CloudError } from './errors.ts';
import { cloudState, unsaved } from './state.ts';
import type { CloudAdapter } from './types.ts';

const serialize = (file: SaveFile) => `${JSON.stringify(file, null, 2)}\n`;

export const adapter: CloudAdapter<SyncChanges> = {
  flush() {
    dispatchEvent(new CustomEvent(FLUSH_EVENT));
  },
  exportText() {
    const current = readSave();
    return current ? serialize(current) : null;
  },
  importText(text) {
    const parsed = parseFile(text);
    if (!parsed.ok) throw new CloudError('unreadable', { params: { reason: parsed.reason } });
    const s = cloudState();
    const hadNew = unsaved(s) || !s?.savedAt;
    // Read, merge and write in one synchronous step, so no change made meanwhile is lost.
    const mine = readSave();
    const merged = mergeSync(mine, parsed.file);
    const written = writeSave(merged.file, mine);
    if (!written) throw new CloudError('storage');
    dispatchEvent(new CustomEvent(REPLACED_EVENT));
    return { imported: merged.changes, localAhead: hadNew };
  },
};
