import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import PillarCard from '@/components/dashboard/PillarCard';
import UserCard from '@/components/dashboard/UserCard';
import Sidebar from '@/components/dashboard/Sidebar';
import AIAssistant from '@/components/dashboard/AIAssistant';
import { pillars, mockUsers } from '@/data/mockData';
import { useStore } from '@/store/useStore';

const Dashboard = () => {
  const { selectedPillar, currentUser } = useStore();

  // Filter users based on selected pillar
  const filteredUsers = selectedPillar
    ? mockUsers.filter((user) => user.pillars.includes(selectedPillar))
    : mockUsers;

  // Sort by compatibility
  const sortedUsers = [...filteredUsers].sort(
    (a, b) => (b.compatibility || 0) - (a.compatibility || 0)
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">
            Olá, {currentUser?.name?.split(' ')[0] || 'Visitante'}! 👋
          </h1>
          <p className="text-muted-foreground">
            Descubra novas conexões e oportunidades
          </p>
        </motion.div>

        {/* Pillars Section */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-4">Os 4 Pilares</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {pillars.map((pillar, index) => (
              <PillarCard key={pillar.id} {...pillar} index={index} />
            ))}
          </div>
          {selectedPillar && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 text-sm text-muted-foreground"
            >
              Mostrando conexões relacionadas a:{' '}
              <span className="text-primary font-medium">
                {pillars.find((p) => p.id === selectedPillar)?.name}
              </span>
            </motion.p>
          )}
        </section>

        <div className="flex gap-8">
          {/* Main Feed */}
          <section className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Sugestões para Você</h2>
              <span className="text-sm text-muted-foreground">
                {sortedUsers.length} profissionais encontrados
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {sortedUsers.slice(0, 12).map((user, index) => (
                <UserCard key={user.id} user={user} index={index} />
              ))}
            </div>

            {sortedUsers.length > 12 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center mt-8"
              >
                <button className="text-primary hover:underline font-medium">
                  Ver mais conexões
                </button>
              </motion.div>
            )}
          </section>

          {/* Sidebar - Hidden on mobile */}
          <div className="hidden xl:block">
            <Sidebar />
          </div>
        </div>
      </main>

      {/* AI Assistant */}
      <AIAssistant />
    </div>
  );
};

export default Dashboard;
