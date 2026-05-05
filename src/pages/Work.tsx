import { AnimatedContainer, AnimatedItem } from '../components/AnimatedContainer';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, X } from 'lucide-react';
import { cn } from '../lib/utils';

const categories = ['All Work', 'Brand Identity', 'Web Design', 'Motion', 'Strategy'];

const projects = [
  { id: 1, title: 'Vision OS Interface', category: 'Web Design', client: 'Lumina Logic', year: '2025', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop', desc: 'A spatial computing interface study.', metrics: [{ v: '+140%', l: 'Engagement' }, { v: '2.5s', l: 'Latency' }, { v: '4.8', l: 'Score' }], span: 2 },
  { id: 2, title: 'Aura Branding', category: 'Brand Identity', client: 'Aura Core', year: '2024', image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=2664&auto=format&fit=crop', desc: 'Minimalist brand identity for a wellness tech startup.', metrics: [{ v: '320k', l: 'Impressions' }, { v: '12', l: 'Markets' }, { v: '9', l: 'Awards' }], span: 1 },
  { id: 3, title: 'Flow Motion', category: 'Motion', client: 'Nexus', year: '2024', image: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2574&auto=format&fit=crop', desc: 'Fluid dynamic motion transitions.', metrics: [{ v: '4.5M', l: 'Views' }, { v: '60fps', l: 'Target' }, { v: '0', l: 'Dropped' }], span: 1 },
  { id: 4, title: 'Equinox Platform', category: 'Strategy', client: 'Equinox Fin', year: '2023', image: 'https://images.unsplash.com/photo-1531297172864-742d12Bd6559?q=80&w=2574&auto=format&fit=crop', desc: 'Strategic platform consolidation.', metrics: [{ v: '-30%', l: 'Churn' }, { v: '$2M', l: 'Saved' }, { v: '3mo', l: 'Timeline' }], span: 2 },
  { id: 5, title: 'Lumina Store', category: 'Web Design', client: 'Lumina', year: '2023', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop', desc: 'E-commerce experience with high conversion.', metrics: [{ v: '+85%', l: 'Conversion' }, { v: '1.2s', l: 'Load' }, { v: '$1M', l: 'Revenue' }], span: 1 },
  { id: 6, title: 'Oasis App', category: 'Brand Identity', client: 'Oasis', year: '2023', image: 'https://images.unsplash.com/photo-1557821552-171051530dcb?q=80&w=2627&auto=format&fit=crop', desc: 'Digital wellness companion.', metrics: [{ v: '500k', l: 'Installs' }, { v: '4.9', l: 'Rating' }, { v: '24k', l: 'Reviews' }], span: 1 },
];

export function Work() {
  const [activeFilter, setActiveFilter] = useState('All Work');
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const filteredProjects = projects.filter(p => activeFilter === 'All Work' || p.category === activeFilter);

  return (
    <div className="min-h-screen pb-24 relative">
      {/* Filter Bar */}
      <div className="sticky top-[88px] z-30 w-full backdrop-blur-[16px] bg-white/55 border-b border-white/40 py-4 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={cn(
                  'h-[34px] px-5 rounded-full border transition-all duration-250 ease-out whitespace-nowrap text-[14px]',
                  activeFilter === cat 
                    ? 'bg-white/85 border-white/60 scale-[1.02] shadow-sm font-medium text-apple-text-primary' 
                    : 'bg-transparent border-black/10 text-apple-text-secondary hover:bg-white/30'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <AnimatedContainer className="max-w-7xl mx-auto px-6 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                key={project.id}
                className={cn(
                  "group relative cursor-pointer rounded-[20px] bg-white/60 backdrop-blur-[18px] border border-white/50 overflow-hidden shadow-sm",
                  project.span === 2 ? "md:col-span-2" : "md:col-span-1"
                )}
                onClick={() => setSelectedProject(project)}
              >
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-[1.03]"
                  />
                </div>
                
                <div className="p-5 md:p-[20px_24px] relative bg-white/40 backdrop-blur-md">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-[11px] uppercase text-apple-silver font-display tracking-widest">{project.category}</span>
                    <span className="text-[13px] text-apple-text-primary">{project.year}</span>
                  </div>
                  <div className="flex justify-between items-end">
                    <h3 className="font-display font-medium text-[20px] text-apple-text-primary">{project.title}</h3>
                    <span className="text-[14px] text-apple-text-secondary">{project.client}</span>
                  </div>
                </div>

                {/* Hover Overlay Cover */}
                <div className="absolute left-0 right-0 bottom-0 h-20 bg-white/75 backdrop-blur-[20px] flex items-center justify-between px-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]">
                   <p className="text-[15px] font-medium text-apple-text-primary truncate pr-4">{project.desc}</p>
                   <ArrowRight className="w-5 h-5 text-apple-text-primary flex-shrink-0" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </AnimatedContainer>

      {/* Side Panel */}
      <AnimatePresence>
        {selectedProject && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-white/20 backdrop-blur-sm z-50 transition-opacity"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300, mass: 0.8 }}
              className="fixed top-0 right-0 bottom-0 w-full md:w-[480px] bg-white/82 backdrop-blur-[32px] saturate-[180%] border-l border-white/50 z-50 flex flex-col shadow-2xl"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full border border-white/50 bg-white/40 backdrop-blur-[12px] flex items-center justify-center z-10 transition-colors hover:bg-white/60"
              >
                <X className="w-5 h-5 text-apple-text-primary" />
              </button>

              <div className="h-64 md:h-80 w-full relative">
                <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
              </div>

              <div className="p-8 flex-grow overflow-y-auto">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-[11px] uppercase tracking-widest text-apple-silver font-display">{selectedProject.category}</span>
                  <span className="w-1 h-1 rounded-full bg-apple-silver"></span>
                  <span className="text-[13px] text-apple-text-secondary">{selectedProject.year}</span>
                </div>
                
                <h2 className="font-display font-semibold text-[32px] text-apple-text-primary mb-6 leading-tight">{selectedProject.title}</h2>
                
                <div className="grid grid-cols-2 gap-y-6 gap-x-4 mb-8 text-[14px]">
                  <div>
                    <div className="text-apple-silver mb-1">Client</div>
                    <div className="text-apple-text-primary font-medium">{selectedProject.client}</div>
                  </div>
                  <div>
                    <div className="text-apple-silver mb-1">Role</div>
                    <div className="text-apple-text-primary font-medium">Lead Designer</div>
                  </div>
                </div>

                <div className="h-[1px] w-full bg-black/5 mb-8"></div>

                <div className="prose prose-sm text-[#3A3A3C] text-[15px] leading-relaxed mb-12">
                  <p>
                    {selectedProject.desc} The objective was to create an interface that felt completely native while pushing the boundaries of what is possible within spatial computing constraints.
                  </p>
                  <p className="mt-4">
                    By heavily relying on materials Native to the operating system, the experience grounds itself in reality, offering clear visual hierarchy through blur intensity and delicate lighting rather than solid blocks of color.
                  </p>
                </div>
              </div>

              <div className="p-8 bg-black/[0.02] border-t border-white/40">
                <div className="flex items-center justify-between">
                  {selectedProject.metrics.map((m, i) => (
                    <div key={i} className="flex flex-col items-center bg-white/50 backdrop-blur-md rounded-xl p-3 border border-white/60 shadow-sm min-w-[100px]">
                      <span className="font-display font-medium text-[24px] text-apple-text-primary mb-1">{m.v}</span>
                      <span className="text-[11px] text-apple-silver uppercase tracking-wider">{m.l}</span>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
