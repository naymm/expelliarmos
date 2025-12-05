import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, MapPin, Crown, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useStore } from '@/store/useStore';
import { plans } from '@/data/mockData';
import { toast } from '@/hooks/use-toast';

const Plans = () => {
  const navigate = useNavigate();
  const { updateOnboardingData, setOnboardingStep, onboardingData } = useStore();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handleSelectPlan = (planId: string) => {
    setSelectedPlan(planId);
    updateOnboardingData({ selectedPlan: planId });
  };

  const handleContinue = () => {
    if (selectedPlan) {
      toast({
        title: 'Plano selecionado!',
        description: `Você escolheu o plano ${plans.find(p => p.id === selectedPlan)?.name}`
      });
    }
    setOnboardingStep(4);
    navigate('/onboarding/profile');
  };

  const handleSkip = () => {
    setOnboardingStep(4);
    navigate('/onboarding/profile');
  };

  return (
    <div className="min-h-screen gradient-bg-subtle py-12 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6"
          >
            <MapPin className="w-4 h-4" />
            <span className="text-sm font-medium">Preço adaptado à sua região: Angola</span>
          </motion.div>
          
          <h1 className="text-4xl font-bold mb-4">Escolha seu plano</h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            {onboardingData.trialActivated 
              ? 'Seu teste gratuito está ativo! Escolha um plano para quando terminar.'
              : 'Invista no seu crescimento profissional'}
          </p>
        </motion.div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              onClick={() => handleSelectPlan(plan.id)}
              className={`relative rounded-2xl p-6 cursor-pointer transition-all duration-300 ${
                selectedPlan === plan.id
                  ? 'glass-card ring-2 ring-primary shadow-glow scale-105'
                  : 'bg-card border border-border hover:border-primary/50'
              } ${plan.popular ? 'md:-mt-4 md:mb-4' : ''}`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 rounded-full gradient-bg text-white text-xs font-bold flex items-center gap-1">
                    <Crown className="w-3 h-3" />
                    MAIS POPULAR
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold gradient-text">
                    {plan.price.toLocaleString()}
                  </span>
                  <span className="text-muted-foreground">{plan.currency}</span>
                </div>
                <span className="text-sm text-muted-foreground">{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={selectedPlan === plan.id ? 'hero' : plan.popular ? 'gradient' : 'outline'}
                className="w-full"
              >
                {selectedPlan === plan.id ? 'Selecionado' : 'Escolher Plano'}
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-center space-y-4"
        >
          <Button
            onClick={handleContinue}
            variant="hero"
            size="xl"
            className="min-w-[200px]"
          >
            Continuar
            <ArrowRight className="w-5 h-5" />
          </Button>

          {onboardingData.trialActivated && (
            <p className="text-sm text-muted-foreground">
              Você tem 7 dias grátis. A cobrança só começa depois.
            </p>
          )}

          <button
            onClick={handleSkip}
            className="text-muted-foreground hover:text-foreground transition-colors block mx-auto"
          >
            Continuar com teste gratuito
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Plans;
