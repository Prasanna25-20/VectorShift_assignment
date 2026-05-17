import BaseNode from "./BaseNode";

export default function OutputNode() {
  return (
    <BaseNode
      title="Output Node"
      inputs={["input"]}
    >
      <div className="text-sm text-slate-300">
        Final output
      </div>
    </BaseNode>
  );
}