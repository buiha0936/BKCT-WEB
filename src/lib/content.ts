import fs from "fs";
import path from "path";

export interface ContentArticle {
  id: string;
  slug: string;
  titleVi: string;
  titleEn: string;
  tagVi: string;
  tagEn: string;
  author: string;
  date: string;
  summaryVi: string;
  summaryEn: string;
  bodyVi: string;
  bodyEn: string;
  image?: string;
}

export interface SiteContent {
  home: ContentArticle[];
  news: ContentArticle[];
  products: {
    ct: ContentArticle[];
    imaging: ContentArticle[];
    detector: ContentArticle[];
    industrial: ContentArticle[];
    training: ContentArticle[];
  };
  about: {
    profile: ContentArticle[];
    factory: ContentArticle[];
    certificate: ContentArticle[];
  };
}

const CONTENT_ROOT = path.join(process.cwd(), "content");

function parseFrontmatter(raw: string): {
  meta: Record<string, string>;
  body: string;
} {
  const normalized = raw.replace(/\r\n/g, "\n").trim();
  if (!normalized.startsWith("---\n")) {
    return { meta: {}, body: normalized };
  }

  const endIdx = normalized.indexOf("\n---\n", 4);
  if (endIdx === -1) {
    return { meta: {}, body: normalized };
  }

  const headerBlock = normalized.slice(4, endIdx);
  const body = normalized.slice(endIdx + 5).trim();
  const meta: Record<string, string> = {};

  for (const line of headerBlock.split("\n")) {
    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    let val = line.slice(colonIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (key) meta[key] = val;
  }

  return { meta, body };
}

function extractFallbackTitleAndSummary(
  body: string,
  filename: string
): { title: string; summary: string; cleanedBody: string } {
  const lines = body.split("\n");
  let title = filename.replace(/\.(md|txt)$/i, "").replace(/[-_]+/g, " ");
  let startIndex = 0;

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (!trimmed) continue;
    if (trimmed.startsWith("# ")) {
      title = trimmed.slice(2).trim();
      startIndex = i + 1;
    }
    break;
  }

  const remaining = lines.slice(startIndex).join("\n").trim();
  const firstParagraph =
    remaining
      .split(/\n\s*\n/)
      .map((p) => p.replace(/[#>*`\-]/g, "").trim())
      .find((p) => p.length > 0) || "";

  const summary =
    firstParagraph.length > 180
      ? firstParagraph.slice(0, 177).trim() + "..."
      : firstParagraph;

  return { title, summary, cleanedBody: remaining || body };
}

export function readFolderArticles(
  relativeFolder: string,
  defaultTagVi: string,
  defaultTagEn: string
): ContentArticle[] {
  const folderPath = path.join(CONTENT_ROOT, relativeFolder);
  if (!fs.existsSync(folderPath)) {
    return [];
  }

  const entries = fs.readdirSync(folderPath, { withFileTypes: true });
  const articles: ContentArticle[] = [];

  for (const entry of entries) {
    if (!entry.isFile()) continue;
    const name = entry.name;
    if (
      name.startsWith(".") ||
      name.startsWith("_") ||
      name.toLowerCase() === "readme.md"
    ) {
      continue;
    }
    if (!/\.(md|txt)$/i.test(name)) continue;

    const fullPath = path.join(folderPath, name);
    const raw = fs.readFileSync(fullPath, "utf8");
    const stat = fs.statSync(fullPath);
    const { meta, body } = parseFrontmatter(raw);
    const fallback = extractFallbackTitleAndSummary(body, name);

    const slug = name.replace(/\.(md|txt)$/i, "");
    const fallbackDate = stat.mtime.toISOString().slice(0, 10);

    const titleVi = meta.title || fallback.title;
    const titleEn = meta.titleEn || titleVi;
    const summaryVi = meta.summary || fallback.summary;
    const summaryEn = meta.summaryEn || summaryVi;
    const author = meta.author || "BKCT Co";

    const enSplit = fallback.cleanedBody.split(/\n\s*<!--\s*en\s*-->\s*\n/i);
    const bodyVi = enSplit[0].trim();
    const bodyEn =
      enSplit.length > 1 ? enSplit.slice(1).join("\n\n").trim() : meta.bodyEn || bodyVi;

    articles.push({
      id: `${relativeFolder}/${slug}`,
      slug,
      titleVi,
      titleEn,
      tagVi: meta.tag || defaultTagVi,
      tagEn: meta.tagEn || defaultTagEn,
      author,
      date: meta.date || fallbackDate,
      summaryVi,
      summaryEn,
      bodyVi,
      bodyEn,
      image: meta.image || undefined,
    });
  }

  return articles.sort((a, b) => b.date.localeCompare(a.date));
}

export function loadAllSiteContent(): SiteContent {
  return {
    home: readFolderArticles("home", "Thông báo", "Highlight"),
    news: readFolderArticles("tin-tuc", "Tin tức", "News"),
    products: {
      ct: readFolderArticles(
        "san-pham/thiet-bi-chup-hinh-cat-lop-ct",
        "Thiết bị CT",
        "CT Systems"
      ),
      imaging: readFolderArticles(
        "san-pham/thiet-bi-chup-anh-buc-xa",
        "Chụp ảnh bức xạ",
        "Radiation Imaging"
      ),
      detector: readFolderArticles(
        "san-pham/dau-do-buc-xa",
        "Đầu dò bức xạ",
        "Detectors"
      ),
      industrial: readFolderArticles(
        "san-pham/thiet-bi-do-luong-dieu-khien-buc-xa",
        "Đo lường công nghiệp",
        "Industrial Control"
      ),
      training: readFolderArticles(
        "san-pham/thiet-bi-dao-tao-va-nghien-cuu",
        "Đào tạo và Nghiên cứu",
        "Training and Research"
      ),
    },
    about: {
      profile: readFolderArticles(
        "ve-bkct/company-profile",
        "Company Profile",
        "Company Profile"
      ),
      factory: readFolderArticles("ve-bkct/factory", "Factory", "Factory"),
      certificate: readFolderArticles(
        "ve-bkct/certificate",
        "Certificate",
        "Certificate"
      ),
    },
  };
}
