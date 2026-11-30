ASHISH VIDEO-STYLE PORTFOLIO — VERCEL IMAGE FIX

The portrait is referenced as ./assets/ashish-portrait.png.
A bundled data-URI fallback is also included in script.js. If the deployed
assets path is missing, the fallback displays the portrait instead.

LOCAL RUN (Termux):
1. Open Termux in this folder.
2. Run: python -m http.server 8080
3. Open http://localhost:8080 in Chrome.

VERCEL:
Deploy the entire folder, with index.html at the project root.
Keep the assets folder alongside index.html. Redeploy after uploading.

The fallback is embedded inside script.js, so it does not depend on an image-hosting
service. If you prefer a remote image URL, replace the img src in index.html with
the direct image URL from your image host.
