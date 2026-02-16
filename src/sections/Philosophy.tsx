import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Layers, Cpu, Users, Rocket, Infinity, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Philosophy = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const principles = [
    {
      icon: <Layers className="w-6 h-6" />,
      title: 'Systems Over Features',
      description: 'I build scalable systems that can evolve, not just features that work today. Every component is designed with the future in mind.',
      color: '#06b6d4',
    },
    {
      icon: <Cpu className="w-6 h-6" />,
      title: 'Logic Meets Creativity',
      description: 'Code is poetry. I combine technical precision with creative problem-solving to build solutions that are both elegant and efficient.',
      color: '#a855f7',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Experience First',
      description: 'Technology serves people, not the other way around. Every decision is made with the end user\'s experience as the top priority.',
      color: '#ec4899',
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      title: 'Continuous Evolution',
      description: 'The digital world never stands still. I embrace learning, iterate constantly, and always push the boundaries of what\'s possible.',
      color: '#22d3ee',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.philosophy-title',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      gsap.fromTo(
        '.principle-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          scrollTrigger: {
            trigger: '.principles-grid',
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-900/10 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-900/10 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="philosophy-title text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-sm font-medium mb-6">
            My Philosophy
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Building <span className="gradient-text">With Purpose</span>
          </h2>
          <p className="text-lg text-white/60 max-w-3xl mx-auto leading-relaxed">
            I don&apos;t just create projects — I craft experiences, architect systems, and 
            build digital worlds that leave lasting impressions. Every line of code, every 
            pixel placed, serves a greater purpose.
          </p>
        </div>

        {/* Main Quote */}
        <div className="relative mb-20">
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-8xl text-purple-500/20 font-serif">
            &ldquo;
          </div>
          <blockquote className="relative z-10 text-center">
            <p className="text-2xl md:text-3xl lg:text-4xl font-light text-white/90 italic leading-relaxed max-w-4xl mx-auto">
              Great digital products aren&apos;t built by accident. 
              They&apos;re the result of{' '}
              <span className="gradient-text font-medium">passionate craftsmanship</span>,{' '}
              <span className="text-cyan-400">thoughtful design</span>, and{' '}
              <span className="text-pink-400">relentless iteration</span>.
            </p>
          </blockquote>
          <div className="flex justify-center mt-6 gap-4">
            <Infinity className="w-6 h-6 text-purple-500/50" />
            <Sparkles className="w-6 h-6 text-cyan-500/50" />
            <Infinity className="w-6 h-6 text-pink-500/50" />
          </div>
        </div>

        {/* Principles Grid */}
        <div className="principles-grid grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {principles.map((principle) => (
            <div
              key={principle.title}
              className="principle-card relative p-8 rounded-3xl overflow-hidden group"
              style={{
                background: 'linear-gradient(145deg, rgba(17,17,17,0.9) 0%, rgba(10,10,10,0.9) 100%)',
                border: `1px solid ${principle.color}20`,
              }}
            >
              {/* Hover Glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at 20% 20%, ${principle.color}15 0%, transparent 50%)`,
                }}
              />

              <div className="relative z-10">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${principle.color}20`, color: principle.color }}
                >
                  {principle.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{principle.title}</h3>
                <p className="text-white/60 leading-relaxed">{principle.description}</p>
              </div>

              {/* Corner Accent */}
              <div
                className="absolute top-0 right-0 w-24 h-24 opacity-10"
                style={{
                  background: `radial-gradient(circle at 100% 0%, ${principle.color} 0%, transparent 70%)`,
                }}
              />
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {[
            { value: '50+', label: 'Projects Completed' },
            { value: '3', label: 'Digital Worlds' },
            { value: '100%', label: 'Passion Invested' },
            { value: '∞', label: 'Possibilities' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.value}</div>
              <div className="text-sm text-white/50">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
