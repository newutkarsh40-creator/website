import { motion } from "motion/react";
import { ArrowRight, Mail, Phone, ExternalLink, ShieldCheck, Zap, TrendingUp, Laptop, PenTool, Download } from "lucide-react";
import { RESUME_DATA } from "../constants";

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.8, 
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center px-6 md:px-24">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
        className="max-w-5xl"
      >
        <motion.span variants={itemVariants} className="text-accent font-black text-xs md:text-[13px] uppercase tracking-[0.4em] mb-6 block">
          {RESUME_DATA.basics.title}
        </motion.span>
        <motion.h1 
          variants={itemVariants} 
          className="text-6xl md:text-[120px] font-black tracking-[-0.04em] text-white mb-8 leading-[0.85] uppercase"
        >
          {RESUME_DATA.basics.name.split(' ')[0]}<br />
          {RESUME_DATA.basics.name.split(' ')[1]}
        </motion.h1>
        <motion.p variants={itemVariants} className="text-lg md:text-[20px] text-muted mb-12 max-w-[550px] font-medium leading-relaxed">
          {RESUME_DATA.basics.summary}
        </motion.p>
        <motion.div variants={itemVariants} className="flex flex-wrap gap-5">
          <button 
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-5 bg-accent text-black font-black uppercase text-[13px] tracking-widest rounded-sm hover:brightness-110 transition-all flex items-center gap-3 group"
          >
            Explore Impact <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button 
            className="px-10 py-5 bg-transparent border border-white/10 text-white font-black uppercase text-[13px] tracking-widest rounded-sm hover:bg-white/5 transition-all flex items-center gap-3 backdrop-blur-md"
            onClick={() => window.print()}
          >
            Download CV <Download className="w-5 h-5" />
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export const About = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-24">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={sectionVariants}
        className="grid md:grid-cols-2 gap-12 items-center"
      >
        <div>
          <motion.span variants={itemVariants} className="text-accent text-[11px] font-black uppercase tracking-[0.4em] mb-4 block">Origins</motion.span>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-7xl font-black text-white mb-8 tracking-tight uppercase">
            The Digital <br /> <span className="text-muted">Storyteller</span>
          </motion.h2>
        </div>
        <motion.div variants={itemVariants} className="glass-card p-10 md:p-14 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-3xl group-hover:bg-accent/10 transition-colors" />
          <p className="text-lg md:text-[20px] text-muted leading-relaxed font-medium">
            {RESUME_DATA.about}
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
};

const ServiceIcon = ({ title }: { title: string }) => {
  if (title.includes('Social')) return <ShieldCheck className="w-8 h-8 text-accent" />;
  if (title.includes('Performance')) return <TrendingUp className="w-8 h-8 text-accent" />;
  if (title.includes('Video')) return <Zap className="w-8 h-8 text-accent" />;
  if (title.includes('AI')) return <Laptop className="w-8 h-8 text-accent" />;
  return <PenTool className="w-8 h-8 text-accent" />;
};

export const Services = () => {
  return (
    <section id="services" className="py-24 px-6 md:px-24">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <motion.span variants={itemVariants} className="text-accent text-[11px] font-black uppercase tracking-[0.4em] mb-4 block text-center">Expertise</motion.span>
        <motion.h2 variants={itemVariants} className="text-4xl md:text-7xl font-black text-white mb-16 text-center tracking-tight uppercase">
          Capabilities
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
          {RESUME_DATA.services.map((service, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="p-10 glass-card bg-transparent hover:bg-accent/[0.02] transition-colors group cursor-default"
            >
              <div className="mb-8 p-4 border border-accent/20 w-fit rounded-sm group-hover:border-accent transition-colors">
                <ServiceIcon title={service.title} />
              </div>
              <h3 className="text-xl font-black text-white mb-4 uppercase tracking-tight">{service.title}</h3>
              <p className="text-muted text-[15px] leading-relaxed font-medium">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export const WhyMe = () => {
  return (
    <section id="why" className="py-24 px-0">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <div className="px-6 md:px-24 mb-16">
          <motion.span variants={itemVariants} className="text-accent text-[11px] font-black uppercase tracking-[0.4em] mb-4 block">Proven Results</motion.span>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-7xl font-black text-white tracking-tight uppercase leading-none">
            Impact <span className="text-accent italic">Metrics</span>
          </motion.h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-[1px] bg-white/10 border-y border-white/10">
          {RESUME_DATA.whyChooseMe.map((item, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="p-10 bg-bg-dark flex flex-col group hover:bg-accent/[0.03] transition-all duration-500"
            >
              <div className="text-4xl md:text-5xl font-black text-accent mb-4 tracking-tighter">
                {item.value === 30 ? "30+" : `${item.value}%`}
              </div>
              <div className="text-[11px] font-black uppercase tracking-[0.15em] text-white mb-2">{item.category}</div>
              <div className="text-xs text-muted font-medium leading-relaxed uppercase tracking-widest">{item.text}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 md:px-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 blur-[120px] rounded-full -z-10" />
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
        className="max-w-4xl mx-auto text-center"
      >
        <motion.span variants={itemVariants} className="text-accent text-[11px] font-black uppercase tracking-[0.4em] mb-4 block">Get In Touch</motion.span>
        <motion.h2 variants={itemVariants} className="text-4xl md:text-8xl font-black text-white mb-8 tracking-tighter uppercase whitespace-nowrap">
          Ready to <span className="text-accent">scale?</span>
        </motion.h2>
        <motion.p variants={itemVariants} className="text-lg md:text-[20px] text-muted mb-12 max-w-2xl mx-auto font-medium">
          {RESUME_DATA.cta}
        </motion.p>
        <motion.div variants={itemVariants} className="flex flex-col md:flex-row items-center justify-center gap-8">
          <a 
            href={`mailto:${RESUME_DATA.basics.email}`}
            className="flex items-center gap-4 text-white hover:text-accent transition-colors group"
          >
            <div className="w-14 h-14 rounded-sm border border-white/10 flex items-center justify-center group-hover:border-accent transition-colors bg-white/[0.02]">
              <Mail className="w-6 h-6" />
            </div>
            <div className="text-left font-bold">
              <div className="text-[10px] uppercase tracking-widest text-muted">Email Me</div>
              <div className="text-xl tracking-tight">{RESUME_DATA.basics.email}</div>
            </div>
          </a>
          <div className="w-[1px] h-14 bg-white/10 hidden md:block" />
          <a 
            href={`tel:${RESUME_DATA.basics.phone}`}
            className="flex items-center gap-4 text-white hover:text-accent transition-colors group"
          >
            <div className="w-14 h-14 rounded-sm border border-white/10 flex items-center justify-center group-hover:border-accent transition-colors bg-white/[0.02]">
              <Phone className="w-6 h-6" />
            </div>
            <div className="text-left font-bold">
              <div className="text-[10px] uppercase tracking-widest text-muted">Call Me</div>
              <div className="text-xl tracking-tight">{RESUME_DATA.basics.phone}</div>
            </div>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};
