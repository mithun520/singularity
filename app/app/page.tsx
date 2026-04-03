'use client';
import { GlassPanel } from "@/components/GlassPanel";
import { MessageSquare, Settings, Upload, Send, Plus } from "lucide-react";
import { useState, useEffect } from "react";
import { insforge } from "@/lib/insforge";

const availableModels = [
  "deepseek/deepseek-v3.2",
  "minimax/minimax-m2.1",
  "x-ai/grok-4.1-fast",
  "anthropic/claude-sonnet-4.5",
  "openai/gpt-4o-mini",
  "google/gemini-3-pro-image-preview"
];

export default function AppDashboard() {
  const [messages, setMessages] = useState<{role: string, content: string}[]>([
    { role: 'assistant', content: 'System initialized. Awaiting input.' }
  ]);
  const [input, setInput] = useState('');
  const [selectedModel, setSelectedModel] = useState(availableModels[4]);

  const [userId, setUserId] = useState<string | null>(null);
  const [sessions, setSessions] = useState<{id: string, title: string}[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    async function loadIdentity() {
      const { data: { user } } = await insforge.auth.getCurrentUser();
      if (user) {
        setUserId(user.id);
        const { data: sessData, error: sessErr } = await insforge.database
           .from('chat_sessions')
           .select('id, title, created_at')
           .order('created_at', { ascending: false });
        
        if (!sessErr && sessData) {
            setSessions(sessData);
        }
      }
      setIsInitializing(false);
    }
    loadIdentity();
  }, []);

  const switchSession = async (sessionId: string) => {
    setCurrentSessionId(sessionId);
    setMessages([{ role: 'assistant', content: 'Loading matrix log...' }]);
    const { data: msgData, error } = await insforge.database
       .from('messages')
       .select('role, content')
       .eq('session_id', sessionId)
       .order('created_at', { ascending: true });
       
    if (!error && msgData && msgData.length > 0) {
      setMessages(msgData);
    } else {
      setMessages([{ role: 'assistant', content: 'Session active. Ready for input.' }]);
    }
  };

  const createNewSession = () => {
    setCurrentSessionId(null);
    setMessages([{ role: 'assistant', content: 'System initialized. Awaiting input.' }]);
  };

  const handleSend = async () => {
    if(!input.trim()) return;
    const reqText = input;
    setMessages(prev => [...prev, { role: 'user', content: reqText }]);
    setInput('');
    
    setMessages(prev => [...prev, { role: 'assistant', content: 'Processing core heuristics...' }]);

    try {
      let activeSessionId = currentSessionId;
      
      if (!activeSessionId && userId) {
        const titleText = reqText.length > 25 ? reqText.substring(0, 22) + '...' : reqText;
        const { data: newSess, error: sessErr } = await insforge.database
          .from('chat_sessions')
          .insert([{ user_id: userId, title: titleText }])
          .select('id')
          .single();
          
        if (!sessErr && newSess) {
          activeSessionId = newSess.id;
          setCurrentSessionId(activeSessionId);
          setSessions(prev => [{ id: activeSessionId as string, title: titleText }, ...prev]);
        }
      }

      if (activeSessionId) {
        await insforge.database.from('messages').insert([{
          session_id: activeSessionId,
          role: 'user',
          content: reqText
        }]);
      }

      const formattedMessages = messages
        .filter(m => !m.content.includes('System initialized') && !m.content.includes('Processing core heuristics...') && !m.content.includes('Loading matrix log...'))
        .concat([{ role: 'user', content: reqText }])
        .map(m => ({ role: m.role as 'user' | 'assistant', content: m.content }));

      const completion = await insforge.ai.chat.completions.create({
        model: selectedModel,
        messages: formattedMessages
      });
      
      const reply = completion?.choices?.[0]?.message?.content || "Matrix parsing failed: Empty response.";
      
      if (activeSessionId) {
        await insforge.database.from('messages').insert([{
          session_id: activeSessionId,
          role: 'assistant',
          content: reply,
          model: selectedModel
        }]);
      }

      setMessages(prev => {
        const newMsg = [...prev];
        newMsg[newMsg.length - 1] = { role: 'assistant', content: reply };
        return newMsg;
      });
    } catch(err: any) {
      setMessages(prev => {
        const newMsg = [...prev];
        newMsg[newMsg.length - 1] = { role: 'assistant', content: `System Exception: ${err.message}` };
        return newMsg;
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 h-[calc(100vh-8rem)] flex gap-6">
      {/* Sidebar */}
      <GlassPanel className="w-1/4 h-full flex flex-col">
        <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
          <h2 className="font-orbitron font-bold text-neon-light tracking-wider">HISTORY</h2>
          <button onClick={createNewSession} className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-neon-light border border-transparent hover:border-white/10 transition-colors" title="New Session">
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {sessions.map(s => (
            <div 
              key={s.id} 
              onClick={() => switchSession(s.id)}
              className={`p-3 rounded-lg cursor-pointer border transition-colors flex items-center gap-3 ${currentSessionId === s.id ? 'bg-white/10 border-white/30 shadow-[0_0_10px_rgba(255,255,255,0.1)]' : 'bg-white/5 hover:bg-white/10 border-transparent hover:border-white/10'}`}
            >
              <MessageSquare className={`w-4 h-4 flex-shrink-0 ${currentSessionId === s.id ? 'text-neon-light' : 'text-neon-dark/70'}`} />
              <span className="text-sm text-white/80 truncate w-full font-medium">{s.title}</span>
            </div>
          ))}
          {sessions.length === 0 && !isInitializing && (
             <div className="text-center p-4 text-white/40 text-xs italic border border-dashed border-white/10 rounded-lg">No active matrices.</div>
          )}
        </div>
      </GlassPanel>

      {/* Main Chat Area */}
      <GlassPanel className="flex-1 h-full flex flex-col relative">
        <div className="absolute top-4 right-4 flex gap-2">
          <select 
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            className="text-[10px] font-orbitron bg-black border border-neon-light text-neon-light px-3 py-1 rounded-full font-bold focus:outline-none focus:shadow-[0_0_10px_rgba(182,229,237,0.5)] appearance-none cursor-pointer text-center z-10 hover:shadow-[0_0_15px_rgba(182,229,237,0.7)] transition-all"
          >
            {availableModels.map(model => (
              <option key={model} value={model}>{model.split('/')[1].toUpperCase()}</option>
            ))}
          </select>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-6 pt-12">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-4 rounded-xl ${msg.role === 'user' ? 'bg-primary-gradient text-black ml-auto' : 'bg-white/10 border border-white/10 text-white'} shadow-lg backdrop-blur-sm`}>
                <p className="text-sm leading-relaxed font-medium whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Input Box */}
        <div className="p-4 mt-auto">
          <div className="relative flex items-center">
            <input 
              className="w-full bg-black/40 border border-neon-dark/30 rounded-full px-6 py-4 text-white placeholder-white/40 focus:outline-none focus:border-neon-light focus:shadow-[0_0_15px_rgba(182,229,237,0.3)] transition-all"
              placeholder="Initialize command sequence..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
            />
            <button 
              onClick={handleSend}
              className="absolute right-2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-neon-light transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </GlassPanel>
    </div>
  );
}
