const fs = require("node:fs");
const path = require("node:path");

const SITE_URL = "https://www.toeitokushukouzai.com";

// ページディレクトリからURLを生成
function getPages(dir, basePath = "") {
  const pages = [];
  const items = fs.readdirSync(dir);

  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      // サブディレクトリを再帰的に処理
      pages.push(...getPages(fullPath, `${basePath}/${item}`));
    } else if (item.endsWith(".tsx") || item.endsWith(".ts")) {
      // _app.tsx, _document.tsx などは除外
      if (item.startsWith("_")) continue;
      // [slug].tsx などの動的ルートは除外
      if (item.includes("[")) continue;

      if (item === "index.tsx" || item === "index.ts") {
        pages.push(basePath || "/");
      } else {
        const pageName = item.replace(/\.(tsx|ts)$/, "");
        pages.push(`${basePath}/${pageName}`);
      }
    }
  }

  return pages;
}

function generateSitemap() {
  const pagesDir = path.join(__dirname, "..", "src", "pages");
  const pages = getPages(pagesDir);
  const today = new Date().toISOString().split("T")[0];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (page) => `  <url>
    <loc>${SITE_URL}${page}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${page === "/" ? "1.0" : "0.8"}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>`;

  const outputPath = path.join(__dirname, "..", "public", "sitemap.xml");
  fs.writeFileSync(outputPath, sitemap, "utf-8");
  console.log(`✅ Sitemap generated: ${outputPath}`);
  console.log(`📄 Pages included: ${pages.length}`);
  pages.forEach((page) => {
    console.log(`   - ${SITE_URL}${page}`);
  });
}

generateSitemap();
