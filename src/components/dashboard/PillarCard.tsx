import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';

interface PillarCardProps {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  index: number;
}

const PillarCard = ({ id, name, icon, color, description, index }: PillarCardProps) => {
  const { selectedPillar, setSelectedPillar } = useStore();
  const isSelected = selectedPillar === id;

  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => setSelectedPillar(isSelected ? null : id)}
      className={`pillar-card text-left w-full bg-gradient-to-br ${color} text-white ${
        isSelected ? 'ring-4 ring-white/30 shadow-glow-lg' : ''
      }`}
    >
      <span className="text-4xl mb-3 block">{icon}</span>
      <h3 className="text-xl font-bold mb-1">{name}</h3>
      <p className="text-sm text-white/80">{description}</p>
      
      {isSelected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-3 right-3 w-6 h-6 rounded-full bg-white/20 flex items-center justify-center"
        >
          <span className="text-xs">✓</span>
        </motion.div>
      )}
    </motion.button>
  );
};

export default PillarCard;
