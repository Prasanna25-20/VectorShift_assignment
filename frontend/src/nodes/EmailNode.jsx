import BaseNode from "./BaseNode";

export default function EmailNode() {
  return (
    <BaseNode
      title="Email Node"
      inputs={["content"]}
      outputs={["sent"]}
    >
      <input
        type="email"
        placeholder="Recipient Email"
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