export default function Sidebar({ addNode }) {
  const nodes = [
    "inputNode",
    "textNode",
    "llmNode",
    "outputNode",
    "apiNode",
    "conditionNode",
    "databaseNode",
    "emailNode",
    "delayNode",
  ];

  return (
    <div
      className="
      w-72
      h-screen
      bg-[#020617]
      border-r
      border-slate-800
      p-5
      overflow-y-auto
      "
    >
      {/* TITLE */}
      <h1 className="text-2xl font-bold text-white mb-2">
        VectorShift
      </h1>

      <p className="text-slate-400 text-sm mb-8">
        Workflow Builder
      </p>

      {/* NODE BUTTONS */}
      <div className="space-y-3">
        {nodes.map((node) => (
          <button
            key={node}
            onClick={() => addNode(node)}
            className="
            w-full
            bg-gradient-to-r
            from-blue-500
            to-cyan-500
            hover:scale-105
            hover:shadow-xl
            text-white
            px-4
            py-3
            rounded-xl
            font-semibold
            transition-all
            duration-200
            text-left
            "
          >
            {node.replace("Node", " Node")}
          </button>
        ))}
      </div>
    </div>
  );
}