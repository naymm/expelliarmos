import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Lightbulb, Code, Rocket, Users, Calendar, Search, Filter } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { mockProjects, pillars } from '@/data/mockData';
import AIAssistant from '@/components/dashboard/AIAssistant';

const statusConfig = {
  idea: { label: 'Ideia', icon: Lightbulb, color: 'bg-yellow-500/10 text-yellow-600' },
  development: { label: 'Em Desenvolvimento', icon: Code, color: 'bg-blue-500/10 text-blue-600' },
  launched: { label: 'Lançado', icon: Rocket, color: 'bg-green-500/10 text-green-600' }
};

const Projects = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);

  const filteredProjects = mockProjects.filter((project) => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus ? project.status === selectedStatus : true;
    return matchesSearch && matchesStatus;
  });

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
            <h1 className="text-3xl font-bold mb-2">Projetos & Colaborações</h1>
            <p className="text-muted-foreground">
              Descubra projetos incríveis e encontre colaboradores
            </p>
          </div>
          <Button variant="gradient">
            <Plus className="w-5 h-5" />
            Criar Projeto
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
              placeholder="Buscar projetos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12"
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant={selectedStatus === null ? 'gradient' : 'outline'}
              onClick={() => setSelectedStatus(null)}
            >
              <Filter className="w-4 h-4" />
              Todos
            </Button>
            {Object.entries(statusConfig).map(([key, config]) => (
              <Button
                key={key}
                variant={selectedStatus === key ? 'gradient' : 'outline'}
                onClick={() => setSelectedStatus(key)}
              >
                <config.icon className="w-4 h-4" />
                {config.label}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Projects Timeline */}
        <div className="space-y-6">
          {filteredProjects.map((project, index) => {
            const status = statusConfig[project.status];
            const pillar = pillars.find((p) => p.id === project.pillar);

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl border border-border p-6 hover-lift"
              >
                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                  {/* Status Badge */}
                  <div className="flex-shrink-0">
                    <div className={`w-14 h-14 rounded-2xl ${status.color} flex items-center justify-center`}>
                      <status.icon className="w-7 h-7" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold">{project.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${status.color}`}>
                        {status.label}
                      </span>
                      {pillar && (
                        <span className="px-3 py-1 rounded-full bg-muted text-xs font-medium">
                          {pillar.icon} {pillar.name}
                        </span>
                      )}
                    </div>

                    <p className="text-muted-foreground mb-4">{project.description}</p>

                    {/* Meta info */}
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <img
                          src={project.author.avatar}
                          alt={project.author.name}
                          className="w-6 h-6 rounded-full"
                        />
                        <span>{project.author.name}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(project.createdAt).toLocaleDateString('pt-BR')}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {project.collaborators.length + 1} colaboradores
                      </div>
                    </div>
                  </div>

                  {/* Collaborators */}
                  <div className="flex-shrink-0">
                    <div className="flex -space-x-3">
                      {[project.author, ...project.collaborators].slice(0, 4).map((user, i) => (
                        <img
                          key={user.id}
                          src={user.avatar}
                          alt={user.name}
                          className="w-10 h-10 rounded-full border-2 border-card"
                          title={user.name}
                        />
                      ))}
                      {project.collaborators.length > 3 && (
                        <div className="w-10 h-10 rounded-full bg-muted border-2 border-card flex items-center justify-center text-xs font-medium">
                          +{project.collaborators.length - 3}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action */}
                  <Button variant="outline" className="flex-shrink-0">
                    Ver Detalhes
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Lightbulb className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Nenhum projeto encontrado</h3>
            <p className="text-muted-foreground mb-4">
              Seja o primeiro a criar um projeto incrível!
            </p>
            <Button variant="gradient">
              <Plus className="w-5 h-5" />
              Criar Projeto
            </Button>
          </motion.div>
        )}
      </main>

      <AIAssistant />
    </div>
  );
};

export default Projects;
