import { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, MapPin, Edit, Users, Briefcase, Calendar, Settings, LogOut, Check, X } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useStore } from '@/store/useStore';
import AIAssistant from '@/components/dashboard/AIAssistant';
import { toast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const navigate = useNavigate();
  const { currentUser, connections, logout } = useStore();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: currentUser?.name || 'Novo Usuário',
    profession: currentUser?.profession || 'Profissional',
    bio: currentUser?.bio || 'Adicione uma bio para se apresentar',
    location: currentUser?.location || 'Angola'
  });

  const handleSave = () => {
    setIsEditing(false);
    toast({
      title: 'Perfil atualizado!',
      description: 'Suas alterações foram salvas'
    });
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    toast({
      title: 'Até logo!',
      description: 'Você saiu da sua conta'
    });
  };

  const stats = [
    { label: 'Conexões', value: connections.length, icon: Users },
    { label: 'Projetos', value: 3, icon: Briefcase },
    { label: 'Membro desde', value: 'Jan 2024', icon: Calendar }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-3xl border border-border overflow-hidden mb-8"
        >
          {/* Cover */}
          <div className="h-48 gradient-bg relative">
            <div className="absolute inset-0 bg-black/20" />
          </div>

          {/* Profile Info */}
          <div className="px-8 pb-8 -mt-16 relative">
            <div className="flex flex-col md:flex-row md:items-end gap-6">
              {/* Avatar */}
              <div className="relative">
                <img
                  src={currentUser?.avatar || 'https://scontent.flad1-1.fna.fbcdn.net/v/t39.30808-6/467740097_2031126700639847_5316753035362348453_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeEjYV2aZsXExrB1xUyGDtAmm737wtjp16ibvfvC2OnXqCzV0imvbsxrpxFxHCSD7N3DFbqadVk130KI9stZwhaa&_nc_ohc=KJa4CggWybwQ7kNvwG4QrYj&_nc_oc=Adnic8-iyScMA-mjbeQgXuxmjxQtqTrwAHAUF5VxTcPQ47GZP0eCrfHdXhrRhNroKC0&_nc_zt=23&_nc_ht=scontent.flad1-1.fna&_nc_gid=A1HwJrfCAQDCue_vtVeYZw&oh=00_Afk1cSb0YL57ekJPGDn9Ee9vPLU2XcwagbNQWP8FL4i8sQ&oe=6938C595'}
                  alt="Profile"
                  className="w-32 h-32 rounded-3xl border-4 border-card object-cover"
                />
                <button className="absolute bottom-2 right-2 w-10 h-10 rounded-full gradient-bg text-white flex items-center justify-center hover:scale-110 transition-transform">
                  <Camera className="w-5 h-5" />
                </button>
              </div>

              {/* Info */}
              <div className="flex-1">
                {isEditing ? (
                  <div className="space-y-3">
                    <Input
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="text-2xl font-bold"
                    />
                    <Input
                      value={formData.profession}
                      onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                    />
                  </div>
                ) : (
                  <>
                    <h1 className="text-2xl font-bold">{formData.name}</h1>
                    <p className="text-muted-foreground">{formData.profession}</p>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                      <MapPin className="w-4 h-4" />
                      {formData.location}
                    </div>
                  </>
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                {isEditing ? (
                  <>
                    <Button variant="gradient" onClick={handleSave}>
                      <Check className="w-4 h-4" />
                      Salvar
                    </Button>
                    <Button variant="outline" onClick={() => setIsEditing(false)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </>
                ) : (
                  <>
                    <Button variant="gradient" onClick={() => setIsEditing(true)}>
                      <Edit className="w-4 h-4" />
                      Editar Perfil
                    </Button>
                    <Button variant="outline" size="icon">
                      <Settings className="w-5 h-5" />
                    </Button>
                  </>
                )}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center p-4 rounded-2xl bg-muted/50">
                  <stat.icon className="w-5 h-5 mx-auto mb-2 text-primary" />
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bio Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card rounded-2xl border border-border p-6 mb-8"
        >
          <h2 className="font-semibold mb-4">Sobre</h2>
          {isEditing ? (
            <textarea
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="w-full p-3 rounded-xl border border-border bg-muted/50 min-h-[100px] resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          ) : (
            <p className="text-muted-foreground">{formData.bio}</p>
          )}
        </motion.div>

        {/* Skills & Interests */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card rounded-2xl border border-border p-6"
          >
            <h2 className="font-semibold mb-4">Competências</h2>
            <div className="flex flex-wrap gap-2">
              {(currentUser?.skills || ['Design', 'UX/UI', 'Figma', 'Prototipagem']).map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-card rounded-2xl border border-border p-6"
          >
            <h2 className="font-semibold mb-4">Interesses</h2>
            <div className="flex flex-wrap gap-2">
              {(currentUser?.interests || ['Tecnologia', 'Inovação', 'Arte', 'Startups']).map((interest) => (
                <span
                  key={interest}
                  className="px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-medium"
                >
                  {interest}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Logout */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <Button variant="outline" onClick={handleLogout} className="text-destructive hover:bg-destructive/10">
            <LogOut className="w-4 h-4" />
            Sair da Conta
          </Button>
        </motion.div>
      </main>

      <AIAssistant />
    </div>
  );
};

export default Profile;
