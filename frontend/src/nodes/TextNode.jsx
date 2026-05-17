import { useMemo, useState } from "react";
import { Handle, Position } from "reactflow";

export default function TextNode({ data }) {
  const [text, setText] = useState("");

  // FIND VARIABLES
  const variables = useMemo(() => {
    const matches =
      text.match(/{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g) || [];

    return matches.map((match) =>
      match.replace(/{{|}}/g, "").trim()
    );
  }, [text]);

  return (
    <div
      className="
      bg-slate-900
      border
      border-slate-700
      rounded-2xl
      shadow-xl
      p-4
      min-w-[250px]
      "
    >
      {/* DYNAMIC INPUT HANDLES */}
      {variables.map((variable, index) => (
        <Handle
          key={variable}
          type="target"
          position={Position.Left}
          id={variable}
          style={{
            top: 60 + index * 25,
            background: "#3b82f6",
          }}
        />
      ))}

      {/* OUTPUT HANDLE */}
      <Handle
        type="source"
        position={Position.Right}
        style={{ background: "#06b6d4" }}
      />

      <div className="text-white font-semibold mb-3">
        Text Node
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type here... use {{variable}}"
        rows={Math.max(3, text.split("\n").length)}
        className="
        w-full
        resize-none
        rounded-lg
        bg-slate-800
        text-white
        p-3
        outline-none
        border
        border-slate-700
        "
      />

      {variables.length > 0 && (
        <div className="mt-3 text-sm text-cyan-400">
          Variables: {variables.join(", ")}
        </div>
      )}
    </div>
  );
}