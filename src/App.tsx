import React, { useState, useEffect, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { Canvas } from './components/Canvas';
import { AuthForm } from './components/AuthForm'; 
import { ReactionContainer, LogEntry, ChatMessage, ToolMode, PlacedChemical, User } from './types';
import { REACTIONS, CHEMICALS } from './constants';
import { generateId } from './utils';
import { initializeChat } from './services/geminiService';
import { DndContext, DragEndEvent, useSensor, useSensors, PointerSensor, DragStartEvent, DragOverlay } from '@dnd-kit/core';
import { ElementChip } from './components/ElementChip';

const App: React.FC = () => {
  // --- Global State ---
  const [user, setUser] = useState<User | null>(null); 
  const [containers, setContainers] = useState<ReactionContainer[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [toolMode, setToolMode] = useState<ToolMode>('select');
  const [activeDragItem, setActiveDragItem] = useState<any>(null);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  // --- 1. Check Login & Load Data ---
  useEffect(() => {
    const savedUser = localStorage.getItem('chemilab_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  useEffect(() => {
    if (!user) return; 

    initializeChat(logs);

    fetch('/api/reactions')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          const dbLogs: LogEntry[] = data.map((item: any) => {
            const isSuccess = item.status === 'Success';
            
            const logMessage = item.balancedEquation && isSuccess 
                               ? item.balancedEquation 
                               : (isSuccess 
                                    ? `${item.chemicals.join(' + ')} ➔ ${item.result}` 
                                    : `Không phản ứng: ${item.chemicals.join(' + ')}`);
            
            return {
                id: item._id, 
                timestamp: new Date(item.createdAt).getTime(),
                type: isSuccess ? 'success' : 'failure', 
                message: logMessage
            };
          });
          
          dbLogs.sort((a, b) => a.timestamp - b.timestamp);
          setLogs(prev => [...prev, ...dbLogs]);
        }
      })
      .catch(console.error);
      
    if (containers.length === 0) {
       setContainers([{
         id: generateId(), name: 'Main Reactor', x: 100, y: 100, width: 400, height: 300,
         contents: [], conditions: { heat: false, cool: false, catalyst: null }
       }]);
    }
  }, [user]);

  // --- Auth Handlers ---
  const handleLoginSuccess = (userData: User) => {
    setUser(userData);
    localStorage.setItem('chemilab_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    setContainers([]);
    setLogs([]);
    setChatHistory([]);
    localStorage.removeItem('chemilab_user');
  };

  // --- Helpers ---
  const addLog = (entry: Omit<LogEntry, 'id' | 'timestamp'>) => {
    setLogs(prev => [...prev, { ...entry, id: generateId(), timestamp: Date.now() }]);
  };

  const saveLogToDB = async (inputs: string[], output: string, status: 'Success' | 'Failure', balancedEquation?: string) => {
    try {
      await fetch('/api/reactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          chemicals: inputs, 
          result: output, 
          status: status,
            balancedEquation: balancedEquation || undefined
        })
      });
    } catch (error) { console.error(error); }
  };

  const handleSendFeedback = async (
    content: string,       
    userFeedback: string,  
    source: 'log' | 'ai'
  ) => {
    if (!user) return;
    try {
      // @ts-ignore
      const userId = user._id || user.id; 
      const targetLog = logs.find(l => l.message === content && (l.type === 'success' || l.type === 'failure'));
      const targetId = targetLog ? targetLog.id : undefined;

      await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          contentRef: content, 
          userFeedback: userFeedback, 
          category: source,
          targetId: targetId,
          rating: 'like' 
        })
      });
      console.log(`Đã gửi feedback văn bản cho ${source}`);
    } catch (error) {
      console.error("Lỗi gửi feedback:", error);
    }
  };

  const handleClearCanvas = () => { setContainers([]); addLog({ type: 'info', message: 'Canvas Cleared' }); };

  // --- Reaction Logic ---
  const checkReactions = useCallback((container: ReactionContainer) => {
    if (container.contents.length === 0) return container;
    
    const contentMap = new Map<string, { count: number, conc: boolean }>();
    container.contents.forEach(c => {
      const current = contentMap.get(c.id) || { count: 0, conc: false };
      contentMap.set(c.id, { count: current.count + 1, conc: current.conc || !!c.isConcentrated });
    });

    for (const reaction of REACTIONS) {
      let match = true;
      for (const input of reaction.inputs) {
        const present = contentMap.get(input.id);
        if (!present || (input.conc && !present.conc)) { match = false; break; }
      }
      if (match && reaction.conditions) {
        if (reaction.conditions.heat && !container.conditions.heat) match = false;
        if (reaction.conditions.cool && !container.conditions.cool) match = false;
        if (reaction.conditions.catalyst && !contentMap.has(reaction.conditions.catalyst) && container.conditions.catalyst !== reaction.conditions.catalyst) match = false;
      }

      if (match) {
        addLog({ type: 'success', message: `${reaction.log}` });
        
        saveLogToDB(reaction.inputs.map(i => i.id), reaction.outputs[0], 'Success', reaction.log);

        const usedInputIds = [...reaction.inputs.map(i => i.id)];
        const remainingContents: PlacedChemical[] = [];
        const usedInstances: PlacedChemical[] = [];
        const tempContents = [...container.contents];

        for (let i = tempContents.length - 1; i >= 0; i--) {
            const c = tempContents[i];
            const idx = usedInputIds.indexOf(c.id);
            if (idx !== -1) { 
                usedInputIds.splice(idx, 1); 
                usedInstances.push(c); 
            } else { 
                remainingContents.push(c); 
            }
        }

        let centerX = container.width / 2, centerY = container.height / 2;
        if (usedInstances.length > 0) {
            centerX = usedInstances.reduce((a,c)=>a+c.x,0)/usedInstances.length + 28;
            centerY = usedInstances.reduce((a,c)=>a+c.y,0)/usedInstances.length + 28;
        }

        const newOutputs = reaction.outputs.map((outId, idx) => {
           const chem = CHEMICALS.find(c => c.id === outId);
           if (!chem) return null;
           return {
             ...chem, 
             instanceId: generateId(),
             x: Math.max(0, Math.min(centerX + (idx * 60) - 60, container.width - 56)),
             y: Math.max(0, Math.min(centerY, container.height - 56))
           };
        }).filter(Boolean) as PlacedChemical[];

        return { ...container, contents: [...remainingContents, ...newOutputs] };
      }
    }
    return container;
  }, []);

  // --- Drag & Drop Handlers ---
  const handleDragStart = (e: DragStartEvent) => setActiveDragItem(e.active.data.current);
  
  const handleDragEnd = (e: DragEndEvent) => {
    setActiveDragItem(null);
    const { active, over, delta } = e;
    
    if (active.data.current?.type === 'container') {
       setContainers(prev => prev.map(c => c.id === active.id ? { ...c, x: c.x + delta.x, y: c.y + delta.y } : c));
    } else if (active.data.current?.type === 'element_in_container') {
       const { containerId } = active.data.current;
       setContainers(prev => prev.map(c => {
         if (c.id !== containerId) return c;
         return { 
             ...c, 
             contents: c.contents.map(el => el.instanceId === active.id ? { ...el, x: el.x + delta.x, y: el.y + delta.y } : el) 
         };
       }));
    }
  };

  const handleCanvasDrop = (x: number, y: number, data: any) => {
     const target = containers.find(c => x >= c.x && x <= c.x + c.width && y >= c.y && y <= c.y + c.height);
     if (target) {
        const newChem = { 
            ...data.data, 
            instanceId: generateId(), 
            x: x - target.x - 28, 
            y: y - target.y - 28 
        };
        
        const updatedContainer = { ...target, contents: [...target.contents, newChem] };
        
        // --- FIX: Gọi checkReactions NGOÀI hàm setContainers ---
        // Điều này đảm bảo logic checkReactions (chứa lệnh addLog/saveDB) chỉ chạy 1 lần duy nhất
        const reactedContainer = checkReactions(updatedContainer);

        // Sau đó mới cập nhật state
        setContainers(prev => prev.map(c => c.id === target.id ? reactedContainer : c));
     }
  };
  
  const handleAnalyze = (c: ReactionContainer) => {
     const res = checkReactions(c);
     if (res === c) {
        const chemListSymbols = c.contents.map(i => i.symbol).join(" + ");
        const chemListIds = c.contents.map(i => i.id); 
        const logMessage = `Không phản ứng: ${chemListSymbols || 'Empty'}`;
        addLog({ type: 'failure', message: logMessage });
        saveLogToDB(chemListIds, 'No Result', 'Failure');
     }
     else setContainers(prev => prev.map(x => x.id === c.id ? res : x));
  };

  // --- RENDER ---
  if (!user) return <AuthForm onLoginSuccess={handleLoginSuccess} />;

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-100 font-sans text-slate-800">
      <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <Canvas 
          containers={containers} setContainers={setContainers}
          toolMode={toolMode} setToolMode={setToolMode}
          onAnalyze={handleAnalyze} addLog={addLog}
          onCanvasDrop={handleCanvasDrop} onClear={handleClearCanvas}
        />
        <DragOverlay>
           {activeDragItem && activeDragItem.type !== 'container' && (
             <div className="opacity-90 scale-105 cursor-grabbing">
                <ElementChip data={activeDragItem.data || activeDragItem} isPlaced={activeDragItem.type === 'element_in_container'} showName={true} enableHtml5Drag={false} />
             </div>
           )}
        </DragOverlay>
      </DndContext>
      
      <Sidebar 
        logs={logs} 
        chatHistory={chatHistory} 
        setChatHistory={setChatHistory}
        user={user} 
        onLogout={handleLogout}
        onSendFeedback={handleSendFeedback} 
      />
    </div>
  );
};

export default App;