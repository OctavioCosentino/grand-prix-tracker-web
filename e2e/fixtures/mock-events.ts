import type { Page } from "@playwright/test";
import type { ApiResponse, BackendEvent } from "../../services/events";

export const MADRID_EVENT_ID = "11111111-1111-4111-8111-111111111101";
export const SINGAPORE_EVENT_ID = "11111111-1111-4111-8111-111111111102";
export const SAO_PAULO_EVENT_ID = "11111111-1111-4111-8111-111111111103";

export const MOCK_EVENTS: BackendEvent[] = [
  {
    idEvento: MADRID_EVENT_ID,
    temporada: 2027,
    fechaInicio: "2027-09-11",
    fechaFin: "2027-09-13",
    estado: "Proximo",
    circuito: {
      idCircuito: "22222222-2222-4222-8222-222222222201",
      nombre: "Circuito de IFEMA Madrid",
      longitudKm: 5.47,
      longitud_km: 5.47,
      curvas: 20,
      vueltas: 57,
      capacidad: "110.000",
      record: "1:18.420",
      velocidad_maxima: "328 km/h",
      maximo_ganador: "Nuevo Trazado",
      mapaSvgUrl: "/circuits/madrid.svg",
      ciudad: {
        idCiudad: "33333333-3333-4333-8333-333333333301",
        nombre: "Madrid",
        pais: {
          idPais: "44444444-4444-4444-8444-444444444401",
          nombre: "España",
          codigoIso: "ES",
          continente: "Europa",
        },
      },
    },
  },
  {
    idEvento: SINGAPORE_EVENT_ID,
    temporada: 2027,
    fechaInicio: "2027-10-15",
    fechaFin: "2027-10-17",
    estado: "Proximo",
    circuito: {
      idCircuito: "22222222-2222-4222-8222-222222222202",
      nombre: "Marina Bay Street Circuit",
      longitudKm: 4.94,
      longitud_km: 4.94,
      curvas: 19,
      vueltas: 62,
      capacidad: "90.000",
      record: "1:34.486",
      velocidad_maxima: "325 km/h",
      maximo_ganador: "Sebastian Vettel (5)",
      mapaSvgUrl: "/circuits/singapore.svg",
      ciudad: {
        idCiudad: "33333333-3333-4333-8333-333333333302",
        nombre: "Singapur",
        pais: {
          idPais: "44444444-4444-4444-8444-444444444402",
          nombre: "Singapur",
          codigoIso: "SG",
          continente: "Asia",
        },
      },
    },
  },
  {
    idEvento: SAO_PAULO_EVENT_ID,
    temporada: 2027,
    fechaInicio: "2027-11-12",
    fechaFin: "2027-11-14",
    estado: "Proximo",
    circuito: {
      idCircuito: "22222222-2222-4222-8222-222222222203",
      nombre: "Autódromo José Carlos Pace (Interlagos)",
      longitudKm: 4.309,
      longitud_km: 4.309,
      curvas: 15,
      vueltas: 71,
      capacidad: "120.000",
      record: "1:10.540",
      velocidad_maxima: "332 km/h",
      maximo_ganador: "Alain Prost (6)",
      mapaSvgUrl: "/circuits/interlagos.svg",
      ciudad: {
        idCiudad: "33333333-3333-4333-8333-333333333303",
        nombre: "São Paulo",
        pais: {
          idPais: "44444444-4444-4444-8444-444444444403",
          nombre: "Brasil",
          codigoIso: "BR",
          continente: "Latinoamérica",
        },
      },
    },
  },
];

export const MOCK_EVENTS_RESPONSE: ApiResponse<BackendEvent[]> = {
  success: true,
  message: "OK",
  data: MOCK_EVENTS,
};

/**
 * Intercepta las peticiones al backend REST de eventos (/events y /events/:id)
 * para garantizar pruebas E2E 100% determinísticas sin depender de Render ni Supabase.
 */
export async function mockBackendApi(page: Page): Promise<void> {
  await page.route("**/events/*", async (route) => {
    const url = new URL(route.request().url());
    const segments = url.pathname.split("/").filter(Boolean);
    const id = segments[segments.length - 1];
    const found = MOCK_EVENTS.find((ev) => ev.idEvento === id);

    if (!found) {
      await route.fulfill({
        status: 404,
        contentType: "application/json",
        body: JSON.stringify({
          success: false,
          message: "Evento no encontrado",
          data: null,
        }),
      });
      return;
    }

    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        message: "OK",
        data: found,
      }),
    });
  });

  await page.route("**/events", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(MOCK_EVENTS_RESPONSE),
    });
  });
}
