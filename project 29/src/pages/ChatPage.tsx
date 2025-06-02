import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Send, Image as ImageIcon, User, Check, Clock } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'provider';
  timestamp: Date;
  status: 'sent' | 'delivered' | 'read';
}

const ChatPage = () => {
  const navigate = useNavigate();
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: 'مرحباً، أود الاستفسار عن خدمة إصلاح تسرب المياه',
      sender: 'user',
      timestamp: new Date(2025, 5, 20, 10, 30),
      status: 'read'
    },
    {
      id: 2,
      text: 'أهلاً بك! بالتأكيد، يمكنني مساعدتك. هل يمكنك وصف المشكلة بالتفصيل؟',
      sender: 'provider',
      timestamp: new Date(2025, 5, 20, 10, 31),
      status: 'read'
    },
    {
      id: 3,
      text: 'لدي تسرب في حنفية المطبخ، وأحتاج إلى إصلاحه في أقرب وقت ممكن',
      sender: 'user',
      timestamp: new Date(2025, 5, 20, 10, 32),
      status: 'read'
    },
    {
      id: 4,
      text: 'حسناً، يمكنني زيارتك اليوم في الساعة 2 مساءً. هل هذا الوقت مناسب لك؟',
      sender: 'provider',
      timestamp: new Date(2025, 5, 20, 10, 33),
      status: 'delivered'
    }
  ]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const message: Message = {
      id: messages.length + 1,
      text: newMessage,
      sender: 'user',
      timestamp: new Date(),
      status: 'sent'
    };

    setMessages([...messages, message]);
    setNewMessage('');

    // Simulate provider response
    setTimeout(() => {
      const response: Message = {
        id: messages.length + 2,
        text: 'حسناً، سأكون في انتظارك. شكراً لك!',
        sender: 'provider',
        timestamp: new Date(),
        status: 'sent'
      };
      setMessages(prev => [...prev, response]);
    }, 1000);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('ar-MA', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'sent':
        return <Check size={16} className="text-gray-400" />;
      case 'delivered':
        return <Check size={16} className="text-primary" />;
      case 'read':
        return (
          <div className="flex">
            <Check size={16} className="text-primary" />
            <Check size={16} className="text-primary -mr-1" />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Chat Header */}
      <div className="bg-white shadow-sm fixed top-0 right-0 left-0 z-10">
        <div className="container mx-auto px-4">
          <div className="h-16 flex items-center justify-between">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center text-text-secondary hover:text-primary transition-colors"
            >
              <ArrowRight size={20} className="ml-2" />
              <span>العودة</span>
            </button>

            <div className="flex items-center">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center ml-3">
                <User size={20} className="text-primary" />
              </div>
              <div>
                <h2 className="font-bold">أحمد محمد</h2>
                <div className="flex items-center text-sm text-success">
                  <div className="w-2 h-2 bg-success rounded-full ml-2"></div>
                  متصل الآن
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="container mx-auto px-4 pt-20 pb-24">
        <div className="max-w-3xl mx-auto">
          {/* System Message */}
          <div className="text-center my-4">
            <span className="bg-gray-100 text-text-secondary text-sm px-4 py-2 rounded-full">
              اليوم
            </span>
          </div>

          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex mb-4 ${
                message.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {message.sender === 'provider' && (
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center ml-2">
                  <User size={16} className="text-primary" />
                </div>
              )}

              <div
                className={`max-w-[70%] ${
                  message.sender === 'user'
                    ? 'bg-primary text-white rounded-l-lg rounded-tr-lg'
                    : 'bg-white text-text-primary rounded-r-lg rounded-tl-lg'
                } p-3 shadow-sm`}
              >
                <p className="mb-1">{message.text}</p>
                <div className="flex items-center justify-end text-xs mt-1">
                  <span className={message.sender === 'user' ? 'text-white/80' : 'text-text-secondary'}>
                    {formatTime(message.timestamp)}
                  </span>
                  {message.sender === 'user' && (
                    <span className="mr-2">{getStatusIcon(message.status)}</span>
                  )}
                </div>
              </div>

              {message.sender === 'user' && (
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mr-2">
                  <User size={16} className="text-primary" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Message Input */}
      <div className="fixed bottom-0 right-0 left-0 bg-white border-t shadow-sm">
        <div className="container mx-auto px-4">
          <form onSubmit={handleSendMessage} className="max-w-3xl mx-auto py-4">
            <div className="flex items-center">
              <button
                type="button"
                className="p-2 text-text-secondary hover:text-primary transition-colors ml-2"
              >
                <ImageIcon size={24} />
              </button>

              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="اكتب رسالتك..."
                className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
              />

              <button
                type="submit"
                className="p-2 text-primary hover:text-primary/80 transition-colors mr-2"
                disabled={!newMessage.trim()}
              >
                <Send size={24} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;