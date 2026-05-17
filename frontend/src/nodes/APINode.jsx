import BaseNode from "./BaseNode";

export default function APINode() {
  return (
    <BaseNode
      title="API Node"
      inputs={["request"]}
      outputs={["response"]}
    >
      <input
        type="text"
        placeholder="API Endpoint"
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