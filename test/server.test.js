
const test = require("node:test");
const assert = require("node:assert");

test("Application should return HTTP 200", async () => {
  const response = await fetch("http://localhost:3000/");

  assert.strictEqual(response.status, 200);

  const data = await response.json();

  assert.strictEqual(
    data.message,
    "Node.js CI/CD Application"
  );
});

test("Health endpoint should return healthy status", async () => {
  const response = await fetch("http://localhost:3000/health");

  assert.strictEqual(response.status, 200);

  const data = await response.json();

  assert.strictEqual(data.status, "healthy");
});
