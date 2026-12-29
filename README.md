# linkpage

Your own link in bio page. Free, no sign-up, no logo to pay to remove.

![The example page on a phone](screenshot.png)

## Set it up

1. Click **Code**, then **Download ZIP**, and unzip it.
2. Open `links.js` in any text editor. Change the name, bio, socials, links and colours.
3. Put your photo and any logos in the folder and write its file name in `links.js`.
4. In `index.html`, change `My links` to your name. That's what shows when someone shares your page.
5. Double-click `index.html` to see it.

## Put it online for free

1. Make a free [Cloudflare](https://dash.cloudflare.com/sign-up) account.
2. Under **Workers & Pages**, create an application, click **Continue to Pages** at the bottom, then **Drag and drop your files** ([Cloudflare's steps](https://developers.cloudflare.com/pages/get-started/direct-upload/#drag-and-drop)).
3. Drag the folder in and deploy. You get a `your-name.pages.dev` address.
4. Paste that address into your Instagram bio.

To change a link later, edit `links.js` and upload the folder again.

## Links that earn you money

Add `ad: true` to any link you earn from. It gets an "Ad" label, and a line appears above your links saying what that means. Check the advertising rules where you live.

## Count clicks (optional)

Make a free [PostHog](https://posthog.com) account and paste your project API key into `links.js`. Each tap shows up as a `link clicked` event with the link's title. It doesn't use cookies. Leave the key empty and nothing is tracked.

## Build it with AI instead

Paste [`PROMPT.txt`](PROMPT.txt) into Claude Code and it will build one from scratch with you.

## Licence

MIT. Do what you like with it.
