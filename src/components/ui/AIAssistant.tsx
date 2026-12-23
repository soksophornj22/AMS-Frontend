import { useState } from 'react'
import { Bot, Send, Sparkles, X } from 'lucide-react'

export function AIAssistant() {
  const [open,setOpen] = useState(false)
  const [message,setMessage] = useState('')
  const [messages,setMessages] = useState<string[]>(['Hello! I can help you navigate AMS, summarize records, or answer policy questions.'])
  const send = () => { if (!message.trim()) return; setMessages(value => [...value, message.trim(), 'I’m ready to help. Please tell me which record or action you need.']); setMessage('') }
  return <>
    <button className="ai-button" onClick={() => setOpen(true)} aria-label="Open AI assistant"><Sparkles size={18}/><span>Ask AI</span></button>
    {open && <aside className="ai-panel"><header><div><div className="ai-icon"><Bot size={18}/></div><div><strong>AMS Assistant</strong><small><i/> Available</small></div></div><button onClick={() => setOpen(false)}><X size={18}/></button></header><div className="ai-messages">{messages.map((text,index)=><div className={index%2 ? 'ai-message user' : 'ai-message'} key={index}>{text}</div>)}</div><div className="ai-input"><input value={message} onChange={event=>setMessage(event.target.value)} onKeyDown={event=>event.key==='Enter'&&send()} placeholder="Ask about AMS..."/><button onClick={send}><Send size={16}/></button></div></aside>}
  </>
}
