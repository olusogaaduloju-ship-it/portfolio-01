import { AnimatedContainer, AnimatedItem } from '../components/AnimatedContainer';
import { useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const services = [
  {
    num: '01',
    title: 'Product Design',
    items: ['User Interface (UI)', 'User Experience (UX)', 'Prototyping & Motion', 'Design Systems', 'Spatial Interface (xrOS)'],
  },
  {
    num: '02',
    title: 'Brand Strategy',
    items: ['Visual Identity', 'Design Language', 'Typography & Voice', 'Logo Marks', 'Brand Guidelines'],
  },
  {
    num: '03',
    title: 'Digital Direction',
    items: ['Creative Coding', 'Design Engineering', 'Web Experiences', 'Interaction Design', 'Technical Architecture'],
  }
];

const capabilities = [
  { name: 'Design Systems Architecture', desc: 'Building scalable, token-driven component libraries that bridge the gap between design and engineering.', tags: ['Figma', 'React', 'Storybook'] },
  { name: 'Spatial Computing Interfaces', desc: 'Crafting volumetric interfaces following Human Interface Guidelines for immersive experiences.', tags: ['xrOS', 'Reality Composer', 'Framer'] },
  { name: 'Motion & Interaction Design', desc: 'Designing purposeful micro-interactions and transitions that make software feel alive.', tags: ['Framer Motion', 'After Effects', 'Lottie'] },
  { name: 'High-Fidelity Prototyping', desc: 'Creating prototypes so real they can be user-tested precisely to validate assumptions before engineering.', tags: ['Protopie', 'Origami', 'Framer'] },
  { name: 'Front-End Development', desc: 'Production-ready UI implementation using modern component frameworks.', tags: ['React', 'Next.js', 'Tailwind'] },
];

const logos = ['Lumina', 'Aura Core', 'Nexus', 'Equinox Fin', 'Oasis', 'Starlight', 'Vanguard', 'Horizon'];

export function Services() {
  const [openRow, setOpenRow] = useState<number | null>(null);

  const toggleRow = (index: number) => {
    setOpenRow(openRow === index ? null : index);
  };

  return (
    <div className="min-h-screen pb-32">
      <AnimatedContainer className="max-w-4xl mx-auto px-6 text-center pt-20 pb-16">
        <AnimatedItem>
          <div className="text-[11px] uppercase tracking-widest text-apple-silver mb-4">Capabilities</div>
          <h1 className="font-display font-semibold text-[40px] md:text-[48px] tracking-[-0.025em] text-apple-text-primary mb-5">
            Systems of clarity.
          </h1>
          <p className="text-[19px] text-apple-text-secondary">
            Comprehensive design solutions crafted with extreme precision and architectural intent.
          </p>
        </AnimatedItem>
      </AnimatedContainer>

      <AnimatedContainer className="max-w-7xl mx-auto px-6 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <AnimatedItem key={i} className="h-full">
              <div className="group h-full relative rounded-[24px] bg-white/65 backdrop-blur-[20px] saturate-[160%] border border-white/50 p-8 md:p-[40px_32px] transition-all duration-300 hover:backdrop-blur-[28px] hover:border-white/70 shadow-sm flex flex-col">
                <div className="absolute top-8 right-8 font-display font-thin text-[48px] text-black/10 select-none">
                  {service.num}
                </div>
                
                <h2 className="font-display font-medium text-[24px] text-apple-text-primary mb-6 z-10">{service.title}</h2>
                <div className="h-[2px] w-full bg-black/[0.06] mb-8"></div>
                
                <ul className="space-y-4 mb-12 flex-grow">
                  {service.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-4">
                      <span className="w-1.5 h-1.5 rounded-full bg-apple-silver-dark flex-shrink-0"></span>
                      <span className="text-[15px] text-apple-text-primary">{item}</span>
                    </li>
                  ))}
                </ul>

                <a href="#" className="inline-flex items-center gap-1.5 text-[15px] font-medium text-apple-text-primary mt-auto group-hover:text-apple-text-secondary transition-colors">
                  Learn more <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </AnimatedItem>
          ))}
        </div>
      </AnimatedContainer>

      <AnimatedContainer className="max-w-4xl mx-auto px-6 mb-32">
        <div className="rounded-[20px] bg-white/55 backdrop-blur-[16px] border border-white/40 overflow-hidden shadow-sm">
          {capabilities.map((cap, i) => (
            <div key={i} className="border-b border-black/5 last:border-0 relative">
              <button 
                onClick={() => toggleRow(i)}
                className="w-full flex items-center justify-between p-5 text-left transition-colors hover:bg-white/40"
              >
                <span className="text-[17px] font-medium text-apple-text-primary">{cap.name}</span>
                <div className="w-8 h-8 rounded-full bg-white/50 backdrop-blur-md border border-white/60 flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: openRow === i ? 45 : 0 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                  >
                    <Plus className="w-4 h-4 text-apple-text-secondary" />
                  </motion.div>
                </div>
              </button>
              
              <AnimatePresence initial={false}>
                {openRow === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pt-2 flex flex-col sm:flex-row gap-6 sm:items-start justify-between">
                      <p className="text-[15px] text-apple-text-secondary leading-relaxed max-w-lg">
                        {cap.desc}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {cap.tags.map(tag => (
                          <span key={tag} className="px-3 py-1.5 rounded-full bg-white/60 backdrop-blur-md border border-white/50 text-[11px] uppercase tracking-wider text-apple-silver font-display">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </AnimatedContainer>

      {/* Trust Signal Strip */}
      <div className="w-full py-10 bg-white/50 backdrop-blur-[12px] border-y border-white/40 mb-32 overflow-hidden flex items-center relative">
         <div className="flex w-fit gap-16 md:gap-24 px-12 animate-scroll will-change-transform">
           {[...logos, ...logos].map((logo, i) => (
             <span key={i} className="font-display font-semibold text-[20px] sm:text-[24px] uppercase tracking-widest text-[#8E8E93] whitespace-nowrap grayscale opacity-40 hover:opacity-85 transition-opacity duration-200 cursor-default">
               {logo}
             </span>
           ))}
         </div>
      </div>

      <AnimatedContainer className="max-w-[7xl] mx-auto px-6 md:px-20 lg:px-20">
        <div className="rounded-[28px] bg-white/70 backdrop-blur-[24px] border border-white/50 p-12 md:p-16 text-center max-w-4xl mx-auto shadow-sm">
          <h2 className="font-display font-semibold text-[32px] md:text-[40px] tracking-tight text-apple-text-primary mb-4">Ready to build?</h2>
          <p className="text-[17px] text-apple-text-secondary mb-10 max-w-xl mx-auto">
            Let's discuss how optical precision and strategic design can elevate your next big idea.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a 
                href="/contact" 
                className="group h-12 px-8 inline-flex items-center justify-center rounded-full bg-white/40 backdrop-blur-[12px] border border-apple-silver/50 text-[17px] font-medium text-apple-text-primary transition-all duration-300 hover:backdrop-blur-[20px] hover:border-white hover:bg-white/60 shadow-sm"
              >
                Start a conversation
              </a>
              <a 
                href="/work" 
                className="group inline-flex items-center gap-1 text-[17px] text-apple-text-secondary hover:text-apple-text-primary transition-colors duration-200"
              >
                View selected work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
              </a>
          </div>
        </div>
      </AnimatedContainer>
    </div>
  );
}
