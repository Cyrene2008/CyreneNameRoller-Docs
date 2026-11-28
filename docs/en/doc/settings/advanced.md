---
title: Lists, storage and backups
---

# Lists, storage and backups

## Move one class

Export the roster as CSV or JSON in list management. To preserve member identities and group links, keep the full application export and import it on the target device. Try a small test list and check its member count and groups first: a plain text file with one name per line is not an exported CSV. Prize lists also use CSV/JSON, but belong in prize management rather than student lists.

## Back up or restore everything

1. Open **Settings → Data** and set a data-operation password. Full export, import and clear actions require it.
2. On the source device, export the data and copy the backup somewhere safe. If the destination already holds data, export that data before restoring.
3. Choose **Import** on the destination and check the warning before confirming. A full restore replaces the current dataset rather than appending to it. Check the active roster, groups, past draws and prize stock afterwards.

Tauri stores its data in `data/cyrene-data.cyrene` under the program’s installation directory. The web app uses browser storage for the current site. The two do not sync automatically. Clearing site data, changing browser profiles or switching domains can make a roster disappear from view. Use the export steps above before moving devices. See [how the two editions store rosters](/en/doc/technology/).

## Extensions and records

Use plugin management to install, enable or disable `.cnrp` packages. Custom modes ask the host to draw; a plugin can read permitted snapshots but cannot specify a winner or rewrite past records. Prize inventory is separate from classroom draw history. See the [official plugin template](https://github.com/Cyrene2008/CyreneNameRoller-Plugin-Template) for permission and example details.
