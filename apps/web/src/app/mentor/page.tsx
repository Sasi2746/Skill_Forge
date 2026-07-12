'use client';

import { useState, useRef, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { mentorApi } from '@/lib/api';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
}

const quickActions = [
  '📋 Create a roadmap for Google',
  '🧮 Explain dynamic programming',
  '📄 How to build a strong resume',
  '🏢 How to prepare for TCS NQT',
  '🎯 Common interview questions',
  '💡 Tips for competitive coding',
];

export default function MentorPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (content?: string) => {
    const msg = content || input.trim();
    if (!msg || loading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: msg,
      createdAt: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const res = await mentorApi.sendMessage(msg, sessionId || undefined);

      if (res.success && (res.data as any)?.message) {
        const data = res.data as any;
        setSessionId(data.sessionId);
        setMessages(prev => [...prev, {
          id: data.message.id,
          role: 'assistant',
          content: data.message.content,
          createdAt: data.message.createdAt,
        }]);
      } else {
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          role: 'assistant',
          content: 'Sorry, I couldn\'t process your request. Please try again.',
          createdAt: new Date().toISOString(),
        }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'assistant',
        content: 'Connection error. Please make sure the API server is running.',
        createdAt: new Date().toISOString(),
      }]);
    }

    setLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // Simple markdown-like rendering
  const renderContent = (content: string) => {
    return content
      .split('\n')
      .map((line, i) => {
        if (line.startsWith('## ')) return <h2 key={i}>{line.slice(3)}</h2>;
        if (line.startsWith('### ')) return <h3 key={i}>{line.slice(4)}</h3>;
        if (line.startsWith('- ') || line.startsWith('* '))
          return <li key={i}>{renderInline(line.slice(2))}</li>;
        if (line.match(/^\d+\.\s/))
          return <li key={i}>{renderInline(line.replace(/^\d+\.\s/, ''))}</li>;
        if (line.trim() === '') return <br key={i} />;
        return <p key={i}>{renderInline(line)}</p>;
      });
  };

  const renderInline = (text: string) => {
    // Bold: **text**
    const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**'))
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      if (part.startsWith('`') && part.endsWith('`'))
        return <code key={i}>{part.slice(1, -1)}</code>;
      return part;
    });
  };

  return (
    <DashboardLayout>
      <div className="chat-container card" style={{ padding: 0 }}>
        {/* Chat Messages */}
        <div className="chat-messages">
          {messages.length === 0 && (
            <div style={{ textAlign: 'center', padding: 'var(--space-3xl) var(--space-lg)' }}>
              <div style={{ fontSize: '4rem', marginBottom: 'var(--space-md)' }}>🤖</div>
              <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginBottom: 'var(--space-sm)' }}>
                Hi! I&apos;m <span className="gradient-text">PlacementGPT</span>
              </h2>
              <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-xl)', maxWidth: '500px', margin: '0 auto var(--space-xl)' }}>
                Your personal AI career mentor. Ask me anything about DSA, interviews, resume building, or career guidance.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)', justifyContent: 'center' }}>
                {quickActions.map(action => (
                  <button key={action} className="btn btn-secondary btn-sm"
                    onClick={() => sendMessage(action.replace(/^[^ ]+ /, ''))}>
                    {action}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map(msg => (
            <div key={msg.id} className={`chat-message ${msg.role}`}>
              {msg.role === 'assistant' ? renderContent(msg.content) : msg.content}
            </div>
          ))}

          {loading && (
            <div className="chat-message assistant">
              <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                <span className="animate-spin">⏳</span>
                <span style={{ color: 'var(--color-text-muted)' }}>Thinking...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Chat Input */}
        <div className="chat-input-container">
          <input
            className="input chat-input"
            placeholder="Ask me anything about placement preparation..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
            id="mentor-input"
          />
          <button
            className="btn btn-primary"
            onClick={() => sendMessage()}
            disabled={loading || !input.trim()}
            id="mentor-send"
          >
            {loading ? '⏳' : '📤'} Send
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
