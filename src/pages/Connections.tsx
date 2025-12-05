import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, UserPlus, MessageSquare, UserMinus } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { mockUsers, pillars } from '@/data/mockData';
import { useStore } from '@/store/useStore';
import AIAssistant from '@/components/dashboard/AIAssistant';
import { toast } from '@/hooks/use-toast';
import { Link } from 'react-router-dom';

const Connections = () => {
  const { connections, addConnection, removeConnection } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPillar, setSelectedPillar] = useState<string | null>(null);
  const [showConnected, setShowConnected] = useState(false);

  const allUsers = mockUsers;
  
  const filteredUsers = allUsers.filter((user) => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          user.profession.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPillar = selectedPillar ? user.pillars.includes(selectedPillar) : true;
    const matchesConnection = showConnected ? connections.includes(user.id) : true;
    return matchesSearch && matchesPillar && matchesConnection;
  });

  const sortedUsers = [...filteredUsers].sort(
    (a, b) => (b.compatibility || 0) - (a.compatibility || 0)
  );

  const handleConnect = (userId: string, userName: string) => {
    if (connections.includes(userId)) {
      removeConnection(userId);
      toast({
        title: 'Conexão removida',
        description: `Você se desconectou de ${userName}`
      });
    } else {
      addConnection(userId);
      toast({
        title: 'Conexão enviada!',
        description: `Você se conectou com ${userName}`
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">Conexões</h1>
          <p className="text-muted-foreground">
            Encontre e conecte-se com profissionais incríveis
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {[
            { label: 'Suas Conexões', value: connections.length },
            { label: 'Profissionais', value: mockUsers.length },
            { label: 'Online Agora', value: Math.floor(mockUsers.length * 0.6) },
            { label: 'Novas Hoje', value: 12 }
          ].map((stat, i) => (
            <div key={stat.label} className="bg-card rounded-2xl border border-border p-4 text-center">
              <p className="text-2xl font-bold gradient-text">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col md:flex-row gap-4 mb-8"
        >
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Buscar por nome ou profissão..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button
              variant={!showConnected ? 'gradient' : 'outline'}
              onClick={() => setShowConnected(false)}
            >
              Todos
            </Button>
            <Button
              variant={showConnected ? 'gradient' : 'outline'}
              onClick={() => setShowConnected(true)}
            >
              Minhas Conexões
            </Button>
          </div>
        </motion.div>

        {/* Pillar Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex gap-2 flex-wrap mb-8"
        >
          <Button
            variant={selectedPillar === null ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedPillar(null)}
          >
            <Filter className="w-4 h-4" />
            Todos os Pilares
          </Button>
          {pillars.map((pillar) => (
            <Button
              key={pillar.id}
              variant={selectedPillar === pillar.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedPillar(pillar.id)}
            >
              {pillar.icon} {pillar.name}
            </Button>
          ))}
        </motion.div>

        {/* Users Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedUsers.map((user, index) => {
            const isConnected = connections.includes(user.id);
            return (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03 }}
                className="bg-card rounded-2xl border border-border p-5 hover-lift"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-16 h-16 rounded-2xl object-cover"
                    />
                    {user.compatibility && user.compatibility >= 90 && (
                      <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full gradient-bg flex items-center justify-center">
                        <span className="text-xs text-white">⭐</span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold truncate">{user.name}</h3>
                    <p className="text-sm text-muted-foreground truncate">{user.profession}</p>
                    <p className="text-xs text-muted-foreground">{user.location}</p>
                  </div>
                  {user.compatibility && (
                    <div className={`px-2 py-1 rounded-lg text-xs font-bold ${
                      user.compatibility >= 90
                        ? 'bg-green-500/10 text-green-600'
                        : user.compatibility >= 80
                        ? 'bg-primary/10 text-primary'
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {user.compatibility}%
                    </div>
                  )}
                </div>

                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {user.bio}
                </p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {user.skills.slice(0, 3).map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 rounded-md bg-muted text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="flex gap-2">
                  <Button
                    variant={isConnected ? 'outline' : 'gradient'}
                    size="sm"
                    className="flex-1"
                    onClick={() => handleConnect(user.id, user.name)}
                  >
                    {isConnected ? (
                      <>
                        <UserMinus className="w-4 h-4" />
                        Conectado
                      </>
                    ) : (
                      <>
                        <UserPlus className="w-4 h-4" />
                        Conectar
                      </>
                    )}
                  </Button>
                  {isConnected && (
                    <Link to="/messages">
                      <Button variant="outline" size="sm">
                        <MessageSquare className="w-4 h-4" />
                      </Button>
                    </Link>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {sortedUsers.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <UserPlus className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Nenhuma conexão encontrada</h3>
            <p className="text-muted-foreground">
              Tente ajustar seus filtros de busca
            </p>
          </motion.div>
        )}
      </main>

      <AIAssistant />
    </div>
  );
};

export default Connections;
