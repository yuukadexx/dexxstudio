import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Zap, Lightbulb, Puzzle, Target, Code2, Palette, Gamepad2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface SkillCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  isActive: boolean;
  onClick: () => void;
}

const SkillCard = ({ icon, title, description, color, isActive, onClick }: SkillCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      className={`skill-card cursor-pointer transition-all duration-500 ${
        isActive ? 'scale-105' : 'scale-100 opacity-70'
      }`}
      style={{
        borderColor: isActive ? color : 'rgba(168, 85, 247, 0.2)',
        boxShadow: isActive ? `0 0 30px ${color}40` : 'none',
      }}
    >
      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-all duration-300"
        style={{ backgroundColor: `${color}20`, color }}
      >
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-sm text-white/60 leading-relaxed">{description}</p>
    </div>
  );
};

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeSkill, setActiveSkill] = useState(0);

  const skills = [
    {
      icon: <Zap className="w-7 h-7" />,
      title: 'Problem Solving',
      description: 'Breaking down complex challenges into elegant, efficient solutions through systematic thinking and creative approaches.',
      color: '#a855f7',
    },
    {
      icon: <Lightbulb className="w-7 h-7" />,
      title: 'Creative Vision',
      description: 'Transforming abstract ideas into tangible digital experiences that captivate users and tell compelling stories.',
      color: '#06b6d4',
    },
    {
      icon: <Puzzle className="w-7 h-7" />,
      title: 'System Thinking',
      description: 'Designing scalable architectures and modular systems that grow with your needs and maintain long-term sustainability.',
      color: '#ec4899',
    },
    {
      icon: <Target className="w-7 h-7" />,
      title: 'User-Centric Focus',
      description: 'Every pixel and line of code is crafted with the end user in mind, ensuring intuitive and delightful experiences.',
      color: '#22d3ee',
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-title',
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
        '.about-text',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      gsap.fromTo(
        '.skill-card-item',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          scrollTrigger: {
            trigger: '.skills-grid',
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-purple-900/5 to-transparent" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-900/10 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div ref={contentRef}>
            <div className="about-title">
              <span className="inline-block px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-sm font-medium mb-6">
                About Me
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Building Digital
                <span className="gradient-text block">Experiences</span>
              </h2>
            </div>

            <div className="about-text space-y-4 text-white/70 leading-relaxed">
              <p>
                Hello! I&apos;m a passionate developer who believes that every digital product 
                should feel like stepping into a new world. My journey began with a simple 
                curiosity about how things work on the web, and evolved into a deep passion 
                for creating immersive experiences.
              </p>
              <p>
                Whether it&apos;s crafting responsive websites that come alive with interaction, 
                designing intuitive user interfaces in Figma, or building engaging game worlds 
                in Roblox — I approach every project with the same mindset: create something 
                that matters.
              </p>
              <p>
                I don&apos;t just write code or push pixels. I solve problems, tell stories, and 
                build systems that connect people with technology in meaningful ways.
              </p>
            </div>

            {/* Expertise Tags */}
            <div className="mt-8 flex flex-wrap gap-3">
              {[
                { icon: <Code2 className="w-4 h-4" />, label: 'Web Dev', color: 'cyan' },
                { icon: <Palette className="w-4 h-4" />, label: 'UI/UX Design', color: 'purple' },
                { icon: <Gamepad2 className="w-4 h-4" />, label: 'Roblox', color: 'pink' },
              ].map((tag) => (
                <span
                  key={tag.label}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border bg-${tag.color}-500/10 border-${tag.color}-500/30 text-${tag.color}-400`}
                  style={{
                    backgroundColor: tag.color === 'cyan' ? 'rgba(6, 182, 212, 0.1)' : tag.color === 'purple' ? 'rgba(168, 85, 247, 0.1)' : 'rgba(236, 72, 153, 0.1)',
                    borderColor: tag.color === 'cyan' ? 'rgba(6, 182, 212, 0.3)' : tag.color === 'purple' ? 'rgba(168, 85, 247, 0.3)' : 'rgba(236, 72, 153, 0.3)',
                    color: tag.color === 'cyan' ? '#06b6d4' : tag.color === 'purple' ? '#a855f7' : '#ec4899',
                  }}
                >
                  {tag.icon}
                  {tag.label}
                </span>
              ))}
            </div>
          </div>

          {/* Right Content - Skill Cards */}
          <div className="skills-grid grid grid-cols-1 sm:grid-cols-2 gap-4">
            {skills.map((skill, index) => (
              <div key={skill.title} className="skill-card-item">
                <SkillCard
                  icon={skill.icon}
                  title={skill.title}
                  description={skill.description}
                  color={skill.color}
                  isActive={activeSkill === index}
                  onClick={() => setActiveSkill(index)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
