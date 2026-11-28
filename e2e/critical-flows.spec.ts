import { expect, test } from "@playwright/test";
import { MADRID_EVENT_ID, mockBackendApi } from "./fixtures/mock-events";

test.describe("Flujos Críticos E2E — Grand Prix Tracker Web", () => {
  test.beforeEach(async ({ page }) => {
    await mockBackendApi(page);
  });

  test("1. Portada, navegación hacia /calendar y renderizado estable sin errores de consola críticos", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (err) => pageErrors.push(err.message));

    const response = await page.goto("/");
    expect(response?.status()).toBe(200);

    await expect(page.locator("header, nav").first()).toBeVisible();
    await expect(page.locator("h1").first()).toBeVisible();

    const calendarLink = page.locator('a[href="/calendar"]').first();
    await expect(calendarLink).toBeVisible();
    await calendarLink.click();

    await expect(page).toHaveURL(/\/calendar$/);
    await expect(page.getByText("3 carreras encontradas.")).toBeVisible();
    expect(pageErrors).toEqual([]);
  });

  test("2. Calendario (/calendar): filtros por región, mes, búsqueda y limpieza", async ({
    page,
  }) => {
    await page.goto("/calendar");

    await expect(page.getByText("3 carreras encontradas.")).toBeVisible();
    await expect(page.getByText("Spanish GP")).toBeVisible();
    await expect(page.getByText("Singapore GP")).toBeVisible();
    await expect(page.getByText("São Paulo GP")).toBeVisible();

    // Filtro por región (Europa)
    await page.getByRole("button", { name: "Europa", exact: true }).click();
    await expect(page.getByText("1 carrera encontrada.")).toBeVisible();
    await expect(page.getByText("Spanish GP")).toBeVisible();
    await expect(page.getByText("Singapore GP")).toBeHidden();

    // Restaurar región
    await page.getByRole("button", { name: "Todos", exact: true }).click();
    await expect(page.getByText("3 carreras encontradas.")).toBeVisible();

    // Filtro por mes (OCT -> Singapore GP)
    await page.getByRole("button", { name: "OCT", exact: true }).click();
    await expect(page.getByText("1 carrera encontrada.")).toBeVisible();
    await expect(page.getByText("Singapore GP")).toBeVisible();

    // Limpiar mes
    await page.getByRole("button", { name: "Limpiar", exact: true }).click();
    await expect(page.getByText("3 carreras encontradas.")).toBeVisible();

    // Búsqueda de texto ("Madrid")
    const searchInput = page.getByPlaceholder("Buscar circuito o carrera...");
    await searchInput.fill("Madrid");
    await expect(page.getByText("1 carrera encontrada.")).toBeVisible();
    await expect(page.getByText("Spanish GP")).toBeVisible();

    // Búsqueda sin resultados y botón "Limpiar filtros"
    await searchInput.fill("CircuitoInexistente999");
    await expect(page.getByText("NO HAY CARRERAS EN ESTE SECTOR")).toBeVisible();
    await page.getByRole("button", { name: "Limpiar filtros" }).click();
    await expect(page.getByText("3 carreras encontradas.")).toBeVisible();
  });

  test("3. Ficha de Gran Premio (/races/[id]): circuito, datos técnicos y CTA de reserva", async ({
    page,
  }) => {
    await page.goto(`/races/${MADRID_EVENT_ID}`);

    await expect(page.getByRole("heading", { name: /Spanish GP/i })).toBeVisible();
    await expect(page.getByText("Circuito de IFEMA Madrid").first()).toBeVisible();
    await expect(page.getByText(/5\.47/).first()).toBeVisible();
    await expect(page.getByText("1:18.420").first()).toBeVisible();
    await expect(
      page.getByRole("button", { name: /Inicia sesión para reservar/i }),
    ).toBeVisible();
  });

  test("4. Registro (/register): encabezado, Google deshabilitado y 4 reglas de contraseña", async ({
    page,
  }) => {
    await page.goto("/register");

    await expect(
      page.getByRole("heading", { name: "Asegurá tu butaca" }),
    ).toBeVisible();

    const googleBtn = page.getByRole("button", {
      name: /Registrate con Google/i,
    });
    await expect(googleBtn).toBeDisabled();

    const passwordInput = page.getByPlaceholder("Creá una clave fuerte");
    const ruleLen = page.getByText("8+ Caracteres", { exact: true });
    const ruleUp = page.getByText("1 Mayúscula", { exact: true });
    const ruleNum = page.getByText("1 Número", { exact: true });
    const ruleSpc = page.getByText("1 Especial", { exact: true });

    // Clave débil ("abc"): 0 reglas cumplidas
    await passwordInput.fill("abc");
    await expect(ruleLen).toHaveClass(/text-\[#5C5D66\]/);
    await expect(ruleUp).toHaveClass(/text-\[#5C5D66\]/);
    await expect(ruleNum).toHaveClass(/text-\[#5C5D66\]/);
    await expect(ruleSpc).toHaveClass(/text-\[#5C5D66\]/);

    // 8+ caracteres
    await passwordInput.fill("abcdefgh");
    await expect(ruleLen).toHaveClass(/text-\[#F3F1EA\]/);
    await expect(ruleUp).toHaveClass(/text-\[#5C5D66\]/);

    // + 1 Mayúscula
    await passwordInput.fill("Abcdefgh");
    await expect(ruleLen).toHaveClass(/text-\[#F3F1EA\]/);
    await expect(ruleUp).toHaveClass(/text-\[#F3F1EA\]/);
    await expect(ruleNum).toHaveClass(/text-\[#5C5D66\]/);

    // + 1 Número
    await passwordInput.fill("Abcdefg1");
    await expect(ruleNum).toHaveClass(/text-\[#F3F1EA\]/);
    await expect(ruleSpc).toHaveClass(/text-\[#5C5D66\]/);

    // Clave fuerte ("Track2026!"): 4/4 reglas cumplidas
    await passwordInput.fill("Track2026!");
    await expect(ruleLen).toHaveClass(/text-\[#F3F1EA\]/);
    await expect(ruleUp).toHaveClass(/text-\[#F3F1EA\]/);
    await expect(ruleNum).toHaveClass(/text-\[#F3F1EA\]/);
    await expect(ruleSpc).toHaveClass(/text-\[#F3F1EA\]/);
  });

  test("5. Login (/login): encabezado, Google deshabilitado, inputs y modal de recuperación", async ({
    page,
  }) => {
    await page.goto("/login");

    await expect(
      page.getByRole("heading", { name: "Iniciar sesión" }),
    ).toBeVisible();

    const googleBtn = page.getByRole("button", {
      name: /Continuar con Google/i,
    });
    await expect(googleBtn).toBeDisabled();

    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();

    await page.getByText("¿Olvidaste tu clave?").click();
    await expect(
      page.getByRole("heading", { name: "Recuperar acceso" }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: /Enviar enlace/i }),
    ).toBeVisible();
  });

  test("6. Protección de rutas privadas (proxy.ts): /profile y /booking/[id] redirigen a /login?next=...", async ({
    page,
  }) => {
    await page.goto("/profile");
    await expect(page).toHaveURL(/\/login\?next=%2Fprofile$/);

    const bookingId = "11111111-1111-4111-8111-111111111111";
    await page.goto(`/booking/${bookingId}`);
    await expect(page).toHaveURL(
      new RegExp(`\\/login\\?next=%2Fbooking%2F${bookingId}$`),
    );
  });

  test("7. Página 404 (/ruta-inexistente-f1-404): HTTP 404, textos y retorno a inicio", async ({
    page,
  }) => {
    const response = await page.goto("/ruta-inexistente-f1-404");
    expect(response?.status()).toBe(404);

    await expect(page.getByText("BANDERA ROJA · SECTOR 404")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Te saliste del trazado" }),
    ).toBeVisible();

    await page.getByRole("link", { name: /Volver al Garaje \(Inicio\)/i }).click();
    await expect(page).toHaveURL(/\/$/);
  });
});
