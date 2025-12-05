import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Send, Phone, Video, MoreVertical, Smile, Paperclip, Check, CheckCheck } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { mockConversations, mockUsers } from '@/data/mockData';
import AIAssistant from '@/components/dashboard/AIAssistant';

interface Message {
  id: string;
  content: string;
  sent: boolean;
  time: string;
  read: boolean;
}

const mockMessages: Message[] = [
  { id: '1', content: 'Olá! Vi seu perfil e adorei o seu trabalho', sent: false, time: '10:00', read: true },
  { id: '2', content: 'Obrigado! Fico feliz que gostou 😊', sent: true, time: '10:05', read: true },
  { id: '3', content: 'Estou trabalhando num projeto que pode ser interessante para você', sent: false, time: '10:10', read: true },
  { id: '4', content: 'Conta mais! Estou curioso', sent: true, time: '10:12', read: true },
  { id: '5', content: 'É uma plataforma de educação para jovens angolanos. Precisamos de um designer UX/UI experiente', sent: false, time: '10:15', read: true },
  { id: '6', content: 'Isso parece incrível! Adoraria saber mais sobre os detalhes do projeto', sent: true, time: '10:20', read: true },
  { id: '7', content: 'Adorei a sua proposta de colaboração!', sent: false, time: '10:30', read: true },
];

const Messages = () => {
  const [selectedConversation, setSelectedConversation] = useState(mockConversations[0]);
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSend = () => {
    if (!newMessage.trim()) return;
    
    const message: Message = {
      id: Date.now().toString(),
      content: newMessage,
      sent: true,
      time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      read: false
    };

    setMessages([...messages, message]);
    setNewMessage('');

    // Simulate reply
    setTimeout(() => {
      const replies = [
        'Que interessante! Vamos conversar mais sobre isso.',
        'Concordo totalmente!',
        'Podemos marcar uma call para discutir melhor?',
        'Ótima ideia! 🎉'
      ];
      const reply: Message = {
        id: (Date.now() + 1).toString(),
        content: replies[Math.floor(Math.random() * replies.length)],
        sent: false,
        time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        read: true
      };
      setMessages(prev => [...prev, reply]);
    }, 2000);
  };

  const filteredConversations = mockConversations.filter((conv) =>
    conv.participant.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl border border-border overflow-hidden h-[calc(100vh-160px)]"
        >
          <div className="flex h-full">
            {/* Conversations List */}
            <div className="w-80 border-r border-border flex flex-col">
              <div className="p-4 border-b border-border">
                <h2 className="text-xl font-bold mb-4">Mensagens</h2>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar conversas..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto">
                {filteredConversations.map((conv) => (
                  <button
                    key={conv.id}
                    onClick={() => setSelectedConversation(conv)}
                    className={`w-full p-4 flex items-center gap-3 hover:bg-muted transition-colors ${
                      selectedConversation?.id === conv.id ? 'bg-muted' : ''
                    }`}
                  >
                    <div className="relative">
                      <img
                        src={conv.participant.avatar}
                        alt={conv.participant.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-success border-2 border-card" />
                    </div>
                    <div className="flex-1 min-w-0 text-left">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium truncate">{conv.participant.name}</h3>
                        <span className="text-xs text-muted-foreground">{conv.timestamp}</span>
                      </div>
                      <p className="text-sm text-muted-foreground truncate">{conv.lastMessage}</p>
                    </div>
                    {conv.unread > 0 && (
                      <span className="w-5 h-5 rounded-full gradient-bg text-white text-xs flex items-center justify-center">
                        {conv.unread}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col">
              {selectedConversation ? (
                <>
                  {/* Chat Header */}
                  <div className="p-4 border-b border-border flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={selectedConversation.participant.avatar}
                        alt={selectedConversation.participant.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="font-semibold">{selectedConversation.participant.name}</h3>
                        <p className="text-xs text-success">Online agora</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon">
                        <Phone className="w-5 h-5" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Video className="w-5 h-5" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map((message) => (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex ${message.sent ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[70%] px-4 py-2 rounded-2xl ${
                            message.sent
                              ? 'bg-gradient-to-r from-primary to-accent text-white rounded-br-md'
                              : 'bg-muted rounded-bl-md'
                          }`}
                        >
                          <p>{message.content}</p>
                          <div className={`flex items-center justify-end gap-1 mt-1 ${
                            message.sent ? 'text-white/70' : 'text-muted-foreground'
                          }`}>
                            <span className="text-xs">{message.time}</span>
                            {message.sent && (
                              message.read ? (
                                <CheckCheck className="w-4 h-4" />
                              ) : (
                                <Check className="w-4 h-4" />
                              )
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Input Area */}
                  <div className="p-4 border-t border-border">
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon">
                        <Paperclip className="w-5 h-5" />
                      </Button>
                      <Input
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Digite sua mensagem..."
                        className="flex-1"
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                      />
                      <Button variant="ghost" size="icon">
                        <Smile className="w-5 h-5" />
                      </Button>
                      <Button variant="gradient" size="icon" onClick={handleSend}>
                        <Send className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center text-muted-foreground">
                  Selecione uma conversa para começar
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </main>

      <AIAssistant />
    </div>
  );
};

export default Messages;
