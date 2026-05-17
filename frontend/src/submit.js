import axios from "axios";

export async function submitPipeline(nodes, edges) {
  try {
    const response = await axios.post(
      "http://127.0.0.1:8000/pipelines/parse",
      {
        nodes,
        edges,
      }
    );

    const data = response.data;

    alert(`
Pipeline Analysis

Total Nodes: ${data.num_nodes}
Total Edges: ${data.num_edges}
Is DAG: ${data.is_dag ? "Yes ✅" : "No ❌"}
    `);

  } catch (error) {
    console.error("Pipeline submission failed:", error);

    alert("Failed to submit pipeline");
  }
}