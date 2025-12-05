import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Users, Plus, Filter } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { mockGroups, pillars } from '@/data/mockData';
import AIAssistant from '@/components/dashboard/AIAssistant';
import { toast } from '@/hooks/use-toast';

const Groups = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPillar, setSelectedPillar] = useState<string | null>(null);
  const [joinedGroups, setJoinedGroups] = useState<string[]>(['1', '3']);

  const filteredGroups = mockGroups.filter((group) => {
    const matchesSearch = group.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPillar = selectedPillar ? group.pillar === selectedPillar : true;
    return matchesSearch && matchesPillar;
  });

  const handleJoinGroup = (groupId: string, groupName: string) => {
    if (joinedGroups.includes(groupId)) {
      setJoinedGroups(joinedGroups.filter((id) => id !== groupId));
      toast({
        title: 'Grupo deixado',
        description: `Você saiu do grupo ${groupName}`
      });
    } else {
      setJoinedGroups([...joinedGroups, groupId]);
      toast({
        title: 'Grupo entrado!',
        description: `Você entrou no grupo ${groupName}`
      });
    }
  };

  const getPillarColor = (pillarId: string) => {
    const pillar = pillars.find((p) => p.id === pillarId);
    return pillar?.color || 'from-gray-500 to-gray-600';
  };

  const getPillarIcon = (pillarId: string) => {
    const pillar = pillars.find((p) => p.id === pillarId);
    return pillar?.icon || '📌';
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8"
        >
          <div>
            <h1 className="text-3xl font-bold mb-2">Grupos Temáticos</h1>
            <p className="text-muted-foreground">
              Junte-se a comunidades de profissionais com interesses semelhantes
            </p>
          </div>
          <Button variant="gradient">
            <Plus className="w-5 h-5" />
            Criar Grupo
          </Button>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col md:flex-row gap-4 mb-8"
        >
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Buscar grupos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button
              variant={selectedPillar === null ? 'gradient' : 'outline'}
              onClick={() => setSelectedPillar(null)}
            >
              <Filter className="w-4 h-4" />
              Todos
            </Button>
            {pillars.map((pillar) => (
              <Button
                key={pillar.id}
                variant={selectedPillar === pillar.id ? 'gradient' : 'outline'}
                onClick={() => setSelectedPillar(pillar.id)}
              >
                {pillar.icon} {pillar.name}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Groups Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGroups.map((group, index) => {
            const isJoined = joinedGroups.includes(group.id);
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group bg-card rounded-2xl border border-border overflow-hidden hover-lift"
              >
                {/* Cover Image */}
                <div className="relative h-40">
                  <img
                    src={group.image}
                    alt={group.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${getPillarColor(group.pillar)} opacity-60`} />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium">
                      {getPillarIcon(group.pillar)} {pillars.find((p) => p.id === group.pillar)?.name}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white truncate">{group.name}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {group.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="w-4 h-4" />
                      {group.members.toLocaleString()} membros
                    </div>
                    <Button
                      variant={isJoined ? 'outline' : 'gradient'}
                      size="sm"
                      onClick={() => handleJoinGroup(group.id, group.name)}
                    >
                      {isJoined ? 'Membro' : 'Entrar'}
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {filteredGroups.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Users className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Nenhum grupo encontrado</h3>
            <p className="text-muted-foreground mb-4">
              Tente ajustar seus filtros ou criar um novo grupo
            </p>
            <Button variant="gradient">
              <Plus className="w-5 h-5" />
              Criar Grupo
            </Button>
          </motion.div>
        )}
      </main>

      <AIAssistant />
    </div>
  );
};

export default Groups;
