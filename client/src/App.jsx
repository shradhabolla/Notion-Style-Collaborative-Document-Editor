import React, { useState } from "react";
import EditorPage from "./pages/EditorPage";
import Home from "./pages/Home";

export default function App(){
  const [docId, setDocId] = useState(null);

  if(!docId) return <Home onOpen={(id)=>setDocId(id)} />;
  return <EditorPage docId={docId} onClose={()=>setDocId(null)} />;
}