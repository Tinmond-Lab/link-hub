import { describe, it, before } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { platform } from "node:process";

const root = resolve(import.meta.dirname, "..");
const dist = (rel) => resolve(root, "dist", rel);
const read = (rel) => readFileSync(dist(rel), "utf8");

const PAGES = [
  ["index.html", "index.md", "vi"],
  ["commission/index.html", "commission.md", "vi"],
  ["shipping/index.html", "shipping.md", "vi"],
  ["links/index.html", "links.md", "vi"],
  ["products/opi-miniature/index.html", "products/opi-miniature.md", "vi"],
  [
    "products/nghinh-phong-gold/index.html",
    "products/nghinh-phong-gold.md",
    "vi",
  ],
  ["products/ocean-tuna-164/index.html", "products/ocean-tuna-164.md", "vi"],
  [
    "products/tuong-phat-nhu-lai-gold/index.html",
    "products/tuong-phat-nhu-lai-gold.md",
    "vi",
  ],
  ["en/index.html", "en/index.md", "en"],
  ["en/commission/index.html", "en/commission.md", "en"],
  ["en/shipping/index.html", "en/shipping.md", "en"],
  ["en/links/index.html", "en/links.md", "en"],
  [
    "en/products/opi-miniature/index.html",
    "en/products/opi-miniature.md",
    "en",
  ],
  [
    "en/products/nghinh-phong-gold/index.html",
    "en/products/nghinh-phong-gold.md",
    "en",
  ],
  [
    "en/products/ocean-tuna-164/index.html",
    "en/products/ocean-tuna-164.md",
    "en",
  ],
  [
    "en/products/tuong-phat-nhu-lai-gold/index.html",
    "en/products/tuong-phat-nhu-lai-gold.md",
    "en",
  ],
];

const decode = (s) =>
  s
    .replace(/&#38;|&amp;/g, "&")
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&quot;/g, '"');

before(() => {
  execFileSync("npx", ["astro", "build"], {
    cwd: root,
    stdio: "pipe",
    shell: platform === "win32",
  });
});

describe("markdown twins", () => {
  it("exist for every page, no twin for the coming-soon card", () => {
    for (const [, md] of PAGES) assert.ok(existsSync(dist(md)), md);
    assert.ok(!existsSync(dist("products/coming-soon.md")));
  });

  it("every absolute site link resolves to a built file", () => {
    for (const f of ["llms.txt", "llms-full.txt", ...PAGES.map((p) => p[1])]) {
      const links = read(f).match(/https:\/\/timondlab\.com[^\s)<>]*/g) ?? [];
      for (const url of links) {
        const path = url.replace("https://timondlab.com", "");
        const file = path.endsWith("/")
          ? `${path.slice(1)}index.html`
          : path.slice(1);
        assert.ok(existsSync(dist(file)), `${f}: ${url} -> ${file}`);
      }
    }
  });

  it("keeps Vietnamese diacritics and no placeholder strings", () => {
    assert.match(read("index.md"), /sơn tay/);
    for (const [, md] of PAGES) {
      assert.doesNotMatch(read(md), /\b(undefined|null)\b/, md);
    }
  });

  it("English twins do not mention Shopee", () => {
    for (const [, md] of PAGES.filter((p) => p[2] === "en")) {
      assert.doesNotMatch(read(md), /Shopee/, md);
    }
  });

  it("lists locale-appropriate contact channels and quick-order guide", () => {
    const vi = read("commission.md");
    assert.match(vi, /https:\/\/m\.me\/timondlab/);
    assert.match(vi, /https:\/\/zalo\.me\/84856694766/);
    assert.match(vi, /Gửi Email: timondlab@gmail\.com/);
    assert.match(vi, /Để nhận báo giá trong 24h/);

    const en = read("en/commission.md");
    assert.match(en, /https:\/\/m\.me\/timondlab/);
    assert.match(en, /Send an Email: timondlab@gmail\.com/);
    assert.doesNotMatch(en, /zalo\.me/);
    assert.match(en, /To get a quote within 24h/);
  });

  it("removes all software claims across markdown twins", () => {
    for (const f of ["llms.txt", "llms-full.txt", ...PAGES.map((p) => p[1])]) {
      assert.doesNotMatch(
        read(f),
        /phần mềm|Software development|(?<![\d.])500\.000|(?<![\d,])500,000/i,
        f,
      );
    }
  });
});

describe("service prices", () => {
  it("show primary art lines and secondary 3D support in VND (VI) and USD (EN)", () => {
    const vi = read("commission/index.html");
    assert.match(vi, /Từ 650\.000 VND/);
    assert.match(vi, /Từ 1\.500\.000 VND/);
    assert.match(vi, /Từ 2\.500\.000 VND/);
    assert.match(vi, /Hỗ trợ 3D/);
    assert.match(vi, /Từ 300\.000 VND/);
    assert.match(vi, /Đơn tối thiểu từ 200\.000 VND/);

    const en = read("en/commission.md");
    assert.match(en, /From \$45 USD/);
    assert.match(en, /From \$95 USD/);
    assert.match(en, /From \$150 USD/);
    assert.match(en, /### 3D Support/);
    assert.match(en, /From \$20 USD/);
    assert.match(en, /Min\. order \$15 USD/);
    assert.match(en, /International payment supported via PayPal\./);
    assert.doesNotMatch(en, /VND/);
  });

  it("appear on both home pages", () => {
    assert.match(read("index.html"), /Từ 650\.000 VND/);
    assert.match(read("en/index.html"), /From \$45 USD/);
    assert.doesNotMatch(read("en/index.html"), /VND/);
  });

  it("have Service JSON-LD with USD on EN and VND on VI (5 offerings, no software)", () => {
    const enHtml = read("en/commission/index.html");
    const enBlocks = [
      ...enHtml.matchAll(
        /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
      ),
    ].map((m) => JSON.parse(m[1]));
    const enServices = enBlocks.filter((b) => b["@type"] === "Service");
    assert.equal(enServices.length, 5);
    assert.ok(
      enServices.every((s) => s.offers.priceCurrency === "USD"),
      "EN services must use USD",
    );
    const enPrint = enServices.find((s) => s.name === "3D Printing Service");
    assert.equal(enPrint.offers.priceSpecification.minPrice, 15);
    assert.equal(enPrint.offers.priceSpecification.maxPrice, undefined);
    assert.match(enPrint.description, /\. Min\. order \$15 USD$/);
    assert.equal(
      enServices.find((s) => s.name === "Software development"),
      undefined,
    );

    const viHtml = read("commission/index.html");
    const viBlocks = [
      ...viHtml.matchAll(
        /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
      ),
    ].map((m) => JSON.parse(m[1]));
    const viServices = viBlocks.filter((b) => b["@type"] === "Service");
    assert.equal(viServices.length, 5);
    assert.ok(
      viServices.every((s) => s.offers.priceCurrency === "VND"),
      "VI services must use VND",
    );
  });
});

describe("markdown stays in sync with the HTML", () => {
  it("home product names appear in both HTML and markdown", () => {
    for (const [html, md, names] of [
      [
        "index.html",
        "index.md",
        [
          "Chai sơn O.P.I Miniature",
          "Tháp Nghinh Phong 1:64 Gold",
          "Figure Cá Ngừ Đại Dương 1:64",
          "Tượng Phật Như Lai Gold",
        ],
      ],
      [
        "en/index.html",
        "en/index.md",
        [
          "O.P.I Miniature Bottle",
          "Nghinh Phong Tower 1:64 Gold",
          "1:64 Ocean Tuna Figure",
          "Gold-Painted Tathagata Buddha",
        ],
      ],
    ]) {
      const page = decode(read(html));
      const twin = read(md);
      for (const name of names) {
        assert.ok(page.includes(name), `${html}: ${name}`);
        assert.ok(twin.includes(name), `${md}: ${name}`);
      }
    }
  });

  it("commission FAQ questions appear in HTML, markdown and JSON-LD", () => {
    for (const [html, md] of [
      ["commission/index.html", "commission.md"],
      ["en/commission/index.html", "en/commission.md"],
    ]) {
      const page = decode(read(html));
      const twin = read(md);
      const ld = [
        ...read(html).matchAll(
          /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
        ),
      ].map((m) => JSON.parse(m[1]));
      const questions = ld
        .find((b) => b["@type"] === "FAQPage")
        .mainEntity.map((q) => q.name);
      assert.ok(questions.length >= 4, `${html}: found FAQ questions`);
      for (const q of questions) {
        assert.ok(page.includes(q), `${html}: ${q}`);
        assert.ok(twin.includes(q), `${md}: ${q}`);
      }
    }
  });

  it("product pages omit prices and keep lead time and TikTok video link in sync", () => {
    assert.doesNotMatch(read("products/nghinh-phong-gold.md"), /Giá:|Price:/);
    assert.doesNotMatch(read("en/products/opi-miniature.md"), /Giá:|Price:/);
    assert.match(
      read("products/nghinh-phong-gold.md"),
      /Thời gian thực hiện: Báo theo từng đơn/,
    );
    assert.match(
      read("en/products/opi-miniature.md"),
      /Lead time: Quoted per order/,
    );
    assert.match(
      read("en/products/opi-miniature.md"),
      /https:\/\/www\.tiktok\.com\/@timondlab\/video\/7714268066489666824/,
    );
  });
});

describe("discovery", () => {
  it("each page advertises its markdown twin", () => {
    for (const [html, md] of PAGES) {
      const tags =
        read(html).match(/<link[^>]*type="text\/markdown"[^>]*>/g) ?? [];
      assert.equal(tags.length, 1, html);
      assert.match(tags[0], new RegExp(`href="https://timondlab\\.com/${md}"`));
    }
  });

  it("llms.txt indexes every twin once", () => {
    const idx = read("llms.txt");
    assert.match(idx, /^# Timond Lab/);
    assert.match(idx, /^> /m);
    for (const [, md] of PAGES) {
      const n = idx.split(`https://timondlab.com/${md})`).length - 1;
      assert.equal(n, 1, md);
    }
  });

  it("commission pages carry FAQPage JSON-LD matching the visible FAQ", () => {
    for (const html of ["commission/index.html", "en/commission/index.html"]) {
      const blocks = [
        ...read(html).matchAll(
          /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
        ),
      ].map((m) => JSON.parse(m[1]));
      const faq = blocks.find((b) => b["@type"] === "FAQPage");
      assert.ok(faq, html);
      const page = decode(read(html));
      for (const q of faq.mainEntity) assert.ok(page.includes(q.name), q.name);
    }
  });

  it("robots.txt names the AI bots and keeps the sitemap", () => {
    const r = read("robots.txt");
    for (const bot of [
      "GPTBot",
      "OAI-SearchBot",
      "ChatGPT-User",
      "ClaudeBot",
      "Claude-SearchBot",
      "Claude-User",
      "PerplexityBot",
      "Google-Extended",
    ]) {
      assert.match(r, new RegExp(`User-agent: ${bot}\\r?\\nAllow: /`));
    }
    assert.match(r, /Sitemap: https:\/\/timondlab\.com\/sitemap-index\.xml/);
  });

  it("_headers serves markdown as UTF-8", () => {
    const h = read("_headers");
    assert.match(
      h,
      /\/\*\.md\r?\n\s+Content-Type: text\/markdown; charset=utf-8/,
    );
    assert.match(
      h,
      /\/llms\.txt\r?\n\s+Content-Type: text\/plain; charset=utf-8/,
    );
  });
});
