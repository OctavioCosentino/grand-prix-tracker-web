import fs from "node:fs";
import path from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { mockBackendApi } from "./fixtures/mock-events";

const VIEWPORTS = [
  { label: "360px", width: 360, height: 800 },
  { label: "768px", width: 768, height: 1024 },
  { label: "1280px", width: 1280, height: 800 },
] as const;

const RESPONSIVE_ROUTES = [
  { slug: "home", path: "/" },
  { slug: "calendar", path: "/calendar" },
  { slug: "login", path: "/login" },
  { slug: "register", path: "/register" },
  { slug: "not-found", path: "/ruta-inexistente-f1-404" },
] as const;

const A11Y_ROUTES = ["/", "/calendar", "/login", "/register"] as const;

const RESULTS_DIR = path.resolve(process.cwd(), "test-results");

test.describe("Responsive (360px / 768px / 1280px) y Accesibilidad (axe-core)", () => {
  test.beforeAll(() => {
    fs.mkdirSync(RESULTS_DIR, { recursive: true });
  });

  for (const vp of VIEWPORTS) {
    for (const route of RESPONSIVE_ROUTES) {
      test(`Responsive ${vp.label} — ${route.path} sin overflow horizontal`, async ({
        page,
      }) => {
        await mockBackendApi(page);
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.goto(route.path, { waitUntil: "networkidle" });

        const metrics = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));

        await page.screenshot({
          path: path.join(
            RESULTS_DIR,
            `responsive-${route.slug}-${vp.width}.png`,
          ),
          fullPage: true,
        });

        expect(
          metrics.scrollWidth,
          `Overflow horizontal detectado en ${route.path} @ ${vp.label}: scrollWidth=${metrics.scrollWidth}, innerWidth=${metrics.innerWidth}`,
        ).toBeLessThanOrEqual(metrics.innerWidth + 2);
      });
    }
  }

  test("Auditoría axe-core (WCAG 2.0/2.1/2.2 A/AA) con 0 violaciones critical", async ({
    page,
  }) => {
    await mockBackendApi(page);
    await page.setViewportSize({ width: 1280, height: 800 });

    const report: {
      generatedAt: string;
      tags: string[];
      routes: Array<{
        route: string;
        totalViolations: number;
        criticalCount: number;
        seriousCount: number;
        moderateCount: number;
        minorCount: number;
        violations: Array<{
          id: string;
          impact: string | null | undefined;
          description: string;
          helpUrl: string;
          nodesCount: number;
        }>;
      }>;
    } = {
      generatedAt: new Date().toISOString(),
      tags: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"],
      routes: [],
    };

    const allCriticalViolations: Array<{
      route: string;
      id: string;
      description: string;
    }> = [];

    for (const routePath of A11Y_ROUTES) {
      await page.goto(routePath, { waitUntil: "networkidle" });

      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();

      const critical = results.violations.filter(
        (v) => v.impact === "critical",
      );
      const serious = results.violations.filter((v) => v.impact === "serious");
      const moderate = results.violations.filter(
        (v) => v.impact === "moderate",
      );
      const minor = results.violations.filter((v) => v.impact === "minor");

      for (const v of critical) {
        allCriticalViolations.push({
          route: routePath,
          id: v.id,
          description: v.description,
        });
      }

      report.routes.push({
        route: routePath,
        totalViolations: results.violations.length,
        criticalCount: critical.length,
        seriousCount: serious.length,
        moderateCount: moderate.length,
        minorCount: minor.length,
        violations: results.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          description: v.description,
          helpUrl: v.helpUrl,
          nodesCount: v.nodes.length,
        })),
      });
    }

    fs.mkdirSync(RESULTS_DIR, { recursive: true });
    fs.writeFileSync(
      path.join(RESULTS_DIR, "axe-a11y-report.json"),
      JSON.stringify(report, null, 2),
      "utf-8",
    );

    expect(
      allCriticalViolations,
      `Se encontraron violaciones critical de accesibilidad: ${JSON.stringify(allCriticalViolations)}`,
    ).toEqual([]);
  });
});
