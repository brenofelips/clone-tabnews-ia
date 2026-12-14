import { afterAll, expect, inject, test } from "vitest";
import database from "../../../infra/database.js";

const statusUrl = `${inject("baseUrl")}/api/v1/status`;

afterAll(() => database.end());

test("GET /api/v1/status retorna a data e a hora atual", async () => {
  const before = Date.now();
  const response = await fetch(statusUrl);
  const after = Date.now();

  expect(response.status).toBe(200);

  const { updated_at } = await response.json();
  const updatedAt = new Date(updated_at);

  expect(updatedAt.toISOString()).toBe(updated_at);
  expect(updatedAt.getTime()).toBeGreaterThanOrEqual(before);
  expect(updatedAt.getTime()).toBeLessThanOrEqual(after);
});

test("GET /api/v1/status retorna a versão e o máximo de conexões do banco", async () => {
  const response = await fetch(statusUrl);

  expect(response.status).toBe(200);

  const { dependencies } = await response.json();

  expect(dependencies.database.version).toBe("19.0");
  expect(dependencies.database.max_connections).toBe(100);
});

test("GET /api/v1/status conta as conexões abertas no banco", async () => {
  const clients = await Promise.all([database.connect(), database.connect()]);

  try {
    const response = await fetch(statusUrl);

    expect(response.status).toBe(200);

    const { dependencies } = await response.json();

    expect(dependencies.database.opened_connections).toBeGreaterThanOrEqual(clients.length + 1);
  } finally {
    clients.forEach((client) => client.release());
  }
});

test("GET /api/v1/status responde", async () => {
  await fetch(statusUrl);
});
