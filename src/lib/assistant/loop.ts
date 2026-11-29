import { runTool, type ToolContext } from "./tools";

/** The subset of Responses API stream events the loop reads. Other events are ignored. */
export type AssistantStreamEvent = {
  type: string;
  delta?: string;
  item?: { type?: string; call_id?: string; name?: string; arguments?: string };
};

/** An item in the Responses `input` list. Kept loose here; the route casts to the SDK type. */
export type InputItem = Record<string, unknown>;

export type RunOptions = {
  input: InputItem[];
  /** Starts one model turn for the given input and returns its event stream. */
  stream: (input: InputItem[]) => Promise<AsyncIterable<AssistantStreamEvent>>;
  onText: (delta: string) => void;
  onTool?: (name: string) => void;
  /** Called with each tool's JSON output, e.g. to show unit cards. */
  onToolResult?: (name: string, output: string) => void;
  toolContext?: ToolContext;
  /** Maximum model turns, counting turns that end in tool calls. */
  maxRounds?: number;
};

/**
 * Streams model text to `onText`. When the model calls tools, runs them, appends the call and
 * its output to the input (the gateway keeps no conversation state), and starts another turn.
 */
export async function runAssistant({ input, stream, onText, onTool, onToolResult, toolContext, maxRounds = 4 }: RunOptions) {
  const items = [...input];
  let text = "";
  for (let round = 1; round <= maxRounds; round++) {
    const calls: { call_id: string; name: string; arguments: string }[] = [];
    for await (const event of await stream(items)) {
      if (event.type === "response.output_text.delta" && event.delta) {
        text += event.delta;
        onText(event.delta);
      } else if (event.type === "response.output_item.done" && event.item?.type === "function_call") {
        const { call_id, name, arguments: args } = event.item;
        if (call_id && name) calls.push({ call_id, name, arguments: args ?? "" });
      }
    }
    if (calls.length === 0) return { text, rounds: round };
    for (const call of calls) {
      onTool?.(call.name);
      // Item ids are deliberately left out: the gateway does not store responses to refer back to.
      items.push({ type: "function_call", call_id: call.call_id, name: call.name, arguments: call.arguments });
      const output = runTool(call.name, call.arguments, toolContext);
      onToolResult?.(call.name, output);
      items.push({ type: "function_call_output", call_id: call.call_id, output });
    }
  }
  return { text, rounds: maxRounds };
}
