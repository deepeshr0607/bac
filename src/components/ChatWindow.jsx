import { useEffect, useMemo, useRef, useState } from 'react';

export default function ChatWindow({
  currentUserId,
  otherUser,
  messages,
  onSend,
  onBack,
  isMobile,
}) {
  const [text, setText] = useState('');
  const endRef = useRef(null);

  const canSend = useMemo(() => text.trim().length > 0 && otherUser?.id, [text, otherUser?.id]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages?.length, otherUser?.id]);

  const handleSend = async () => {
    if (!canSend) return;
    const toSend = text.trim();
    setText('');
    await onSend?.(toSend);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!otherUser) {
    return (
      <div className="msg-empty">
        <div className="msg-empty-icon">💬</div>
        <h2>Select a conversation</h2>
        <p>Choose a user from the left to start chatting.</p>
      </div>
    );
  }

  return (
    <div className="chat">
      <div className="chat-header">
        {isMobile && (
          <button className="chat-back" onClick={onBack} aria-label="Back to conversations">
            ←
          </button>
        )}
        <div className="chat-title">
          <div className="chat-name">{otherUser.name || otherUser.email || `User #${otherUser.id}`}</div>
          <div className="chat-sub">Chat</div>
        </div>
      </div>

      <div className="chat-body">
        {(messages || []).map((m) => {
          const mine = Number(m.sender_id) === Number(currentUserId);
          return (
            <div key={m.id} className={`chat-row ${mine ? 'mine' : 'theirs'}`}>
              <div className={`chat-bubble ${mine ? 'mine' : 'theirs'}`}>
                <div className="chat-text">{m.message_text}</div>
                <div className="chat-time">
                  {m.created_at ? new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      <div className="chat-input">
        <textarea
          className="chat-textarea"
          placeholder="Type a message…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
        />
        <button className="btn-primary-small" onClick={handleSend} disabled={!canSend}>
          Send
        </button>
      </div>
    </div>
  );
}

