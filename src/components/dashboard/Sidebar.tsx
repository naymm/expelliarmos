import { motion } from 'framer-motion';
import { Users, Calendar, TrendingUp, Briefcase, UsersRound } from 'lucide-react';
import { mockGroups, mockUsers } from '@/data/mockData';
import { useStore } from '@/store/useStore';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  const { connections, currentUser } = useStore();

  const stats = [
    { label: 'Conexões', value: connections.length, icon: Users, color: 'text-primary' },
    { label: 'Projetos', value: 3, icon: Briefcase, color: 'text-secondary' },
    { label: 'Grupos', value: 5, icon: UsersRound, color: 'text-success' }
  ];

  const suggestedGroups = mockGroups.slice(0, 3);
  const upcomingEvents = [
    { id: 1, title: 'Workshop: Design Thinking', date: '15 Jan', time: '14:00' },
    { id: 2, title: 'Meetup Startups Angola', date: '18 Jan', time: '18:00' },
    { id: 3, title: 'Webinar: IA no Marketing', date: '22 Jan', time: '10:00' }
  ];

  return (
    <aside className="w-80 flex-shrink-0 space-y-6">
      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-card rounded-2xl border border-border p-5"
      >
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          Suas Estatísticas
        </h3>
        <div className="space-y-4">
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl bg-muted flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <span className="text-sm text-muted-foreground">{stat.label}</span>
              </div>
              <span className="text-xl font-bold">{stat.value}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Suggested Groups */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card rounded-2xl border border-border p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold flex items-center gap-2">
            <UsersRound className="w-5 h-5 text-secondary" />
            Grupos Sugeridos
          </h3>
          <Link to="/groups" className="text-sm text-primary hover:underline">
            Ver todos
          </Link>
        </div>
        <div className="space-y-3">
          {suggestedGroups.map((group) => (
            <div
              key={group.id}
              className="flex items-center gap-3 p-2 rounded-xl hover:bg-muted transition-colors cursor-pointer"
            >
              <img
                src={group.image}
                alt={group.name}
                className="w-12 h-12 rounded-xl object-cover"
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-sm truncate">{group.name}</h4>
                <p className="text-xs text-muted-foreground">{group.members} membros</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Events */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-card rounded-2xl border border-border p-5"
      >
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-warning" />
          Próximos Eventos
        </h3>
        <div className="space-y-3">
          {upcomingEvents.map((event) => (
            <div
              key={event.id}
              className="flex items-start gap-3 p-2 rounded-xl hover:bg-muted transition-colors cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex flex-col items-center justify-center">
                <span className="text-xs font-bold text-primary">{event.date.split(' ')[0]}</span>
                <span className="text-[10px] text-primary">{event.date.split(' ')[1]}</span>
              </div>
              <div>
                <h4 className="font-medium text-sm">{event.title}</h4>
                <p className="text-xs text-muted-foreground">{event.time}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </aside>
  );
};

export default Sidebar;
