# remove(short)

A Chrome extension that takes YouTube Shorts off youtube.com. It is a manifest, one stylesheet and an 18-line script. You load it from a folder on your own disk, it asks for no permissions, and it sends nothing.

![The icon: a pair of shorts with a remove badge](no-shorts/icons/128.png)

It was written for a YouTube Premium account, to hide Shorts without giving more data to another extension.

What it does:

- Hides the Shorts shelf on Home, Subscriptions, search results, watch pages and History
- Hides a Short that sits among normal videos in a grid or a list
- Hides the Shorts entry in the side menu, the Shorts tab on channel and hashtag pages, and the Shorts filter chip on search and History
- Opens a Short in the normal player: `/shorts/<id>` becomes `/watch?v=<id>`, whether it was opened by its address or by a click
- Sends the bare `/shorts` feed to Home

What it does not do:

- It asks for no permissions. The manifest has one content script entry, for `https://www.youtube.com/*`
- It sends nothing. Neither file holds a request or an outside address
- It keeps nothing. No storage, no cookie, no options, no background worker
- It does not cover m.youtube.com, players embedded on other sites, or the phone and TV apps
- It finds three things by the English word Shorts: the menu entry, the tab and the chip

## Use

1. Download or clone this repository to a folder that stays where it is. Chrome reads the extension from that folder each time it starts.
2. Open `chrome://extensions` and turn on Developer mode. It has to stay on.
3. Click Load unpacked and pick the `no-shorts` folder.
4. Reload any YouTube tab that was already open.

After a change to a file, click the reload arrow on the extension's card and reload the tab.

## Checked

It runs as an unpacked extension in Chrome 158 on macOS. The counts are links to Shorts drawn on a signed-out page on 2026-12-04, in Chrome 155, plain and with the two files in the page:

| Page | Plain | With the files |
|---|---|---|
| Search results | 60 | 0 |
| A channel's Shorts tab | 288 | 0 |
| A hashtag page | 200 | 0 |
| Watch page sidebar | 12 | 0 |

MIT License, see LICENSE. Not affiliated with YouTube or Google.
