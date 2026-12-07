const assert = require("node:assert/strict");
const { test } = require("node:test");
const { chunkConversation } = require("../../src/helpers/conversationChunker");

function messages(count) {
  return Array.from({ length: count }, (_, index) => ({
    role: index % 2 ? "assistant" : "user",
    content: `Synthetic message ${index + 1}`,
  }));
}

test("stops conversation chunking when a window covers the final message", () => {
  const chunks = chunkConversation("Test conversation", messages(8));
  assert.equal(chunks.length, 2, "Already-covered tail must not become another chunk");
  assert.deepEqual(chunks.map(({ chunkIndex }) => chunkIndex), [0, 1]);
  assert.match(chunks[1].text, /Synthetic message 8$/);
});

test("includes a shorter final window when it contributes another message", () => {
  const chunks = chunkConversation("Test conversation", messages(9));
  assert.equal(chunks.length, 3);
  assert.match(chunks[2].text, /Synthetic message 7\nassistant: Synthetic message 8\nuser: Synthetic message 9$/);
});
