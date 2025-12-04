import React, { useEffect, useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Collaboration from "@tiptap/extension-collaboration";
import CollaborationCursor from "@tiptap/extension-collaboration-cursor";
import * as Y from "yjs";
import { WebsocketProvider } from "y-websocket";
import { v4 as uuidv4 } from "uuid";

function randomColor() {
  const colors = ["#ef4444","#f97316","#f59e0b","#84cc16","#10b981","#06b6d4","#3b82f6","#8b5cf6"];
  return colors[Math.floor(Math.random()*colors.length)];
}

export default function EditorPage({ docId, onClose }){
  const [awarenessUsers, setAwarenessUsers] = useState([]);
  const clientId = React.useMemo(()=>uuidv4(), []);
  const color = React.useMemo(()=>randomColor(), []);
  const name = "User-" + clientId.slice(0,4);

  const ydoc = React.useMemo(()=> new Y.Doc(), []);
  const providerRef = React.useRef(null);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Collaboration.configure({ document: ydoc }),
      CollaborationCursor.configure({
        provider: undefined,
        user: { name, color }
      }),
    ],
    content: '<h2>Untitled document</h2><p>Start writing collaboratively...</p>',
  });

  useEffect(()=>{
    // connect provider
    const wsUrl = (import.meta.env.VITE_WS_URL || "ws://localhost:1234");
    const provider = new WebsocketProvider(wsUrl, docId, ydoc);
    providerRef.current = provider;
    // connect awareness for cursors
    provider.awareness.setLocalStateField('user', { name, color });
    const onChange = () => {
      const states = Array.from(provider.awareness.getStates().values()).map(s=>s.user).filter(Boolean);
      setAwarenessUsers(states);
    };
    provider.awareness.on('change', onChange);
    // link provider to CollaborationCursor extension
    // we need to reconfigure the extension's provider when available
    const ext = editor?.extensionManager?.extensions.find(e=>e.name === "collaborationCursor");
    if(ext && editor){
      ext.options.provider = provider;
      // re-initialize editor to pick provider? Instead, set provider property
    }

    return ()=> {
      provider.destroy();
      ydoc.destroy();
    };
  }, [docId, editor, name, color, ydoc]);

  return (
    <div className="editor-container">
      <div className="flex justify-between items-center mb-4">
        <div>
          <button className="px-3 py-1 border rounded mr-2" onClick={onClose}>Back</button>
          <span className="text-sm text-gray-600">Document ID: <code className="bg-gray-100 px-2 py-1 rounded">{docId}</code></span>
        </div>
        <div className="user-badges">
          {awarenessUsers.map((u, idx)=>(
            <div key={idx} className="badge" style={{ background: u.color }}>{u.name}</div>
          ))}
        </div>
      </div>

      <div className="bg-white p-6 rounded shadow">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}