import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Globe, Palette, Gamepad2, ExternalLink, Github, Eye } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

type ProjectCategory = 'web' | 'uiux' | 'roblox';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  category: ProjectCategory;
  links?: { label: string; url: string; icon: React.ReactNode }[];
}

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('web');

  const categories = [
    { id: 'web' as ProjectCategory, label: 'Web Projects', icon: <Globe className="w-5 h-5" />, color: 'cyan' },
    { id: 'uiux' as ProjectCategory, label: 'UI/UX Design', icon: <Palette className="w-5 h-5" />, color: 'purple' },
    { id: 'roblox' as ProjectCategory, label: 'Roblox Games', icon: <Gamepad2 className="w-5 h-5" />, color: 'pink' },
  ];

  const projects: Project[] = [
    // Web Projects
    {
      id: 1,
      title: 'Nexus Dashboard',
      description: 'A comprehensive analytics dashboard with real-time data visualization, dark mode support, and responsive design. Built with React and Tailwind CSS.',
      image: '/project-web-1.jpg',
      tags: ['React', 'Tailwind', 'Chart.js'],
      category: 'web',
      links: [
        { label: 'Live Demo', url: '#', icon: <ExternalLink className="w-4 h-4" /> },
        { label: 'GitHub', url: '#', icon: <Github className="w-4 h-4" /> },
      ],
    },
    {
      id: 2,
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with payment integration, inventory management, and admin panel. Features smooth animations and intuitive UX.',
      image: '/project-web-2.jpg',
      tags: ['Laravel', 'MySQL', 'Stripe'],
      category: 'web',
      links: [
        { label: 'Live Demo', url: '#', icon: <ExternalLink className="w-4 h-4" /> },
        { label: 'GitHub', url: '#', icon: <Github className="w-4 h-4" /> },
      ],
    },
    {
      id: 3,
      title: 'Portfolio Generator',
      description: 'Interactive tool that helps developers create stunning portfolios in minutes. Features drag-and-drop customization and live preview.',
      image: '/project-web-3.jpg',
      tags: ['React', 'Vite', 'GSAP'],
      category: 'web',
      links: [
        { label: 'Live Demo', url: '#', icon: <ExternalLink className="w-4 h-4" /> },
        { label: 'GitHub', url: '#', icon: <Github className="w-4 h-4" /> },
      ],
    },
    // UI/UX Projects
    {
      id: 4,
      title: 'FinTech Mobile App',
      description: 'Complete UI/UX design for a modern banking application. Features clean interface, smooth micro-interactions, and accessible design system.',
      image: '/project-uiux-1.jpg',
      tags: ['Figma', 'Prototyping', 'Design System'],
      category: 'uiux',
      links: [
        { label: 'View Case Study', url: '#', icon: <Eye className="w-4 h-4" /> },
      ],
    },
    {
      id: 5,
      title: 'Health & Fitness Platform',
      description: 'Dashboard and mobile app design for a fitness tracking platform. Includes workout planners, progress charts, and social features.',
      image: '/project-uiux-2.jpg',
      tags: ['Figma', 'User Research', 'Wireframes'],
      category: 'uiux',
      links: [
        { label: 'View Case Study', url: '#', icon: <Eye className="w-4 h-4" /> },
      ],
    },
    {
      id: 6,
      title: 'Travel Booking Website',
      description: 'Redesign of a travel booking platform with focus on seamless user journey, beautiful imagery, and conversion optimization.',
      image: '/project-uiux-3.jpg',
      tags: ['Figma', 'UI Design', 'UX Research'],
      category: 'uiux',
      links: [
        { label: 'View Case Study', url: '#', icon: <Eye className="w-4 h-4" /> },
      ],
    },
    // Roblox Projects
    {
      id: 7,
      title: 'Space Odyssey Tycoon',
      description: 'An immersive space-themed tycoon game where players build and manage their own space station. Features complex economy systems and multiplayer interactions.',
      image: '/project-roblox-1.jpg',
      tags: ['Lua', 'Game Systems', 'Economy'],
      category: 'roblox',
      links: [
        { label: 'Play on Roblox', url: '#', icon: <Gamepad2 className="w-4 h-4" /> },
      ],
    },
    {
      id: 8,
      title: 'Mystery Mansion',
      description: 'A puzzle-adventure game set in a haunted mansion. Players solve mysteries, find hidden objects, and uncover the story through interactive gameplay.',
      image: '/project-roblox-2.jpg',
      tags: ['Lua', 'Puzzle Design', 'Storytelling'],
      category: 'roblox',
      links: [
        { label: 'Play on Roblox', url: '#', icon: <Gamepad2 className="w-4 h-4" /> },
      ],
    },
    {
      id: 9,
      title: 'Racing Legends',
      description: 'High-speed racing game with customizable vehicles, multiple tracks, and competitive leaderboards. Features realistic physics and stunning visuals.',
      image: '/project-roblox-3.jpg',
      tags: ['Lua', 'Physics', 'Multiplayer'],
      category: 'roblox',
      links: [
        { label: 'Play on Roblox', url: '#', icon: <Gamepad2 className="w-4 h-4" /> },
      ],
    },
  ];

  const filteredProjects = projects.filter((p) => p.category === activeCategory);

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

  // Animate projects when category changes
  useEffect(() => {
    const projectCards = document.querySelectorAll('.project-card-animated');
    gsap.fromTo(
      projectCards,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power2.out',
      }
    );
  }, [activeCategory]);

  const getCategoryColor = (category: ProjectCategory) => {
    switch (category) {
      case 'web':
        return { primary: '#06b6d4', bg: 'rgba(6, 182, 212, 0.1)', border: 'rgba(6, 182, 212, 0.3)' };
      case 'uiux':
        return { primary: '#a855f7', bg: 'rgba(168, 85, 247, 0.1)', border: 'rgba(168, 85, 247, 0.3)' };
      case 'roblox':
        return { primary: '#ec4899', bg: 'rgba(236, 72, 153, 0.1)', border: 'rgba(236, 72, 153, 0.3)' };
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-400 text-sm font-medium mb-6">
            My Creations
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Explore My <span className="gradient-text">Worlds</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Each project is a different universe. Choose a world to explore what I&apos;ve built.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => {
            const colors = getCategoryColor(cat.id);
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  isActive ? 'text-white' : 'text-white/60 hover:text-white'
                }`}
                style={{
                  backgroundColor: isActive ? colors.bg : 'rgba(255,255,255,0.05)',
                  border: `1px solid ${isActive ? colors.border : 'rgba(255,255,255,0.1)'}`,
                  boxShadow: isActive ? `0 0 20px ${colors.primary}30` : 'none',
                }}
              >
                <span style={{ color: isActive ? colors.primary : 'inherit' }}>{cat.icon}</span>
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const colors = getCategoryColor(project.category);
            return (
              <div
                key={project.id}
                className="project-card-animated project-card group"
              >
                {/* Image */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-image w-full h-full object-cover transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-purple-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    {project.links?.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm hover:bg-white/20 transition-colors"
                      >
                        {link.icon}
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 rounded-md text-xs font-medium"
                        style={{
                          backgroundColor: colors.bg,
                          color: colors.primary,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-white/60 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Border Glow on Hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    boxShadow: `inset 0 0 0 1px ${colors.primary}50`,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* View All Link */}
        <div className="mt-12 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors group"
          >
            View All Projects
            <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
