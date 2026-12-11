// Tells Bing and other IndexNow search engines that pages have changed, so they
// are recrawled sooner. Google does not use IndexNow. Run after a deploy:
//   npm run indexnow

const SITE = "https://www.sitechs.co";
// Not a secret: public/<key>.txt proves the request comes from the site owner.
const KEY = "184e64ab17df43cc8d3e5294eb39ae1d";
const keyLocation = `${SITE}/${KEY}.txt`;

if (!(await fetch(keyLocation)).ok) {
  console.error("The key file is not live yet. Deploy first, then run this again.");
  process.exit(1);
}

const sitemap = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation, urlList }),
});

// 200 or 202 means the list was accepted.
console.log(`IndexNow replied ${response.status} for ${urlList.length} pages.`);
process.exit(response.ok ? 0 : 1);
