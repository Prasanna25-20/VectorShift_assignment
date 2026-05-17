import BaseNode from "./BaseNode";

export default function DatabaseNode() {
  return (
    <BaseNode
      title="Database Node"
      inputs={["query"]}
      outputs={["result"]}
    >
      <div className="text-sm text-slate-300">
        PostgreSQL
      </div>
    </BaseNode>
  );
}