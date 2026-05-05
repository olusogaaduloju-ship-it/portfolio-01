import { AnimatedContainer, AnimatedItem } from '../components/AnimatedContainer';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const timelineNodes = [
  { year: '2015', skill: 'UI Design Fundamentals', left: '10%' },
  { year: '2018', skill: 'Design Systems', left: '35%' },
  { year: '2021', skill: 'Product Strategy', left: '65%' },
  { year: '2024', skill: 'Spatial Computing', left: '90%' },
];

const values = [
  { title: 'Clarity', desc: 'Stripping away the unnecessary to reveal the essential.' },
  { title: 'Precision', desc: 'Every pixel, every curve, and every word considered.' },
  { title: 'Empathy', desc: 'Designing for humans, not just rendering for screens.' },
  { title: 'Rhythm', desc: 'Creating harmony through purposeful repetition and spacing.' },
  { title: 'Depth', desc: 'Building interfaces that invite exploration and touch.' },
  { title: 'Restraint', desc: 'Knowing when to stop adding and start refining.' },
];

export function About() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24">
      <AnimatedContainer className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        
        {/* Left Column: Portrait */}
        <AnimatedItem className="relative pt-4">
          <div className="relative w-full aspect-square max-w-[500px] mx-auto lg:mx-0">
            {/* Lowest Panel */}
            <div className="absolute inset-0 rounded-[24px] bg-white/30 backdrop-blur-[8px]"></div>
            
            {/* Image Panel */}
            <div className="absolute inset-[12px] rounded-[20px] overflow-hidden bg-white/40">
              <img 
                src="https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1000&auto=format&fit=crop" 
                alt="Portrait"
                className="w-full h-full object-cover mix-blend-luminosity opacity-80"
              />
            </div>

            {/* Top Foreground Glass Panel */}
            <div className="absolute inset-0 top-[16px] left-[16px] -bottom-[16px] -right-[16px] rounded-[24px] bg-white/40 backdrop-blur-[4px] border border-white/60 pointer-events-none"></div>

            {/* Floating Badge */}
            <div className="absolute -bottom-4 -left-4 rounded-full bg-white/75 backdrop-blur-[16px] border border-white/50 px-6 py-4 shadow-sm z-10 flex flex-col justify-center">
              <span className="text-[11px] uppercase tracking-widest text-apple-silver font-display font-medium">Digital Architect</span>
              <span className="text-[13px] text-apple-text-primary mt-0.5">San Francisco, CA</span>
            </div>
          </div>
        </AnimatedItem>

        {/* Right Column: Bio */}
        <AnimatedItem className="flex flex-col">
          <blockquote className="font-display font-light text-[32px] leading-tight text-apple-text-primary border-l-2 border-apple-silver pl-8 mb-12">
            "Design is not just what it looks like and feels like. Design is how it works."
          </blockquote>

          <div className="space-y-6 text-[17px] leading-[1.7] text-[#3A3A3C] mb-16">
            <p>
              I believe that the best interfaces are the ones you barely notice. They behave exactly as expected, anticipating needs before they arise, and communicating complex systems through simple, elegant gestures.
            </p>
            <p>
              My journey began in print design, where I learned the unforgiving nature of a physical layout. That discipline—where every millimeter matters—has profoundly shaped my approach to digital environments. Space is a material, just like pixels.
            </p>
            <p>
              Today, I focus on the intersection of optical beauty and functional clarity. Working primarily with startups and visionary founders, I help translate nascent ideas into products that feel both premium and inevitable.
            </p>
          </div>

          {/* Timeline */}
          <div className="mb-20">
            <div className="relative h-24 flex items-center w-full">
              {/* Track */}
              <div className="absolute left-0 right-0 h-[2px] bg-black/5 rounded-full"></div>
              
              {/* Nodes */}
              {timelineNodes.map((node, i) => (
                <div key={i} className="absolute group" style={{ left: node.left }}>
                  <div className="w-3 h-3 rounded-full bg-white border-[1.5px] border-apple-silver group-hover:w-5 group-hover:h-5 transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] -translate-x-1/2 -translate-y-1/2 cursor-default relative z-10"></div>
                  
                  {/* Tooltip */}
                  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none w-32 pb-2 z-20">
                    <div className="bg-white/80 backdrop-blur-[12px] border border-white/60 rounded-xl p-3 shadow-sm text-center">
                      <div className="text-[11px] text-apple-silver font-display uppercase tracking-wider">{node.year}</div>
                      <div className="text-[13px] text-apple-text-primary mt-1 leading-tight">{node.skill}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Value Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-16">
            {values.map((v, i) => (
              <div 
                key={i} 
                className="rounded-[16px] bg-white/60 backdrop-blur-[12px] border border-white/45 p-6 transition-transform duration-200 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:-translate-y-1"
              >
                <h3 className="font-display font-medium text-[20px] text-apple-text-primary mb-2">{v.title}</h3>
                <p className="text-[14px] leading-relaxed text-apple-text-secondary">{v.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div>
            <a 
              href="#" 
              className="group inline-flex items-center gap-1 text-[17px] text-apple-text-secondary hover:text-apple-text-primary transition-colors duration-200"
            >
              Download PDF Resume
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
            </a>
          </div>

        </AnimatedItem>
      </AnimatedContainer>
    </div>
  );
}
