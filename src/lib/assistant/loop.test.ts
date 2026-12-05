import { describe, it } from "node:test";
import { strict as assert } from "node:assert";
import { runAssistant, type AssistantStreamEvent, type InputItem } from "./loop";

async function* events(list: AssistantStreamEvent[]) {
  for (const e of list) yield e;
}

describe("assistant tool loop", () => {
  it("streams plain text in one round", async () => {
    let out = "";
    const r = await runAssistant({
      input: [{ role: "user", content: "hi" }],
      stream: async () => events([{ type: "response.output_text.delta", delta: "Hel" }, { type: "response.output_text.delta", delta: "lo" }, { type: "response.completed" }]),
      onText: (d) => (out += d),
    });
    assert.equal(out, "Hello");
    assert.equal(r.rounds, 1);
  });

  it("runs a tool call, sends its output back, then streams the answer", async () => {
    const seen: InputItem[][] = [];
    const tools: string[] = [];
    let out = "";
    const r = await runAssistant({
      input: [{ role: "user", content: "1-bedroom?" }],
      stream: async (input) => {
        seen.push(structuredClone(input));
        return seen.length === 1
          ? events([{ type: "response.output_item.done", item: { type: "function_call", call_id: "c1", name: "find_units", arguments: '{"bedrooms":1}' } }])
          : events([{ type: "response.output_text.delta", delta: "Tipi 5, 61.51 m²" }]);
      },
      onText: (d) => (out += d),
      onTool: (n) => tools.push(n),
    });
    assert.equal(r.rounds, 2);
    assert.deepEqual(tools, ["find_units"]);
    assert.equal(out, "Tipi 5, 61.51 m²");
    const second = seen[1];
    assert.equal(second.length, 3);
    assert.deepEqual(second[1], { type: "function_call", call_id: "c1", name: "find_units", arguments: '{"bedrooms":1}' });
    assert.equal(second[2].type, "function_call_output");
    assert.equal(second[2].call_id, "c1");
    assert.equal(JSON.parse(String(second[2].output)).count, 2); // Block 1 and Block 3 Tipi 5
  });

  it("reports tool output and passes the tool context (Albanian labels)", async () => {
    const outputs: string[] = [];
    let calls = 0;
    await runAssistant({
      input: [{ role: "user", content: "Blloku 2?" }],
      stream: async () =>
        ++calls === 1
          ? events([{ type: "response.output_item.done", item: { type: "function_call", call_id: "c1", name: "find_units", arguments: '{"block":"Block 2"}' } }])
          : events([{ type: "response.output_text.delta", delta: "ok" }]),
      onText: () => {},
      onToolResult: (_name, output) => outputs.push(output),
      toolContext: { lang: "sq" },
    });
    assert.equal(outputs.length, 1);
    assert.equal(JSON.parse(outputs[0]).units[0].block, "Blloku 2");
  });

  it("stops after maxRounds when the model keeps calling tools", async () => {
    let calls = 0;
    const r = await runAssistant({
      input: [{ role: "user", content: "loop" }],
      stream: async () => {
        calls++;
        return events([{ type: "response.output_item.done", item: { type: "function_call", call_id: `c${calls}`, name: "contact_info", arguments: "{}" } }]);
      },
      onText: () => {},
      maxRounds: 3,
    });
    assert.equal(calls, 3);
    assert.equal(r.text, "");
  });
});
