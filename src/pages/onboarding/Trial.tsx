import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Gift, Check, Sparkles, Users, MessageSquare, Briefcase, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useStore } from '@/store/useStore';
import { toast } from '@/hooks/use-toast';

const benefits = [
  { icon: Users, text: 'Conexões ilimitadas durante o teste' },
  { icon: MessageSquare, text: 'Mensagens sem restrições' },
  { icon: Briefcase, text: 'Criar até 3 projetos' },
  { icon: Sparkles, text: 'Assistente IA incluído' }
];

const Trial = () => {
  const navigate = useNavigate();
  const { updateOnboardingData, setOnboardingStep } = useStore();

  const handleActivateTrial = () => {
    updateOnboardingData({ trialActivated: true });
    setOnboardingStep(3);
    toast({
      title: 'Teste gratuito ativado!',
      description: 'Aproveite 7 dias de acesso completo'
    });
    navigate('/onboarding/plans');
  };

  const handleSkip = () => {
    setOnboardingStep(3);
    navigate('/onboarding/plans');
  };

  return (
    <div className="min-h-screen gradient-bg-subtle flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg"
      >
        {/* Animated Gift Icon */}
        <motion.div
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          transition={{ 
            repeat: Infinity, 
            repeatType: 'reverse', 
            duration: 2,
            ease: 'easeInOut'
          }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full gradient-bg shadow-glow-lg">
            <Gift className="w-12 h-12 text-white" />
          </div>
        </motion.div>

        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-3xl p-8 text-center"
        >
          {/* Badge */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4, type: 'spring' }}
            className="inline-block mb-6"
          >
            <span className="px-4 py-2 rounded-full gradient-bg text-white text-sm font-bold">
              OFERTA ESPECIAL
            </span>
          </motion.div>

          <h1 className="text-3xl font-bold mb-3">
            <span className="gradient-text">7 Dias Grátis</span>
          </h1>
          <p className="text-muted-foreground text-lg mb-8">
            Experimente todas as funcionalidades premium sem compromisso
          </p>

          {/* Benefits List */}
          <div className="space-y-4 mb-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex items-center gap-4 bg-muted/50 rounded-xl p-4"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <benefit.icon className="w-5 h-5 text-primary" />
                </div>
                <span className="font-medium">{benefit.text}</span>
                <Check className="w-5 h-5 text-success ml-auto" />
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <Button
              onClick={handleActivateTrial}
              variant="hero"
              size="xl"
              className="w-full mb-4"
            >
              Ativar Teste Gratuito
              <ArrowRight className="w-5 h-5" />
            </Button>
            
            <button
              onClick={handleSkip}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Pular por agora
            </button>
          </motion.div>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-6 text-center text-sm text-muted-foreground"
        >
          <p>✓ Sem cartão de crédito &nbsp; ✓ Cancele quando quiser</p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Trial;
