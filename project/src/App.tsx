import { useEffect, useState } from 'react';
import { supabase, AITool } from './lib/supabase';
import ToolCard from './components/ToolCard';
import ToolDetailModal from './components/ToolDetailModal';
import Footer from './components/Footer';
import { Sparkles } from 'lucide-react';

function App() {
  const [tools, setTools] = useState<AITool[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTool, setSelectedTool] = useState<AITool | null>(null);

  useEffect(() => {
    fetchTools();
  }, []);

  async function fetchTools() {
    try {
      const { data, error } = await supabase
        .from('ai_tools')
        .select('*')
        .eq('is_active', true)
        .order('order_index', { ascending: true });

      if (error) throw error;
      setTools(data || []);
    } catch (error) {
      console.error('Error fetching tools:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col">
      <div className="flex-1">
        <div className="container mx-auto px-4 py-8 max-w-7xl">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <img
              src="https://bglquvxsyilcuowohtes.supabase.co/storage/v1/object/public/affily/Logo-affily.png"
              alt="Affily Logo"
              className="h-16 w-auto"
            />
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            Member Area
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Affiliator Lab by Affily
          </h1>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Selamat datang di member area! Saat ini Anda memiliki sistem yang tidak dimiliki 99% affiliator di luar sana. Gunakan dengan bijak, fokus pada kuantitas konten, dan biarkan AI bekerja untuk Anda selagi kompetitor Anda masih sibuk menunggu sampel datang.
          </p>
        </header>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                onClick={() => setSelectedTool(tool)}
              />
            ))}
          </div>
        )}

        {tools.length === 0 && !loading && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">Belum ada tools tersedia</p>
          </div>
        )}
        </div>
      </div>

      <Footer />

      {selectedTool && (
        <ToolDetailModal
          tool={selectedTool}
          onClose={() => setSelectedTool(null)}
        />
      )}
    </div>
  );
}

export default App;
