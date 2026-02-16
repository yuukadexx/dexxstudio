import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Code2, 
  Palette, 
  Gamepad2, 
  Layers, 
  Cpu, 
  Figma, 
  Globe, 
  Database,
  Box,
  Sparkles,
  Monitor,
  Terminal
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface SkillCategoryProps {
  title: string;
  icon: React.ReactNode;
  color: string;
  skills: { name: string; level: number; icon?: React.ReactNode }[];
  description: string;
}

const SkillCategory = ({ title, icon, color, skills, description }: SkillCategoryProps) => {
  const categoryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        categoryRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: categoryRef.current,
            start: 'top 85%',
          },
        }
      );

      // Animate skill bars
      const bars = categoryRef.current?.querySelectorAll('.skill-bar-fill');
      bars?.forEach((bar, index) => {
        const level = skills[index]?.level || 0;
        gsap.fromTo(
          bar,
          { width: '0%' },
          {
            width: `${level}%`,
            duration: 1.2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: categoryRef.current,
              start: 'top 80%',
            },
            delay: index * 0.1,
          }
        );
      });
    }, categoryRef);

    return () => ctx.revert();
  }, [skills]);

  return (
    <div
      ref={categoryRef}
      className="relative p-6 md:p-8 rounded-3xl overflow-hidden group"
      style={{
        background: 'linear-gradient(145deg, rgba(17,17,17,0.9) 0%, rgba(10,10,10,0.9) 100%)',
        border: `1px solid ${color}30`,
      }}
    >
      {/* Glow Effect */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${color}20 0%, transparent 60%)`,
        }}
      />

      {/* Header */}
      <div className="relative z-10 flex items-center gap-4 mb-6">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center"
          style={{ backgroundColor: `${color}20`, color }}
        >
          {icon}
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">{title}</h3>
          <p className="text-sm text-white/50">{description}</p>
        </div>
      </div>

      {/* Skills List */}
      <div className="relative z-10 space-y-4">
        {skills.map((skill) => (
          <div key={skill.name} className="group/skill">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                {skill.icon && (
                  <span className="text-white/40 group-hover/skill:text-white/70 transition-colors">
                    {skill.icon}
                  </span>
                )}
                <span className="text-sm font-medium text-white/80">{skill.name}</span>
              </div>
              <span className="text-xs text-white/40">{skill.level}%</span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <div
                className="skill-bar-fill h-full rounded-full transition-all duration-300 group-hover/skill:brightness-110"
                style={{
                  background: `linear-gradient(90deg, ${color}80 0%, ${color} 100%)`,
                  width: '0%',
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Decorative Corner */}
      <div
        className="absolute top-0 right-0 w-32 h-32 opacity-20"
        style={{
          background: `radial-gradient(circle at 100% 0%, ${color} 0%, transparent 70%)`,
        }}
      />
    </div>
  );
};

const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const skillCategories: SkillCategoryProps[] = [
    {
      title: 'Frontend Development',
      icon: <Code2 className="w-7 h-7" />,
      color: '#06b6d4',
      description: 'Building responsive & interactive web apps',
      skills: [
        { name: 'HTML5 & CSS3', level: 95, icon: <Layers className="w-4 h-4" /> },
        { name: 'JavaScript (ES6+)', level: 90, icon: <Terminal className="w-4 h-4" /> },
        { name: 'React.js', level: 85, icon: <Sparkles className="w-4 h-4" /> },
        { name: 'Laravel / PHP', level: 80, icon: <Database className="w-4 h-4" /> },
        { name: 'Tailwind CSS', level: 92, icon: <Palette className="w-4 h-4" /> },
      ],
    },
    {
      title: 'UI/UX Design',
      icon: <Palette className="w-7 h-7" />,
      color: '#a855f7',
      description: 'Crafting intuitive user experiences',
      skills: [
        { name: 'Figma', level: 90, icon: <Figma className="w-4 h-4" /> },
        { name: 'Prototyping', level: 88, icon: <Monitor className="w-4 h-4" /> },
        { name: 'Design Systems', level: 85, icon: <Box className="w-4 h-4" /> },
        { name: 'User Research', level: 75, icon: <Globe className="w-4 h-4" /> },
        { name: 'Wireframing', level: 92, icon: <Layers className="w-4 h-4" /> },
      ],
    },
    {
      title: 'Roblox Development',
      icon: <Gamepad2 className="w-7 h-7" />,
      color: '#ec4899',
      description: 'Creating immersive game experiences',
      skills: [
        { name: 'Lua Scripting', level: 88, icon: <Terminal className="w-4 h-4" /> },
        { name: 'Game Systems', level: 85, icon: <Cpu className="w-4 h-4" /> },
        { name: 'Mechanics Design', level: 90, icon: <Sparkles className="w-4 h-4" /> },
        { name: 'Level Design', level: 82, icon: <Box className="w-4 h-4" /> },
        { name: 'UI for Games', level: 87, icon: <Monitor className="w-4 h-4" /> },
      ],
    },
  ];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-900/5 rounded-full blur-[200px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-medium mb-6">
            My Arsenal
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            A diverse toolkit spanning three digital worlds. Each skill is honed through 
            countless projects and a relentless pursuit of excellence.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <SkillCategory key={category.title} {...category} />
          ))}
        </div>

        {/* Additional Tools */}
        <div className="mt-16 text-center">
          <p className="text-white/40 text-sm mb-6">Also familiar with</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Git', 'GitHub', 'VS Code', 'Vite', 'Node.js', 
              'MySQL', 'REST APIs', 'JSON', 'Adobe XD', 'Canva'
            ].map((tool) => (
              <span
                key={tool}
                className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm hover:bg-white/10 hover:text-white/80 transition-all duration-300"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
