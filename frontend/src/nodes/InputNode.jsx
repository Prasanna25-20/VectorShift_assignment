
import BaseNode from "./BaseNode";

export default function InputNode() {
  return (
    <BaseNode
      title="Input Node"
      outputs={["output"]}
    >
      <input
        placeholder="Input..."
        style={{
          width: "100%",
          padding: 8,
        }}
      />
    </BaseNode>
  );
}
