const PROJECT_ID = "bharat-business-new";
const SITE = "https://bharat-business.pages.dev";

function xmlEscape(value) {
  return String(value || "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;"
  }[ch]));
}

function pageUrl(path) {
  return SITE + path;
}

async function approvedDocuments(collectionId) {
  const endpoint = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents:runQuery`;
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId }],
        where: {
          fieldFilter: {
            field: { fieldPath: "status" },
            op: "EQUAL",
            value: { stringValue: "approved" }
          }
        },
        limit: 1000
      }
    })
  });

  if (!response.ok) {
    throw new Error(`Firestore query failed for ${collectionId}: ${response.status}`);
  }

  const rows = await response.json();
  return rows
    .filter((row) => row && row.document && row.document.name)
    .map((row) => row.document);
}

function sitemapEntry(loc, lastmod) {
  const date = lastmod ? new Date(lastmod) : null;
  const validDate = date && !Number.isNaN(date.getTime())
    ? date.toISOString().slice(0, 10)
    : "";
  return `<url><loc>${xmlEscape(loc)}</loc>${validDate ? `<lastmod>${validDate}</lastmod>` : ""}</url>`;
}

export async function onRequestGet() {
  const entries = [
    "/",
    "/home.html",
    "/about.html",
    "/contact.html",
    "/privacy-policy.html",
    "/terms.html",
    "/product_marketplace.html",
    "/services_marketplace.html",
    "/all_india_search.html"
  ].map((path) => sitemapEntry(pageUrl(path)));

  try {
    const [businesses, catalogItems] = await Promise.all([
      approvedDocuments("businesses"),
      approvedDocuments("catalogItems")
    ]);

    for (const doc of businesses) {
      const id = doc.name.split("/").pop();
      if (id) {
        entries.push(sitemapEntry(
          pageUrl("/business_profile.html?id=" + encodeURIComponent(id)),
          doc.updateTime || doc.createTime
        ));
      }
    }

    for (const doc of catalogItems) {
      const id = doc.name.split("/").pop();
      const fields = doc.fields || {};
      const itemType = fields.itemType && fields.itemType.stringValue;
      if (!id) continue;

      if (itemType === "product") {
        entries.push(sitemapEntry(
          pageUrl("/product_details.html?id=" + encodeURIComponent(id)),
          doc.updateTime || doc.createTime
        ));
      } else if (itemType === "service") {
        entries.push(sitemapEntry(
          pageUrl("/service_details.html?id=" + encodeURIComponent(id)),
          doc.updateTime || doc.createTime
        ));
      }
    }
  } catch (error) {
    // Keep the core sitemap available even if Firestore is temporarily unavailable.
    console.error("Bharat Business dynamic sitemap:", error);
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</urlset>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=UTF-8",
      "Cache-Control": "public, max-age=300, s-maxage=300"
    }
  });
}
