
const test = require("node:test");
const assert = require("node:assert/strict");
const app = require("../server");

let server;
let baseUrl;

test.before(async () => {
  server = app.listen(0, "127.0.0.1");

  await new Promise((resolve) => {
    server.once("listening", resolve);
  });

  const address = server.address();
  baseUrl = `http://127.0.0.1:${address.port}`;
});

test.after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => {
      if (error) reject(error);
      else resolve();
    });
  });
});

test("Application should return HTTP 200", async () => {
  const response = await fetch(`${baseUrl}/`);

  assert.equal(response.status, 200);

  const data = await response.json();

  assert.equal(data.message, "Node.js CI/CD Application");
});

test("Health endpoint should return healthy status", async () => {
  const response = await fetch(`${baseUrl}/health`);

  assert.equal(response.status, 200);

  const data = await response.json();

  assert.equal(data.status, "healthy");
});

test("Intentional failure test", () => {
  assert.equal(1, 2);
});