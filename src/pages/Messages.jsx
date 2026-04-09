import { useEffect, useMemo, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ChatWindow from '../components/ChatWindow';
import { useAuth } from '../context/AuthContext';
import { conversationsAPI, messagesAPI } from '../services/api';

function useQuery() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

export default function Messages() {
  const { user } = useAuth();
  const query = useQuery();
  const navigate = useNavigate();

  const [conversations, setConversations] = useState([]);
  const [activeOtherId, setActiveOtherId] = useState(null);
  const [activeOtherUser, setActiveOtherUser] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [loadingChat, setLoadingChat] = useState(false);

  const isMobile = useMemo(() => window.matchMedia && window.matchMedia('(max-width: 768px)').matches, []);

  const propertyIdFromQuery = query.get('property') ? Number(query.get('property')) : null;
  const otherFromQuery = query.get('user') ? Number(query.get('user')) : null;

  const refreshConversations = async () => {
    if (!user?.id) return;
    const list = await conversationsAPI.getForUser(user.id);
    setConversations(Array.isArray(list) ? list : []);
  };

  const openConversation = async (otherUserId) => {
    if (!user?.id || !otherUserId) return;
    setActiveOtherId(Number(otherUserId));

    const conv = conversations.find((c) => Number(c.other_user_id) === Number(otherUserId));
    setActiveOtherUser(
      conv
        ? { id: conv.other_user_id, name: conv.other_user_name, email: conv.other_user_email }
        : { id: otherUserId }
    );

    setLoadingChat(true);
    try {
      const msgs = await messagesAPI.getChat(user.id, otherUserId);
      setChatMessages(Array.isArray(msgs) ? msgs : []);
      await refreshConversations(); // to update unread after mark-read
    } finally {
      setLoadingChat(false);
    }
  };

  useEffect(() => {
    if (!user?.id) return;
    refreshConversations();
  }, [user?.id]);

  useEffect(() => {
    if (!user?.id) return;
    if (otherFromQuery) openConversation(otherFromQuery);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, otherFromQuery]);

  useEffect(() => {
    if (!user?.id) return;
    const timer = setInterval(async () => {
      await refreshConversations();
      if (activeOtherId) {
        const msgs = await messagesAPI.getChat(user.id, activeOtherId);
        setChatMessages(Array.isArray(msgs) ? msgs : []);
      }
    }, 3000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, activeOtherId]);

  if (!user) return <Navigate to="/login" replace />;

  const activeConversation = conversations.find((c) => Number(c.other_user_id) === Number(activeOtherId));
  const totalUnread = conversations.reduce((sum, c) => sum + (Number(c.unread_count) || 0), 0);

  const handleSend = async (text) => {
    if (!activeOtherId) return;
    await messagesAPI.send({
      receiver_id: activeOtherId,
      message_text: text,
      property_id: propertyIdFromQuery || activeConversation?.property_id || null,
    });

    const msgs = await messagesAPI.getChat(user.id, activeOtherId);
    setChatMessages(Array.isArray(msgs) ? msgs : []);
    await refreshConversations();
  };

  const showList = !isMobile || !activeOtherId;
  const showChat = !isMobile || !!activeOtherId;

  return (
    <>
      <Navbar />
      <main className="msg-page">
        <div className="msg-shell">
          <div className="msg-header">
            <div>
              <h1>Messages</h1>
              <p>{totalUnread > 0 ? `${totalUnread} unread message${totalUnread === 1 ? '' : 's'}` : 'All caught up'}</p>
            </div>
            <button className="btn-outline-small" onClick={() => navigate('/dashboard')}>
              Back to Dashboard
            </button>
          </div>

          <div className="msg-layout">
            {showList && (
              <aside className="msg-list">
                <div className="msg-list-title">Conversations</div>
                {conversations.length === 0 ? (
                  <div className="msg-list-empty">No conversations yet.</div>
                ) : (
                  <div className="msg-items">
                    {conversations.map((c) => {
                      const active = Number(c.other_user_id) === Number(activeOtherId);
                      const unread = Number(c.unread_count) || 0;
                      return (
                        <button
                          key={c.other_user_id}
                          className={`msg-item ${active ? 'active' : ''}`}
                          onClick={() => openConversation(c.other_user_id)}
                        >
                          <div className="msg-item-top">
                            <div className="msg-item-name">{c.other_user_name || c.other_user_email || `User #${c.other_user_id}`}</div>
                            <div className="msg-item-time">
                              {c.last_message_at ? new Date(c.last_message_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                            </div>
                          </div>
                          <div className="msg-item-bottom">
                            <div className="msg-item-last">{c.last_message || ''}</div>
                            {unread > 0 && <span className="msg-unread-badge">{unread}</span>}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </aside>
            )}

            {showChat && (
              <section className="msg-chat">
                {loadingChat ? (
                  <div className="msg-loading">Loading chat…</div>
                ) : (
                  <ChatWindow
                    currentUserId={user.id}
                    otherUser={activeOtherUser}
                    messages={chatMessages}
                    onSend={handleSend}
                    onBack={() => setActiveOtherId(null)}
                    isMobile={isMobile}
                  />
                )}
              </section>
            )}
          </div>
        </div>
      </main>
    </>
  );
}

