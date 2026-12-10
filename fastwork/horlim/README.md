# Horlim Factory Operations — installable app (PWA)

This folder turns the Apps Script web app into an app that can be installed on phones and computers. It holds no data and no business logic: everything runs in Apps Script and is saved in the Google Sheet.

- `index.html` opens the web app (`APP_URL` near the top of the script) full-screen, with a splash screen, an install popup and an offline screen.
- `manifest.json` holds the app name, colours, start page and icons.
- `sw.js` keeps this shell and the icons on the device. It never stores factory data or Google responses.
- `icons/` holds the 192 and 512 px icons (normal and maskable), the Apple touch icon (180 px) and the favicons.

## Publish

1. In Apps Script, deploy the web app with **Execute as: Me** and **Who has access: Anyone**. Google's sign-in page cannot appear inside another site, so "Anyone with a Google account" does not work in a PWA. The app's own username + password still protects everything.
2. Upload this folder as it is to an HTTPS static host, such as GitHub Pages, Netlify, Cloudflare Pages or Firebase Hosting.
3. Open the address on a phone:
   - **Android / Chrome:** tap **Install app**.
   - **iPhone:** in Safari, tap **Share**, then **Add to Home Screen**.
4. Recommended: in `Code.gs`, set `PROJECT_CONFIG.ALLOWED_FRAME_ORIGINS` to this site's origin, for example `['https://horlim.github.io']`, then deploy a new version. Other sites can then no longer show the app in a frame.

After changing any file here, raise `VERSION` in `sw.js` so installed copies update.

Full details are in section 7B of the main README.
