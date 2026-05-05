import { AnimatedContainer, AnimatedItem } from '../components/AnimatedContainer';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Home() {
  return (
    <div className="relative min-h-[calc(100vh-100px)] flex flex-col items-center justify-center px-4 md:px-6 pb-24">
      {/* Background layer panels for depth - subtle frosted glass far background */}
      <div className="absolute inset-0 pointer-events-none -z-10 flex items-center justify-center" aria-hidden="true">
         <div className="w-[800px] h-[500px] bg-white/20 backdrop-blur-[24px] rounded-full absolute mix-blend-overlay opacity-50 transform -rotate-12 translate-x-20 -translate-y-10"></div>
         <div className="w-[600px] h-[600px] bg-white/30 backdrop-blur-[16px] rounded-full absolute mix-blend-overlay opacity-40 transform rotate-45 -translate-x-40 translate-y-20"></div>
      </div>

      <AnimatedContainer className="max-w-4xl w-full flex flex-col items-center z-10 pt-14">
        <AnimatedItem>
          <div className="relative p-16 md:p-20 rounded-[28px] bg-white/65 backdrop-blur-[24px] saturate-[160%] border border-white/50 shadow-[0_8px_32px_rgba(0,0,0,0.02)] text-center flex flex-col items-center">
            
            <span className="uppercase tracking-widest text-xs font-display font-medium text-apple-silver mb-6">
              ADULOJU MICHAEL · DESIGN · STRATEGY
            </span>
            
            <h1 className="font-display font-semibold text-[48px] md:text-[64px] leading-[1.05] tracking-[-0.03em] text-apple-text-primary mb-6 max-w-2xl">
              Crafting experiences with optical precision.
            </h1>
            
            <p className="text-[19px] text-apple-text-secondary max-w-xl mb-10">
              I design digital products that feel inevitable, stripping away the unnecessary until only the essential remains.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Link 
                to="/work" 
                className="group relative h-12 px-8 inline-flex items-center justify-center rounded-full bg-white/40 backdrop-blur-[12px] border border-apple-silver/50 text-[17px] font-medium text-apple-text-primary transition-all duration-300 hover:backdrop-blur-[20px] hover:border-white hover:bg-white/60 hover:shadow-[0_4px_16px_rgba(0,0,0,0.04)]"
              >
                View Selected Work
              </Link>
              
              <Link 
                to="/about" 
                className="group inline-flex items-center gap-1 text-[17px] text-apple-text-secondary hover:text-apple-text-primary transition-colors duration-200"
              >
                About me
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
              </Link>
            </div>
            
          </div>
        </AnimatedItem>
      </AnimatedContainer>

      {/* Floating micro stats */}
      <AnimatedContainer className="mt-16 md:absolute md:bottom-8 w-full max-w-5xl px-4 flex flex-col md:flex-row justify-between items-center gap-6 pointer-events-none">
        <AnimatedItem className="md:pb-8 md:pl-12">
          <div className="rounded-full bg-white/70 backdrop-blur-[16px] border border-white/50 px-6 py-3 shadow-sm transform md:-rotate-2">
            <span className="font-display font-semibold text-[20px] text-apple-text-primary mr-2">12+</span>
            <span className="text-[14px] text-apple-text-secondary">Years Experience</span>
          </div>
        </AnimatedItem>

        <AnimatedItem className="md:pb-0">
           <div className="rounded-full bg-white/70 backdrop-blur-[16px] border border-white/50 px-6 py-3 shadow-sm transform md:rotate-1">
            <span className="font-display font-semibold text-[20px] text-apple-text-primary mr-2">40+</span>
            <span className="text-[14px] text-apple-text-secondary">Projects Shipped</span>
          </div>
        </AnimatedItem>

        <AnimatedItem className="md:pb-16 md:pr-8">
           <div className="rounded-full bg-white/80 backdrop-blur-[20px] border border-white/60 px-6 py-3 shadow-md transform md:-rotate-1">
            <span className="font-display font-semibold text-[20px] text-apple-text-primary mr-2">100%</span>
            <span className="text-[14px] text-apple-text-secondary">Client Satisfaction</span>
          </div>
        </AnimatedItem>
      </AnimatedContainer>
    </div>
  );
}
