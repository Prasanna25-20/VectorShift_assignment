
import { Handle, Position } from "reactflow";

export default function BaseNode({
  title,
  children,
  inputs = [],
  outputs = [],
}) {
  return (
    <div
      style={{
        minWidth: 220,
        background: "#0f172a",
        color: "white",
        border: "1px solid #334155",
        borderRadius: 16,
        padding: 16,
        position: "relative",
      }}
    >
      {/* INPUT HANDLES */}
      {inputs.map((input, index) => (
        <Handle
          key={input}
          type="target"
          position={Position.Left}
          id={input}
          style={{
            top: 60 + index * 30,
            background: "#3b82f6",
            width: 12,
            height: 12,
          }}
        />
      ))}

      {/* OUTPUT HANDLES */}
      {outputs.map((output, index) => (
        <Handle
          key={output}
          type="source"
          position={Position.Right}
          id={output}
          style={{
            top: 60 + index * 30,
            background: "#10b981",
            width: 12,
            height: 12,
          }}
        />
      ))}

      <div
        style={{
          fontWeight: "bold",
          marginBottom: 12,
        }}
      >
        {title}
      </div>

      {children}
    </div>
  );
}
