'use strict';

const destinationLink = document.getElementById('new-address');
const destination = new URL(destinationLink.href);
destination.search = window.location.search;
destination.hash = window.location.hash;
destinationLink.href = destination.href;

const backupSection = document.getElementById('backup');
const storageKey = 'analystpath.workspace.v1';
let saved = '';
if (backupSection) {
  try {
    saved = window.localStorage.getItem(storageKey);
  } catch {
    // The workspace is unavailable when browser storage access is blocked.
  }
}

if (!saved) {
  window.location.replace(destination.href);
} else {
  const backupError = document.getElementById('backup-error');
  try {
    const workspace = JSON.parse(saved);
    if (workspace?.version !== 1 || !workspace.profile ||
      !['logs', 'applications', 'leads'].every(key => Array.isArray(workspace[key]))) {
      throw new Error('Unrecognised workspace');
    }
    backupSection.hidden = false;
    document.getElementById('download-backup').addEventListener('click', () => {
      const exportedAt = new Date().toISOString();
      const file = new Blob([JSON.stringify({...workspace, exportedAt}, null, 2)], {type: 'application/json'});
      const url = URL.createObjectURL(file);
      const download = document.createElement('a');
      download.href = url;
      download.download = 'analyst-path-backup-' + exportedAt.slice(0, 10) + '.json';
      document.body.append(download);
      download.click();
      download.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  } catch {
    backupError.hidden = false;
  }
}
