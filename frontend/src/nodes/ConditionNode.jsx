import BaseNode from "./BaseNode";

export default function ConditionNode() {
  return (
    <BaseNode
      title="Condition Node"
      inputs={["input"]}
      outputs={["true", "false"]}
    >
      <input
        type="text"
        placeholder="Condition"
        className="
        w-full
        bg-slate-800
        border
        border-slate-600
        rounded-lg
        px-3
        py-2
        text-sm
        "
      />
    </BaseNode>
  );
}