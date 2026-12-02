import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const srcDir = path.join(rootDir, 'src');

console.log('=== PORTFOLIO V5 VERIFICATION SUITE ===');

function walk(dir, skipDirs = new Set()) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skipDirs.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p, skipDirs));
    else out.push(p);
  }
  return out;
}

const indexHtmlPath = path.join(distDir, 'index.html');
assert.ok(fs.existsSync(indexHtmlPath), 'Missing dist/index.html — run npm run build first');
const html = fs.readFileSync(indexHtmlPath, 'utf8');

// ---------------------------------------------------------------------------
// 1. Global Privacy, Branding, Contact, Hardware & Accuracy Audit (src + dist)
// ---------------------------------------------------------------------------
const forbiddenSurname = new RegExp('shar' + 'ma', 'i');
const forbiddenEmail = new RegExp('contact@' + 'bhavishya\\.dev', 'i');
const forbiddenPlaceholder = new RegExp('bhavishya-' + 'placeholder', 'i');

for (const file of walk(rootDir, new Set(['node_modules', 'dist', '.astro', 'portfolio evidence SS']))) {
  if (path.resolve(file) === path.resolve(fileURLToPath(import.meta.url))) continue;
  if (/\.(ts|astro|mjs|json|css|html|txt|md|svg|yml)$/.test(file)) {
    const content = fs.readFileSync(file, 'utf8');
    const srcWithoutConfirmedHandles = content
      .replace(/bhavishyasharma6@gmail\.com/gi, '')
      .replace(/github\.com\/bhavishyasharma6-a11y/gi, '');
    assert.ok(!forbiddenSurname.test(srcWithoutConfirmedHandles), `Forbidden surname in source: ${file}`);
    assert.ok(!forbiddenEmail.test(content), `Forbidden email in source: ${file}`);
    assert.ok(!forbiddenPlaceholder.test(content), `Forbidden placeholder in source: ${file}`);
  }
}

assert.ok(
  !fs.existsSync(path.join(distDir, 'portfolio evidence SS')),
  'Original "portfolio evidence SS" folder must NOT exist in dist/'
);

const distAllFiles = walk(distDir);
const distTextFiles = distAllFiles.filter((f) =>
  /\.(html|js|css|mjs|json|txt|xml|svg)$/i.test(f)
);
assert.ok(distTextFiles.length >= 7, `Expected built files in dist/, found ${distTextFiles.length}`);

const forbiddenHardwarePatterns = [
  /GigaHub/i,
  /GT-AC5300/i,
  /i5-8265U/i,
  /9\.2\.28/,
  /HP\s+laptop/i,
  /\b16\s*GB\b/i,
  /USW\s*Lite/i,
  /\bU6\+/
];

const ipv4Regex = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/;
const ipv6Regex =
  /(?:^|[^0-9A-Fa-f:])(?:(?:[0-9A-Fa-f]{1,4}:){3,7}[0-9A-Fa-f]{1,4}|(?:fe80|fc00|fd[0-9a-f]{2}|2001)::[0-9A-Fa-f:]*|::ffff:(?:\d{1,3}\.){3}\d{1,3})(?=$|[^0-9A-Fa-f:])/i;
const macRegex = /\b(?:[0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}\b/;

for (const file of distTextFiles) {
  const rel = path.relative(distDir, file);
  const content = fs.readFileSync(file, 'utf8');

  // Ensure display name stays "Bhavishya" only (excluding confirmed email/GitHub handle bhavishyasharma6)
  const contentWithoutConfirmedHandles = content
    .replace(/bhavishyasharma6@gmail\.com/gi, '')
    .replace(/github\.com\/bhavishyasharma6-a11y/gi, '');
  assert.ok(!forbiddenSurname.test(contentWithoutConfirmedHandles), `Forbidden surname in display text: ${rel}`);
  assert.ok(!forbiddenEmail.test(content), `Forbidden email leaked into dist: ${rel}`);
  assert.ok(!forbiddenPlaceholder.test(content), `Forbidden placeholder leaked into dist: ${rel}`);
  assert.ok(!/root@pam/i.test(content), `Forbidden credential root@pam leaked into dist: ${rel}`);
  assert.ok(!/CNET-\d{4}/i.test(content), `Course code leaked into dist: ${rel}`);
  assert.ok(!/portfolio evidence SS/i.test(content), `Private evidence path leaked into dist: ${rel}`);
  assert.ok(
    !/draftCaseStudies|draftTopologies|\bLAB-01\b|\bACAD-01\b/.test(content),
    `Private projectDrafts leaked into dist: ${rel}`
  );

  for (const rx of forbiddenHardwarePatterns) {
    assert.ok(!rx.test(content), `Forbidden hardware spec/model/version (${rx}) leaked into dist: ${rel}`);
  }

  assert.ok(!ipv4Regex.test(content), `IPv4 address leaked into dist (${rel}): ${content.match(ipv4Regex)?.[0]}`);
  assert.ok(!ipv6Regex.test(content), `IPv6 address leaked into dist (${rel}): ${content.match(ipv6Regex)?.[0]}`);
  assert.ok(!macRegex.test(content), `MAC address leaked into dist (${rel}): ${content.match(macRegex)?.[0]}`);

  if (file.endsWith('.html')) {
    // Only confirmed resume PDF download link is allowed
    const downloadMatches = [...content.matchAll(/href="([^"]+)"[^>]*\sdownload(?:\s|>|=)/gi)];
    for (const m of downloadMatches) {
      assert.equal(m[1], '/resume/Bhavishya-Resume.pdf', `Unexpected download href in ${rel}: ${m[1]}`);
    }
  }
}

// Verify confirmed contact & resume links on homepage & secure external link attributes
assert.ok(html.includes('href="mailto:bhavishyasharma6@gmail.com"'), 'Missing confirmed mailto link');
assert.ok(
  html.includes('href="https://www.linkedin.com/in/bhavishya1999/" target="_blank" rel="noopener noreferrer"'),
  'Missing secure LinkedIn link'
);
assert.ok(
  html.includes('href="https://github.com/bhavishyasharma6-a11y" target="_blank" rel="noopener noreferrer"'),
  'Missing secure GitHub link'
);
assert.ok(html.includes('href="/resume/Bhavishya-Resume.pdf"'), 'Missing resume download link');
const distResumePath = path.join(distDir, 'resume', 'Bhavishya-Resume.pdf');
assert.ok(fs.existsSync(distResumePath), 'Missing dist/resume/Bhavishya-Resume.pdf');
assert.equal(fs.readFileSync(distResumePath).subarray(0, 4).toString('ascii'), '%PDF', 'Invalid PDF header');

// Verify custom domain CNAME and production canonical/OG metadata
const cnamePath = path.join(distDir, 'CNAME');
assert.ok(fs.existsSync(cnamePath), 'Missing dist/CNAME');
assert.equal(fs.readFileSync(cnamePath, 'utf8').trim(), 'bhavishya-it.dev', 'Invalid CNAME domain');
assert.ok(html.includes('href="https://bhavishya-it.dev/"'), 'Missing canonical URL for bhavishya-it.dev');
assert.ok(html.includes('content="https://bhavishya-it.dev/og-image.png"'), 'Missing OG image URL for bhavishya-it.dev');

// Verify sanitized WebP images contain zero EXIF/XMP/ICCP metadata chunks
const expectedProxmoxImages = [
  'proxmox-datacenter-overview.webp',
  'proxmox-server-summary.webp',
  'unifi-network-container.webp',
  'wazuh-container.webp',
  'adguard-container.webp'
];
for (const imgName of expectedProxmoxImages) {
  const distImgPath = path.join(distDir, 'images', 'proxmox', imgName);
  assert.ok(fs.existsSync(distImgPath), `Missing sanitized image in dist: ${imgName}`);
  const buf = fs.readFileSync(distImgPath);
  assert.equal(buf.toString('ascii', 0, 4), 'RIFF', `Invalid WebP RIFF header: ${imgName}`);
  assert.equal(buf.toString('ascii', 8, 12), 'WEBP', `Invalid WebP signature: ${imgName}`);
  let off = 12;
  while (off + 8 <= buf.length) {
    const chunkId = buf.toString('ascii', off, off + 4);
    const sz = buf.readUInt32LE(off + 4);
    assert.ok(
      chunkId !== 'EXIF' && chunkId !== 'XMP ' && chunkId !== 'ICCP',
      `Forbidden metadata chunk "${chunkId}" in ${imgName}`
    );
    off += 8 + sz + (sz % 2);
  }
}
console.log('[PASS 1/7] Global Privacy, Hardware Sanitization, Contact & WebP Metadata Audit passed.');

// ---------------------------------------------------------------------------
// 2. Navigation, Skip Link, Experience Timeline & Technical Skills
// ---------------------------------------------------------------------------
for (const label of ['Home', 'Projects', 'Experience', 'About', 'Contact']) {
  assert.ok(html.includes(`>${label}<`), `Missing nav item on homepage: ${label}`);
}
assert.ok(html.includes('href="#main-content"') && html.includes('skip-link'), 'Missing accessible skip-to-content link');

for (const expected of [
  'Maritime Fun Group',
  'Network &amp; IT Technician',
  'May 2026',
  'Delta Hotels',
  'Maintenance Engineer',
  'June 2024 – Present',
  'Holland College',
  'Expected Graduation: April 2027',
  'Technical Skills',
  'Networking',
  'Infrastructure &amp; Virtualization',
  'Security &amp; Identity',
  'Cloud &amp; Scripting'
]) {
  assert.ok(
    html.includes(expected) || html.includes(expected.replace(/&amp;/g, '&')),
    `Missing homepage timeline/skills content: ${expected}`
  );
}
assert.ok(!html.includes('August 2026'), 'Maritime Fun Group date must be May 2026 only');
console.log('[PASS 2/7] Navigation, Skip Link, Experience Timeline & Technical Skills verified.');

// ---------------------------------------------------------------------------
// 3. Homepage Simplicity & Scannability
// ---------------------------------------------------------------------------
const visibleText = html
  .replace(/<script[\s\S]*?<\/script>/g, '')
  .replace(/<style[\s\S]*?<\/style>/g, '')
  .replace(/<svg[\s\S]*?<\/svg>/g, '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();
const totalWords = visibleText
  .split(' ')
  .filter((w) => !/^[·→↑—-]+$/.test(w)).length;
assert.ok(totalWords < 550, `Homepage word count (${totalWords}) should be < 550 for fast scannability`);
const heroIntroMatch = html.match(/<p[^>]*class="hero-intro"[^>]*>([\s\S]*?)<\/p>/i);
assert.ok(heroIntroMatch, 'Missing hero-intro paragraph on homepage');
assert.ok(
  !/computer networking technology student/i.test(heroIntroMatch[1]),
  'Hero intro must not repeat the "Computer Networking Technology Student" titleRole'
);
console.log(`[PASS 3/7] Homepage Simplicity verified (${totalWords} visible words, concise non-repetitive hero).`);

// ---------------------------------------------------------------------------
// 4. All 6 Project Pages, Accurate Slugs & Standardized Sections
// ---------------------------------------------------------------------------
const projectSpecs = [
  {
    slug: 'proxmox-homelab-infrastructure',
    title: 'Personal Proxmox Homelab Infrastructure',
    diagramIds: ['proxmox-arch-title', 'proxmox-arch-desc', 'arch-grid'],
    requiredTerms: [
      'Ongoing Project',
      'ISP Gateway',
      'Network Router',
      'Network Switch',
      'Wireless Access Point',
      'Proxmox Server',
      'Proxmox VE',
      'AdGuard Home',
      'UniFi Network',
      'Wazuh',
      'Jellyfin',
      'Docker',
      'AI Docker Host',
      'FreeLLMAPI',
      'PLANNED FUTURE DEVELOPMENT'
    ],
    expectedGalleryCount: 5,
    expectedGalleryFiles: expectedProxmoxImages.map((f) => `/images/proxmox/${f}`)
  },
  {
    slug: 'network-infrastructure-it-operations',
    title: 'Network Infrastructure &amp; IT Operations',
    diagramIds: ['network-arch-title', 'network-arch-desc', 'network-arch-grid'],
    requiredTerms: [
      'Professional Experience &amp; Labs',
      'Conceptual Architecture — Not an Actual Employer Topology',
      'UniFi Managed Switch',
      'UniFi Wireless APs',
      'Point-to-Point Link',
      'POS Terminals',
      'IP Cameras &amp; NVR',
      'VLAN SEGMENTATION',
      'Maritime Fun Group'
    ],
    expectedGalleryCount: 0,
    expectedGalleryFiles: []
  },
  {
    slug: 'wazuh-security-monitoring',
    title: 'Wazuh Security Monitoring',
    diagramIds: ['wazuh-arch-title', 'wazuh-arch-desc', 'wazuh-arch-grid'],
    requiredTerms: [
      'Ongoing Personal Project',
      'Running Wazuh LXC Container',
      'Planned Endpoint Agents',
      'Planned Alert Tuning',
      'Planned Log Correlation',
      'Planned SIEM Dashboards',
      'not an application dashboard',
      'Endpoints are not yet enrolled'
    ],
    expectedGalleryCount: 1,
    expectedGalleryFiles: ['/images/proxmox/wazuh-container.webp']
  },
  {
    slug: 'hyper-v-high-availability-lab',
    title: 'Hyper-V High Availability',
    diagramIds: ['hyperv-arch-title', 'hyperv-arch-desc', 'hyperv-arch-grid'],
    requiredTerms: [
      'Academic Infrastructure Project',
      'Conceptual Academic Lab Architecture',
      'Active Directory',
      'File Share Witness (Quorum)',
      'Hyper-V Host 1',
      'Hyper-V Host 2',
      'LIVE MIGRATION',
      'Shared SAN Storage',
      'Cluster Shared Volumes (CSV)'
    ],
    expectedGalleryCount: 0,
    expectedGalleryFiles: []
  },
  {
    slug: 'identity-and-access-management',
    title: 'Identity &amp; Access Management',
    diagramIds: ['iam-arch-title', 'iam-arch-desc', 'iam-arch-grid'],
    requiredTerms: [
      'Academic Project',
      'Windows Server Active Directory',
      'Users &amp; Groups',
      'Group Policy',
      'Kerberos &amp; LDAP',
      'Python (ldap3)',
      'Microsoft Entra ID',
      'not a production deployment'
    ],
    expectedGalleryCount: 0,
    expectedGalleryFiles: []
  },
  {
    slug: 'planned-hybrid-cloud-infrastructure',
    title: 'Hybrid Cloud Infrastructure',
    diagramIds: ['hybrid-cloud-arch-title', 'hybrid-cloud-arch-desc', 'hybrid-cloud-arch-grid'],
    requiredTerms: [
      'Planned Capstone Project — Not Yet Deployed',
      'Planned Capstone Architecture — Not Yet Deployed',
      'Local Proxmox Infrastructure',
      'Secure Site-to-Site VPN',
      'Cloud Virtual Network',
      'Network Segmentation',
      'Centralized IAM',
      'Monitoring',
      'Infrastructure Automation'
    ],
    expectedGalleryCount: 0,
    expectedGalleryFiles: []
  }
];

assert.ok(
  !fs.existsSync(path.join(distDir, 'projects', 'network-infrastructure-unifi')),
  'Old renamed slug dist/projects/network-infrastructure-unifi must NOT exist'
);

const standardizedHeadings = [
  'Architecture Diagram',
  'Objective',
  'Implementation &amp; Learning Activities',
  'Project Phases',
  'Future Improvements',
  'Technologies Used',
  'Current Status',
  'Evidence &amp; Scope'
];

const seenDiagramIds = new Set();

for (const spec of projectSpecs) {
  const pagePath = path.join(distDir, 'projects', spec.slug, 'index.html');
  assert.ok(fs.existsSync(pagePath), `Missing dedicated project page: ${spec.slug}`);
  const pageHtml = fs.readFileSync(pagePath, 'utf8');

  assert.ok(
    html.includes(`/projects/${spec.slug}`),
    `Homepage must link to /projects/${spec.slug}`
  );
  assert.ok(
    pageHtml.includes(spec.title) || pageHtml.includes(spec.title.replace(/&amp;/g, '&')),
    `Missing expected title "${spec.title}" on ${spec.slug}`
  );
  assert.ok(!pageHtml.includes('Ongoing Experiment'), `Redundant "Ongoing Experiment" label found on ${spec.slug}`);

  for (const heading of standardizedHeadings) {
    assert.ok(
      pageHtml.includes(heading) || pageHtml.includes(heading.replace(/&amp;/g, '&')),
      `Missing standardized section "${heading}" on ${spec.slug}`
    );
  }

  // Verify SVG architecture diagram presence & globally unique IDs
  assert.ok(pageHtml.includes('class="arch-diagram-wrap"'), `Missing architecture diagram wrapper on ${spec.slug}`);
  assert.ok(pageHtml.includes('class="arch-svg"'), `Missing architecture SVG on ${spec.slug}`);
  for (const id of spec.diagramIds) {
    assert.ok(pageHtml.includes(`id="${id}"`), `Missing SVG element id="${id}" on ${spec.slug}`);
    assert.ok(!seenDiagramIds.has(id), `Duplicate SVG element id="${id}" across diagrams`);
    seenDiagramIds.add(id);
  }

  for (const term of spec.requiredTerms) {
    assert.ok(
      pageHtml.includes(term) || pageHtml.includes(term.replace(/&amp;/g, '&')),
      `Missing required content/disclaimer "${term}" on ${spec.slug}`
    );
  }

  // Verify evidence gallery count & zero empty placeholders
  const lightboxTriggers = [...pageHtml.matchAll(/data-lightbox-src="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(
    lightboxTriggers.length,
    spec.expectedGalleryCount,
    `Expected ${spec.expectedGalleryCount} gallery items on ${spec.slug}, found ${lightboxTriggers.length}`
  );

  if (spec.expectedGalleryCount > 0) {
    assert.ok(pageHtml.includes('id="evidence-lightbox"'), `Missing lightbox dialog on ${spec.slug}`);
    assert.ok(pageHtml.includes('Infrastructure Gallery'), `Missing Infrastructure Gallery heading on ${spec.slug}`);
    for (const imgPath of spec.expectedGalleryFiles) {
      assert.ok(
        lightboxTriggers.some((src) => src.endsWith(imgPath)),
        `Missing expected gallery image ${imgPath} on ${spec.slug}`
      );
    }
  } else {
    assert.ok(!pageHtml.includes('evidence-gallery-section'), `Empty gallery section must not render on ${spec.slug}`);
    assert.ok(!pageHtml.includes('evidence-slot-card'), `Empty gallery card must not render on ${spec.slug}`);
    assert.ok(!pageHtml.includes('id="evidence-lightbox"'), `Unused lightbox DOM must not render on ${spec.slug}`);
    assert.ok(!/coming soon|placeholder screenshot/i.test(pageHtml), `Gallery placeholder copy found on ${spec.slug}`);
  }
}
console.log(
  `[PASS 4/7] All 6 Project Pages, Slugs, Standardized Sections, 6 Unique SVG Diagrams (${seenDiagramIds.size} unique IDs) & Conditional Galleries verified.`
);

// ---------------------------------------------------------------------------
// 5. Broken Internal Links & Local Asset Path Audit across ALL dist HTML/CSS
// ---------------------------------------------------------------------------
const distHtmlFiles = distAllFiles.filter((f) => f.endsWith('.html'));
const idSetsByRoute = new Map();

function routeForHtmlFile(filePath) {
  const rel = path.relative(distDir, filePath).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  return '/' + rel.replace(/\/index\.html$/, '/');
}

for (const file of distHtmlFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const ids = new Set([...content.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  idSetsByRoute.set(routeForHtmlFile(file), ids);
}

function resolveLocalAsset(pathname) {
  const clean = decodeURIComponent(pathname).replace(/^\/+/, '');
  if (!clean) return fs.existsSync(path.join(distDir, 'index.html'));
  const direct = path.join(distDir, clean);
  if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return true;
  const asDirIndex = path.join(distDir, clean, 'index.html');
  if (fs.existsSync(asDirIndex) && fs.statSync(asDirIndex).isFile()) return true;
  return false;
}

let checkedLinksCount = 0;
for (const file of distHtmlFiles) {
  const rel = path.relative(distDir, file);
  const currentRoute = routeForHtmlFile(file);
  const content = fs.readFileSync(file, 'utf8');

  // Check href, src, data-lightbox-src, og:image/twitter:image, and inline url(...)
  const attrRefs = [
    ...[...content.matchAll(/\b(?:href|src|data-lightbox-src)="([^"]+)"/g)].map((m) => m[1]),
    ...[...content.matchAll(/<meta[^>]+(?:property="og:image"|name="twitter:image")[^>]+content="([^"]+)"/gi)].map(
      (m) => m[1]
    ),
    ...[...content.matchAll(/url\(['"]?(\/[^'")]+)['"]?\)/g)].map((m) => m[1])
  ];

  for (const ref of attrRefs) {
    if (!ref || /^(?:https?:|data:|javascript:|mailto:|tel:)/i.test(ref)) continue;
    checkedLinksCount++;

    if (ref.startsWith('#')) {
      const targetId = ref.slice(1);
      const ids = idSetsByRoute.get(currentRoute);
      assert.ok(ids && ids.has(targetId), `Broken same-page anchor "${ref}" in ${rel}`);
      continue;
    }

    const [rawPath, rawHash] = ref.split('#');
    const cleanPath = rawPath.split('?')[0];
    assert.ok(resolveLocalAsset(cleanPath), `Broken internal link/asset "${ref}" in ${rel}`);

    if (rawHash) {
      const normalizedRoute = cleanPath === '/' || cleanPath === '' ? '/' : `/${cleanPath.replace(/^\/+|\/+$/g, '')}/`;
      const targetIds = idSetsByRoute.get(normalizedRoute);
      assert.ok(targetIds && targetIds.has(rawHash), `Broken cross-page anchor "${ref}" in ${rel}`);
    }
  }
}
console.log(`[PASS 5/7] Broken Internal Links & Asset Path Audit passed (${checkedLinksCount} references verified).`);

// ---------------------------------------------------------------------------
// 6. Self-Hosted Fonts, Zero External CDNs & Clean Build Output
// ---------------------------------------------------------------------------
for (const f of ['Manrope-Regular.woff2', 'Manrope-Medium.woff2', 'Manrope-SemiBold.woff2', 'Manrope-Bold.woff2', 'OFL.txt']) {
  assert.ok(fs.existsSync(path.join(distDir, 'fonts', f)), `Missing dist/fonts/${f}`);
}
for (const file of distHtmlFiles) {
  const rel = path.relative(distDir, file);
  const content = fs.readFileSync(file, 'utf8');
  assert.ok(!content.includes('cdn.tailwindcss.com'), `No Tailwind CDN allowed in ${rel}`);
  assert.ok(!content.includes('fonts.googleapis.com'), `No external Google Fonts CDN allowed in ${rel}`);
}
console.log('[PASS 6/7] Self-Hosted Fonts & Zero External CDNs verified.');

// ---------------------------------------------------------------------------
// 7. WCAG AA/AAA Contrast Checks (verified against src/styles/global.css tokens)
// ---------------------------------------------------------------------------
const globalCss = fs.readFileSync(path.join(srcDir, 'styles', 'global.css'), 'utf8');

function relLum(hex) {
  const h = hex.replace('#', '');
  const rgb = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const c = rgb.map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function contrast(h1, h2) {
  const l1 = relLum(h1);
  const l2 = relLum(h2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

const pairs = [
  ['Light Primary / Page', '#141614', '#FCFBFA', 7.0],
  ['Light Secondary / Page', '#434743', '#FCFBFA', 7.0],
  ['Light Muted / Page', '#666B65', '#FCFBFA', 4.5],
  ['Light Accent / Page', '#1F4030', '#FCFBFA', 7.0],
  ['Light Accent-Soft Text / Soft BG', '#1B3829', '#E5EFE9', 7.0],
  ['Light Button Text / Accent', '#FCFBFA', '#1F4030', 7.0],
  ['Dark Primary / Page', '#F2F0EB', '#111311', 7.0],
  ['Dark Secondary / Page', '#C2C6C0', '#111311', 7.0],
  ['Dark Muted / Page', '#8E948C', '#111311', 4.5],
  ['Dark Accent / Page', '#8FB89D', '#111311', 7.0],
  ['Dark Accent-Soft Text / Soft BG', '#BDDBC7', '#1E2C23', 7.0],
  ['Dark Button Text / Accent', '#111311', '#8FB89D', 7.0]
];

for (const [label, fg, bg, minRatio] of pairs) {
  assert.ok(globalCss.toUpperCase().includes(fg.toUpperCase()), `Color token ${fg} (${label}) missing from global.css`);
  assert.ok(globalCss.toUpperCase().includes(bg.toUpperCase()), `Color token ${bg} (${label}) missing from global.css`);
  const r = contrast(fg, bg);
  assert.ok(r >= minRatio, `WCAG contrast < ${minRatio} for ${label} (${fg} on ${bg}): ${r.toFixed(2)}`);
}
console.log('[PASS 7/7] WCAG AA/AAA Contrast verified across all Light & Dark theme token pairs.');
console.log('=== ALL V5 CHECKS PASSED ===');
