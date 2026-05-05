import { AnimatedContainer, AnimatedItem } from '../components/AnimatedContainer';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '../lib/utils';

const projectTypes = [
  'Select project type',
  'Brand Identity',
  'Web Experience',
  'Spatial Interface',
  'Product Strategy'
];

export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const [focused, setFocused] = useState<string | null>(null);
  const [projectType, setProjectType] = useState(projectTypes[0]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const charCount = formData.message.length;
  const isNearLimit = charCount >= 480;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status !== 'idle') return;
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  const FloatingInput = ({ 
    id, label, type = "text", value, onChange, required = false 
  }: { 
    id: string, label: string, type?: string, value: string, onChange: (v: string) => void, required?: boolean 
  }) => {
    const isFocused = focused === id;
    const hasValue = value.length > 0;
    const active = isFocused || hasValue;
    
    return (
      <div className="relative mb-6">
        <div 
          className={cn(
            "relative w-full rounded-[12px] bg-white/40 border border-black/[0.06] transition-all duration-300",
            isFocused && "bg-white/75 border border-white/70 backdrop-blur-[8px]"
          )}
        >
          <label 
            htmlFor={id}
            className={cn(
              "absolute left-4 transition-all duration-200 pointer-events-none",
              active 
                ? "top-2 text-[11px] uppercase tracking-widest text-[#8E8E93] font-display" 
                : "top-1/2 -translate-y-1/2 text-[15px] text-apple-text-secondary"
            )}
          >
            {label} {required && active ? '*' : ''}
          </label>
          <input
            id={id}
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setFocused(id)}
            onBlur={() => setFocused(null)}
            required={required}
            className="w-full h-14 bg-transparent outline-none px-4 pt-5 pb-1 text-[15px] text-apple-text-primary"
          />
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 min-h-[calc(100vh-56px)]">
      <AnimatedContainer className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-12 lg:gap-20">
        
        {/* Right Column (Info) - Goes first on mobile */}
        <AnimatedItem className="order-1 lg:order-2 flex flex-col justify-center pt-8">
          <div className="mb-10">
            <a href="mailto:hello@studio.com" className="font-display font-light text-[28px] md:text-[32px] text-apple-text-primary hover:underline underline-offset-4 decoration-1 decoration-apple-silver transition-all">
              hello@designstudio.com
            </a>
          </div>

          <div className="mb-4 flex items-center gap-2.5">
            <div className="relative w-2 h-2">
              <span className="absolute inset-0 rounded-full bg-green-500/40 animate-[pulse_2s_infinite]"></span>
              <span className="relative block w-1.5 h-1.5 rounded-full bg-green-500 top-[1px] left-[1px]"></span>
            </div>
            <span className="text-[14px] text-apple-text-primary">Available for projects</span>
          </div>

          <div className="space-y-1.5 mb-12">
            <p className="text-[13px] text-apple-text-secondary">Typically responds within 24 hours.</p>
            <p className="text-[13px] text-apple-text-secondary">Based in San Francisco, CA (PST).</p>
            <p className="text-[13px] text-apple-text-secondary">Currently accepting Q4 2026 engagements.</p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {['Twitter', 'LinkedIn', 'Dribbble', 'ReadCV'].map((social) => (
              <a 
                key={social} 
                href="#" 
                className="h-9 px-5 rounded-full bg-white/55 backdrop-blur-[12px] border border-white/40 flex items-center text-[13px] text-apple-silver hover:text-apple-text-primary hover:bg-white/70 transition-colors duration-200"
              >
                {social}
              </a>
            ))}
          </div>
        </AnimatedItem>

        {/* Left Column (Form) */}
        <AnimatedItem className="order-2 lg:order-1 relative">
          <div className="relative w-full rounded-[24px] bg-white/68 backdrop-blur-[24px] saturate-[170%] border border-white/55 p-8 md:p-[48px_40px] shadow-[0_8px_32px_rgba(0,0,0,0.02)] overflow-hidden min-h-[600px]">
             
             <AnimatePresence mode="wait">
               {status === 'success' ? (
                 <motion.div 
                   key="success"
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   transition={{ duration: 0.4 }}
                   className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center"
                 >
                   <div className="w-16 h-16 rounded-full border border-apple-silver/50 flex items-center justify-center mb-6">
                     <Check className="w-8 h-8 text-apple-silver stroke-[1.5]" />
                   </div>
                   <h2 className="font-display font-medium text-[24px] text-apple-text-primary mb-2">Message sent.</h2>
                   <p className="text-[15px] text-apple-text-secondary">Thank you. I'll be in touch shortly.</p>
                 </motion.div>
               ) : (
                 <motion.form 
                   key="form"
                   exit={{ opacity: 0 }}
                   transition={{ duration: 0.4 }}
                   onSubmit={handleSubmit}
                   className="relative flex flex-col h-full"
                 >
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
                     <FloatingInput id="name" label="Name" value={formData.name} onChange={(v) => setFormData({...formData, name: v})} required />
                     <FloatingInput id="company" label="Company (Optional)" value={formData.company} onChange={(v) => setFormData({...formData, company: v})} />
                   </div>
                   
                   <FloatingInput id="email" label="Email" type="email" value={formData.email} onChange={(v) => setFormData({...formData, email: v})} required />
                   
                   {/* Custom Select */}
                   <div className="relative mb-6" ref={dropdownRef}>
                     <div 
                       className={cn(
                         "relative w-full h-14 rounded-[12px] bg-white/40 border transition-all duration-300 cursor-pointer flex items-center px-4",
                         dropdownOpen ? "bg-white/75 border-white/70 backdrop-blur-[8px]" : "border-black/[0.06]"
                       )}
                       onClick={() => setDropdownOpen(!dropdownOpen)}
                     >
                        <div className="flex flex-col justify-center">
                          <span className={cn("transition-all duration-200", projectType !== projectTypes[0] ? "text-[11px] uppercase tracking-widest text-[#8E8E93] font-display mb-0.5" : "text-[15px] text-apple-text-secondary")}>
                            {projectType !== projectTypes[0] ? 'Project Type' : projectType}
                          </span>
                          {projectType !== projectTypes[0] && (
                            <span className="text-[15px] text-apple-text-primary leading-none">{projectType}</span>
                          )}
                        </div>
                        <ChevronDown className={cn("absolute right-4 w-4 h-4 text-apple-silver transition-transform duration-300", dropdownOpen && "rotate-180")} />
                     </div>

                     <AnimatePresence>
                       {dropdownOpen && (
                         <motion.div 
                           initial={{ opacity: 0, scale: 0.96 }}
                           animate={{ opacity: 1, scale: 1 }}
                           exit={{ opacity: 0, scale: 0.96 }}
                           transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                           style={{ originX: 0.5, originY: 0 }}
                           className="absolute top-16 left-0 w-full z-20 rounded-[16px] bg-white/85 backdrop-blur-[28px] border border-white/60 p-2 shadow-[0_8px_32px_rgba(0,0,0,0.06)]"
                         >
                           {projectTypes.slice(1).map((type) => (
                             <div 
                               key={type}
                               className="flex items-center justify-between h-10 px-3 rounded-lg text-[15px] text-apple-text-primary hover:bg-white/60 cursor-pointer transition-colors"
                               onClick={() => {
                                 setProjectType(type);
                                 setDropdownOpen(false);
                               }}
                             >
                               {type}
                               {projectType === type && <Check className="w-4 h-4 text-apple-silver" />}
                             </div>
                           ))}
                         </motion.div>
                       )}
                     </AnimatePresence>
                   </div>

                   {/* Textarea */}
                   <div className="relative mb-10">
                     <div 
                       className={cn(
                         "relative w-full rounded-[12px] bg-white/40 border border-black/[0.06] transition-all duration-300",
                         focused === 'message' && "bg-white/75 border border-white/70 backdrop-blur-[8px]"
                       )}
                     >
                       <label 
                         htmlFor="message"
                         className={cn(
                           "absolute left-4 transition-all duration-200 pointer-events-none",
                           (focused === 'message' || formData.message.length > 0)
                             ? "top-3 text-[11px] uppercase tracking-widest text-[#8E8E93] font-display" 
                             : "top-4 text-[15px] text-apple-text-secondary"
                         )}
                       >
                         Message
                       </label>
                       <textarea
                         id="message"
                         value={formData.message}
                         onChange={(e) => setFormData({...formData, message: e.target.value.slice(0, 500)})}
                         onFocus={() => setFocused('message')}
                         onBlur={() => setFocused(null)}
                         className="w-full h-[160px] bg-transparent outline-none px-4 pt-8 pb-3 text-[15px] text-apple-text-primary resize-none"
                       />
                       <div 
                         className={cn(
                           "absolute bottom-3 right-4 text-[11px] transition-colors duration-200",
                           isNearLimit ? "text-apple-text-primary" : "text-apple-silver"
                         )}
                       >
                         {charCount} / 500
                       </div>
                     </div>
                   </div>

                   <button 
                     type="submit"
                     disabled={status === 'loading'}
                     className="w-full h-[52px] rounded-full bg-white/60 backdrop-blur-[16px] border border-white/55 font-display font-medium text-[17px] text-apple-text-primary mt-auto relative overflow-hidden transition-all duration-300 hover:bg-white/80 hover:border-white shadow-sm"
                   >
                     <span className={cn("transition-opacity duration-200", status === 'loading' ? "opacity-0" : "opacity-100")}>
                       Send Message
                     </span>
                     
                     {status === 'loading' && (
                       <div className="absolute inset-0 flex items-center justify-center">
                         <svg className="animate-spin h-5 w-5 text-apple-silver" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                           <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3"></circle>
                           <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                         </svg>
                       </div>
                     )}
                   </button>
                 </motion.form>
               )}
             </AnimatePresence>

          </div>
        </AnimatedItem>

      </AnimatedContainer>
    </div>
  );
}
