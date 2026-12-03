import { describe, expect, test } from "bun:test";
import { allCompaniesList, normalizeCompany, normalizeList, normalizeSite, normalizeUpdate } from "./model/normalizers";
import { ribbonY } from "./company/flow-layout";

describe("gloom-buildout model", () => {
  test("normalizes lists, companies, sites, and updates safely", () => {
    const all = allCompaniesList();
    expect(all.slug).toBe("all");

    const list = normalizeList({ slug: "ai-power", name: "AI Power", companyCount: 12 });
    expect(list.slug).toBe("ai-power");
    expect(list.name).toBe("AI Power");

    const company = normalizeCompany({ id: "c1", slug: "nvda", name: "NVIDIA", ticker: "NVDA", marketCap: 3_000_000_000_000 });
    expect(company.name).toBe("NVIDIA");
    expect(company.ticker).toBe("NVDA");

    const site = normalizeSite({ id: "s1", name: "Abilene Campus", state: "TX", country: "US", capacityMw: 200 });
    expect(site.name).toBe("Abilene Campus");

    const update = normalizeUpdate({ id: "u1", headline: "New 200MW campus announced", publishedAt: "2026-11-01T00:00:00Z" });
    expect(update.headline).toBe("New 200MW campus announced");
  });

  test("interpolates smoothstep ribbon coordinates at endpoints and midpoint", () => {
    const r = { x0: 10, y0: 2, x1: 30, y1: 12 };
    expect(ribbonY(r, 10)).toBe(2);
    expect(ribbonY(r, 20)).toBe(7);
    expect(ribbonY(r, 30)).toBe(12);
  });
});
