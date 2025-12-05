import { motion } from 'framer-motion';
import { MapPin, UserPlus, Eye, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { User } from '@/data/mockData';
import { useStore } from '@/store/useStore';
import { toast } from '@/hooks/use-toast';

interface UserCardProps {
  user: User;
  index: number;
}

const UserCard = ({ user, index }: UserCardProps) => {
  const { connections, addConnection, removeConnection } = useStore();
  const isConnected = connections.includes(user.id);

  const handleConnect = () => {
    if (isConnected) {
      removeConnection(user.id);
      toast({
        title: 'Conexão removida',
        description: `Você se desconectou de ${user.name}`
      });
    } else {
      addConnection(user.id);
      toast({
        title: 'Conexão enviada!',
        description: `Você se conectou com ${user.name}`
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="card-interactive group"
    >
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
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

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-lg truncate group-hover:text-primary transition-colors">
            {user.name}
          </h3>
          <p className="text-sm text-muted-foreground truncate">{user.profession}</p>
          <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
            <MapPin className="w-3 h-3" />
            {user.location}
          </div>
        </div>

        {/* Compatibility Badge */}
        {user.compatibility && (
          <div className="flex-shrink-0">
            <div
              className={`px-2 py-1 rounded-lg text-xs font-bold ${
                user.compatibility >= 90
                  ? 'bg-success/10 text-success'
                  : user.compatibility >= 80
                  ? 'bg-primary/10 text-primary'
                  : 'bg-muted text-muted-foreground'
              }`}
            >
              {user.compatibility}%
            </div>
          </div>
        )}
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-1 mt-4">
        {user.skills.slice(0, 3).map((skill) => (
          <span
            key={skill}
            className="px-2 py-1 rounded-md bg-muted text-xs font-medium"
          >
            {skill}
          </span>
        ))}
        {user.skills.length > 3 && (
          <span className="px-2 py-1 rounded-md bg-muted text-xs text-muted-foreground">
            +{user.skills.length - 3}
          </span>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-2 mt-4">
        <Button
          variant={isConnected ? 'outline' : 'gradient'}
          size="sm"
          className="flex-1"
          onClick={handleConnect}
        >
          {isConnected ? (
            <>
              <Check className="w-4 h-4" />
              Conectado
            </>
          ) : (
            <>
              <UserPlus className="w-4 h-4" />
              Conectar
            </>
          )}
        </Button>
        <Button variant="outline" size="sm">
          <Eye className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
};

export default UserCard;
