import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "欺骗餐";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "cheat_meal",
    description: "欺骗餐：按参数精确计算，返回详细结果。",
    parameters: {"weeks":{"type":"number","description":"减脂已进行周数，默认2"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const weeks = Number(a.weeks || 2);
  return { output: { weeks, advice: weeks >= 2 ? "可安排欺骗餐（每周1次，控制总量）" : "减脂前期不建议", note: "欺骗餐：每周1次、选高蛋白高碳的（别全糖油）、当天其余餐减量。心理价值>生理价值。" } };
})(args),
  }));
}

export { apply, inject, name };
