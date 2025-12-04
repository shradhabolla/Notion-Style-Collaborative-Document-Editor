import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function Home({ onOpen }){
  const [id, setId] = useState("");
  return (
    <div className="editor-container">
      <div className="bg-white p-8 rounded shadow">
        <h1 className="text-2xl font-semibold mb-4">Notion-Style Collaborative Editor</h1>
        <p className="mb-4 text-sm text-gray-600">Create a new document or join an existing one by ID. Documents sync in real-time across browser tabs/users.</p>
        <div className="flex gap-2 mb-4">
          <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={()=>onOpen(uuidv4())}>Create New Document</button>
          <input className="p-2 border rounded" placeholder="Paste document id" value={id} onChange={e=>setId(e.target.value)} />
          <button className="px-4 py-2 bg-green-600 text-white rounded" onClick={()=>id && onOpen(id)}>Open</button>
        </div>
        <div className="text-sm text-gray-500">Tip: open the same doc id in multiple tabs to see collaboration.</div>
      </div>
    </div>
  );
}