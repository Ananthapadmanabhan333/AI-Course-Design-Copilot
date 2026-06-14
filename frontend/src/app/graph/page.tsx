"use client";

import React, { useState, useCallback } from 'react';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
} from 'reactflow';
import 'reactflow/dist/style.css';

const initialNodes = [
  { id: '1', position: { x: 250, y: 5 }, data: { label: 'Module 1: Intro to AI' }, style: { backgroundColor: '#1e293b', color: '#fff', border: '1px solid #4f46e5' } },
  { id: '2', position: { x: 100, y: 100 }, data: { label: 'History of AI' }, style: { backgroundColor: '#0f172a', color: '#cbd5e1' } },
  { id: '3', position: { x: 400, y: 100 }, data: { label: 'What is ML?' }, style: { backgroundColor: '#0f172a', color: '#cbd5e1' } },
  { id: '4', position: { x: 400, y: 200 }, data: { label: 'AI vs Data Science' }, style: { backgroundColor: '#0f172a', color: '#cbd5e1' } },
];

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2', animated: true, style: { stroke: '#4f46e5' } },
  { id: 'e1-3', source: '1', target: '3', animated: true, style: { stroke: '#4f46e5' } },
  { id: 'e3-4', source: '3', target: '4', animated: true, style: { stroke: '#06b6d4' } },
];

export default function CurriculumGraph() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback((params: Edge | Connection) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  return (
    <div className="p-8 h-full flex flex-col">
      <header className="mb-6">
        <h2 className="text-3xl font-bold text-white tracking-tight">Curriculum Graph Viewer</h2>
        <p className="text-slate-400 mt-2">Interactive dependency visualization of your generated course structure.</p>
      </header>
      
      <div className="flex-1 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
          className="bg-slate-950"
        >
          <Controls className="bg-slate-800 border-slate-700 fill-white" />
          <MiniMap 
            nodeColor={(n) => {
              if (n.id === '1') return '#4f46e5';
              return '#1e293b';
            }}
            maskColor="rgba(15, 23, 42, 0.7)"
            className="bg-slate-900 border-slate-800"
          />
          <Background color="#334155" gap={16} />
        </ReactFlow>
      </div>
    </div>
  );
}
