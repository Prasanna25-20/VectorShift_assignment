import BaseNode from "./BaseNode";

export default function DelayNode() {
  return (
    <BaseNode
      title="Delay Node"
      inputs={["input"]}
      outputs={["output"]}
    >
      <input
        type="number"
        placeholder="Delay in seconds"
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