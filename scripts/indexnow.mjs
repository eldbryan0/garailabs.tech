const HOST = 'www.garailabs.tech';
const KEY = 'garailabs2026indexnow8f4c9a1e7b3d';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const URL_LIST = [
  `https://${HOST}/`,
  `https://${HOST}/projects/campus-market`,
  `https://${HOST}/projects/ksbsa`,
  `https://${HOST}/projects/kova`,
];

async function submitIndexNow() {
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: URL_LIST,
  };

  console.log('[indexnow] submitting URLs to api.indexnow.org:', URL_LIST);

  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  const text = await response.text();
  if (!response.ok) {
    console.error(`[indexnow] HTTP ${response.status}:`, text || response.statusText);
    process.exit(1);
  }

  console.log(`[indexnow] accepted (HTTP ${response.status}) — Bing, Yandex, DuckDuckGo & partner engines notified.`);
}

submitIndexNow().catch((err) => {
  console.error('[indexnow] request failed:', err);
  process.exit(1);
});
