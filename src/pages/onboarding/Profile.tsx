import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, User, Briefcase, MapPin, FileText, Sparkles, Target, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useStore } from '@/store/useStore';
import { skillOptions, interestOptions, goalOptions } from '@/data/mockData';
import { toast } from '@/hooks/use-toast';

const steps = [
  { id: 1, title: 'Informações Básicas', icon: User },
  { id: 2, title: 'Competências', icon: Sparkles },
  { id: 3, title: 'Interesses', icon: Target },
  { id: 4, title: 'Objetivos', icon: Check }
];

const Profile = () => {
  const navigate = useNavigate();
  const { updateProfile, completeOnboarding, onboardingData } = useStore();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    profession: '',
    bio: '',
    location: 'Luanda, Angola',
    avatar: '',
    skills: [] as string[],
    interests: [] as string[],
    goals: [] as string[]
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleArrayItem = (field: 'skills' | 'interests' | 'goals', item: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].includes(item)
        ? prev[field].filter(i => i !== item)
        : [...prev[field], item]
    }));
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    updateProfile(formData);
    completeOnboarding();
    toast({
      title: 'Perfil criado!',
      description: 'Bem-vindo ao Expelliarmos'
    });
    navigate('/dashboard');
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.name.length > 0 && formData.profession.length > 0;
      case 2:
        return formData.skills.length >= 1;
      case 3:
        return formData.interests.length >= 1;
      case 4:
        return formData.goals.length >= 1;
      default:
        return true;
    }
  };

  return (
    <div className="min-h-screen gradient-bg-subtle py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                    currentStep >= step.id
                      ? 'gradient-bg text-white'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {currentStep > step.id ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <step.icon className="w-5 h-5" />
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`w-full h-1 mx-2 rounded-full transition-all duration-300 ${
                      currentStep > step.id ? 'gradient-bg' : 'bg-muted'
                    }`}
                    style={{ width: '60px' }}
                  />
                )}
              </div>
            ))}
          </div>
          <p className="text-center text-muted-foreground">
            Passo {currentStep} de 4: {steps[currentStep - 1].title}
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-card rounded-3xl p-8"
        >
          <AnimatePresence mode="wait">
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold text-center mb-6">Conte-nos sobre você</h2>
                
                {/* Avatar Upload */}
                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                      {formData.avatar ? (
                        <img src={formData.avatar} alt="Avatar" className="w-full h-full object-cover" />
                      ) : (
                        <Camera className="w-8 h-8 text-muted-foreground" />
                      )}
                    </div>
                    <button
                      onClick={() => handleInputChange('avatar', 'https://scontent.flad1-1.fna.fbcdn.net/v/t39.30808-6/467740097_2031126700639847_5316753035362348453_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeEjYV2aZsXExrB1xUyGDtAmm737wtjp16ibvfvC2OnXqCzV0imvbsxrpxFxHCSD7N3DFbqadVk130KI9stZwhaa&_nc_ohc=KJa4CggWybwQ7kNvwG4QrYj&_nc_oc=Adnic8-iyScMA-mjbeQgXuxmjxQtqTrwAHAUF5VxTcPQ47GZP0eCrfHdXhrRhNroKC0&_nc_zt=23&_nc_ht=scontent.flad1-1.fna&_nc_gid=A1HwJrfCAQDCue_vtVeYZw&oh=00_Afk1cSb0YL57ekJPGDn9Ee9vPLU2XcwagbNQWP8FL4i8sQ&oe=6938C595')}
                      className="absolute bottom-0 right-0 w-8 h-8 rounded-full gradient-bg text-white flex items-center justify-center hover:scale-110 transition-transform"
                    >
                      <Camera className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Nome Completo</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      placeholder="Seu nome completo"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="pl-12"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Profissão / Área</label>
                  <div className="relative">
                    <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      placeholder="Ex: Designer UX/UI"
                      value={formData.profession}
                      onChange={(e) => handleInputChange('profession', e.target.value)}
                      className="pl-12"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Localização</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      placeholder="Sua cidade"
                      value={formData.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                      className="pl-12"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Bio</label>
                  <div className="relative">
                    <FileText className="absolute left-4 top-4 w-5 h-5 text-muted-foreground" />
                    <textarea
                      placeholder="Conte um pouco sobre você..."
                      value={formData.bio}
                      onChange={(e) => handleInputChange('bio', e.target.value)}
                      className="w-full pl-12 pr-4 py-3 rounded-xl border border-input bg-card/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200 min-h-[100px] resize-none"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-2xl font-bold text-center mb-2">Suas Competências</h2>
                <p className="text-muted-foreground text-center mb-6">
                  Selecione pelo menos 3 habilidades
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {skillOptions.map((skill) => (
                    <button
                      key={skill}
                      onClick={() => toggleArrayItem('skills', skill)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                        formData.skills.includes(skill)
                          ? 'gradient-bg text-white'
                          : 'bg-muted hover:bg-muted/80'
                      }`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>

                <p className="text-sm text-muted-foreground mt-4">
                  {formData.skills.length} selecionadas
                </p>
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-2xl font-bold text-center mb-2">Seus Interesses</h2>
                <p className="text-muted-foreground text-center mb-6">
                  O que te motiva profissionalmente?
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {interestOptions.map((interest) => (
                    <button
                      key={interest}
                      onClick={() => toggleArrayItem('interests', interest)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                        formData.interests.includes(interest)
                          ? 'bg-secondary text-secondary-foreground'
                          : 'bg-muted hover:bg-muted/80'
                      }`}
                    >
                      {interest}
                    </button>
                  ))}
                </div>

                <p className="text-sm text-muted-foreground mt-4">
                  {formData.interests.length} selecionados
                </p>
              </motion.div>
            )}

            {currentStep === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-2xl font-bold text-center mb-2">Seus Objetivos</h2>
                <p className="text-muted-foreground text-center mb-6">
                  O que você busca no Expelliarmos?
                </p>
                
                <div className="space-y-3">
                  {goalOptions.map((goal) => (
                    <button
                      key={goal.id}
                      onClick={() => toggleArrayItem('goals', goal.id)}
                      className={`w-full p-4 rounded-xl text-left transition-all duration-200 flex items-center gap-3 ${
                        formData.goals.includes(goal.id)
                          ? 'bg-primary/10 border-2 border-primary'
                          : 'bg-muted hover:bg-muted/80 border-2 border-transparent'
                      }`}
                    >
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                          formData.goals.includes(goal.id)
                            ? 'border-primary bg-primary'
                            : 'border-muted-foreground'
                        }`}
                      >
                        {formData.goals.includes(goal.id) && (
                          <Check className="w-4 h-4 text-white" />
                        )}
                      </div>
                      <span className="font-medium">{goal.label}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <Button
              variant="ghost"
              onClick={handleBack}
              disabled={currentStep === 1}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>

            <Button
              variant="hero"
              onClick={handleNext}
              disabled={!isStepValid()}
            >
              {currentStep === 4 ? 'Finalizar Perfil' : 'Continuar'}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
