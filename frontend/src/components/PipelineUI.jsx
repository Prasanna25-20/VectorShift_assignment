import { useCallback } from "react";
import Sidebar from "./Sidebar";
import { submitPipeline } from "../submit";

import ReactFlow, {
  addEdge,
  Background,
  Controls,
  MiniMap,
  useEdgesState,
  useNodesState,
} from "reactflow";

import "reactflow/dist/style.css";

import InputNode from "../nodes/InputNode";
import OutputNode from "../nodes/OutputNode";
import TextNode from "../nodes/TextNode";
import LLMNode from "../nodes/LLMNode";

import APINode from "../nodes/APINode";
import ConditionNode from "../nodes/ConditionNode";
import DatabaseNode from "../nodes/DatabaseNode";
import EmailNode from "../nodes/EmailNode";
import DelayNode from "../nodes/DelayNode";

const nodeTypes = {
  inputNode: InputNode,
  outputNode: OutputNode,
  textNode: TextNode,
  llmNode: LLMNode,
  apiNode: APINode,
  conditionNode: ConditionNode,
  databaseNode: DatabaseNode,
  emailNode: EmailNode,
  delayNode: DelayNode,
};

const initialNodes = [];

export default function PipelineUI() {
  const [nodes, setNodes, onNodesChange] =
    useNodesState(initialNodes);

  const [edges, setEdges, onEdgesChange] =
    useEdgesState([]);

  // VERY IMPORTANT
  const onConnect = useCallback(
    (connection) => {
      setEdges((eds) => addEdge(connection, eds));
    },
    [setEdges]
  );

  // ADD NODE
  const addNode = (type) => {
    const newNode = {
      id: `${Date.now()}`,
      type,
      position: {
        x: Math.random() * 500,
        y: Math.random() * 500,
      },
      data: {},
    };

    setNodes((nds) => [...nds, newNode]);
  };

  return (
    <div className="w-full h-screen flex bg-slate-950 relative">

      {/* SUBMIT BUTTON */}
      <button
        onClick={() => submitPipeline(nodes, edges)}
        className="
        absolute
        top-4
        right-4
        z-50
        bg-blue-600
        hover:bg-blue-700
        text-white
        px-6
        py-3
        rounded-xl
        font-semibold
        "
      >
        Submit Pipeline
      </button>

      {/* SIDEBAR */}
      <Sidebar addNode={addNode} />

      {/* FLOW */}
      <div className="flex-1">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
        >
          <Background />
          <Controls />
          <MiniMap />
        </ReactFlow>
      </div>
    </div>
  );
}
