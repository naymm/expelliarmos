import { useState } from 'react';
import { motion } from 'framer-motion';
import { Store as StoreIcon, Plus, Eye, Edit, Trash2, ExternalLink, Package, CreditCard, TrendingUp } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AIAssistant from '@/components/dashboard/AIAssistant';
import { toast } from '@/hooks/use-toast';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  sales: number;
}

const mockProducts: Product[] = [
  { id: '1', name: 'Curso de Design UX', price: 15000, image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=300', sales: 45 },
  { id: '2', name: 'Consultoria 1h', price: 5000, image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=300', sales: 23 },
  { id: '3', name: 'E-book Marketing Digital', price: 2500, image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300', sales: 89 }
];

const Store = () => {
  const [hasStore, setHasStore] = useState(false);
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [showCreateForm, setShowCreateForm] = useState(false);

  const handleCreateStore = () => {
    setHasStore(true);
    toast({
      title: 'Loja criada!',
      description: 'Sua loja está pronta para receber produtos'
    });
  };

  const stats = [
    { label: 'Produtos', value: products.length, icon: Package, color: 'text-primary' },
    { label: 'Vendas', value: products.reduce((a, b) => a + b.sales, 0), icon: CreditCard, color: 'text-success' },
    { label: 'Receita', value: 'AOA 450K', icon: TrendingUp, color: 'text-secondary' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        {!hasStore ? (
          // Empty State - Create Store
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto text-center py-20"
          >
            <motion.div
              initial={{ y: -10 }}
              animate={{ y: 0 }}
              transition={{ repeat: Infinity, repeatType: 'reverse', duration: 2 }}
              className="w-24 h-24 rounded-full gradient-bg flex items-center justify-center mx-auto mb-8"
            >
              <StoreIcon className="w-12 h-12 text-white" />
            </motion.div>

            <h1 className="text-3xl font-bold mb-4">Crie Sua Loja</h1>
            <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
              Venda seus produtos e serviços diretamente para sua rede de conexões
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-10">
              {[
                { icon: '🛍️', title: 'Produtos Ilimitados', desc: 'Adicione quantos produtos quiser' },
                { icon: '💳', title: 'Pagamentos Seguros', desc: 'Integração com múltiplos métodos' },
                { icon: '📊', title: 'Analytics', desc: 'Acompanhe suas vendas em tempo real' }
              ].map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="bg-card rounded-2xl border border-border p-6"
                >
                  <span className="text-4xl mb-4 block">{feature.icon}</span>
                  <h3 className="font-semibold mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </motion.div>
              ))}
            </div>

            <Button variant="hero" size="xl" onClick={handleCreateStore}>
              <Plus className="w-5 h-5" />
              Criar Minha Loja
            </Button>
          </motion.div>
        ) : (
          // Store Dashboard
          <>
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8"
            >
              <div>
                <h1 className="text-3xl font-bold mb-2">Minha Loja</h1>
                <p className="text-muted-foreground">
                  Gerencie seus produtos e acompanhe suas vendas
                </p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline">
                  <ExternalLink className="w-4 h-4" />
                  Ver Loja
                </Button>
                <Button variant="gradient" onClick={() => setShowCreateForm(true)}>
                  <Plus className="w-5 h-5" />
                  Novo Produto
                </Button>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="grid md:grid-cols-3 gap-6 mb-8"
            >
              {stats.map((stat, i) => (
                <div key={stat.label} className="bg-card rounded-2xl border border-border p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold">{stat.value}</p>
                    </div>
                    <div className={`w-12 h-12 rounded-xl bg-muted flex items-center justify-center ${stat.color}`}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Products Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-xl font-semibold mb-4">Seus Produtos</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                    className="bg-card rounded-2xl border border-border overflow-hidden hover-lift group"
                  >
                    <div className="relative h-48">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                          <Button variant="glass" size="sm" className="flex-1">
                            <Eye className="w-4 h-4" />
                            Ver
                          </Button>
                          <Button variant="glass" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="glass" size="sm">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold mb-1">{product.name}</h3>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold gradient-text">
                          {product.price.toLocaleString()} AOA
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {product.sales} vendas
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}

                {/* Add Product Card */}
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  onClick={() => setShowCreateForm(true)}
                  className="h-full min-h-[280px] bg-muted/50 rounded-2xl border-2 border-dashed border-border flex flex-col items-center justify-center hover:border-primary hover:bg-primary/5 transition-colors"
                >
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                    <Plus className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <span className="font-medium text-muted-foreground">Adicionar Produto</span>
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </main>

      <AIAssistant />
    </div>
  );
};

export default Store;
