
import BaseNode from "./BaseNode";

export default function LLMNode() {
  return (
    <BaseNode
      title="LLM Node"
      inputs={["input"]}
      outputs={["output"]}
    >
      <div>GPT-4</div>
    </BaseNode>
  );
}
