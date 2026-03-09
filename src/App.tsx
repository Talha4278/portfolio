import { useState, useRef, useEffect } from 'react';
import { Mail, MapPin, Phone, Github, Linkedin, ExternalLink, Code2, Smartphone, Server, Database, Wrench, ChevronLeft, ChevronRight, X } from 'lucide-react';

function App() {
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null);
  const [thumbnailOffset, setThumbnailOffset] = useState<Record<string, number>>({});
  const lightboxRef = useRef<HTMLDivElement>(null);
  const THUMBNAILS_VISIBLE = 2;

  const openLightbox = (images: string[], index: number) => setLightbox({ images, index });
  useEffect(() => {
    if (lightbox) lightboxRef.current?.focus();
  }, [lightbox]);
  const closeLightbox = () => setLightbox(null);
  const goPrev = () => lightbox && setLightbox({ ...lightbox, index: (lightbox.index - 1 + lightbox.images.length) % lightbox.images.length });
  const goNext = () => lightbox && setLightbox({ ...lightbox, index: (lightbox.index + 1) % lightbox.images.length });

  const thumbnailGoPrev = (projectKey: string, total: number) => {
    const maxStart = Math.max(0, total - THUMBNAILS_VISIBLE);
    if (maxStart === 0) return;
    setThumbnailOffset((prev) => ({
      ...prev,
      [projectKey]: ((prev[projectKey] ?? 0) - 1 + maxStart + 1) % (maxStart + 1)
    }));
  };
  const thumbnailGoNext = (projectKey: string, total: number) => {
    const maxStart = Math.max(0, total - THUMBNAILS_VISIBLE);
    if (maxStart === 0) return;
    setThumbnailOffset((prev) => ({
      ...prev,
      [projectKey]: ((prev[projectKey] ?? 0) + 1) % (maxStart + 1)
    }));
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  interface Project {
    name: string;
    subtitle: string;
    live?: string;
    tech: string;
    description: string[];
    color: string;
    images?: string[];
  }

  const skills = {
    frontend: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Tailwind CSS'],
    mobile: ['Flutter', 'React Native'],
    backend: ['Node.js', 'Express.js', 'Firebase', 'Supabase'],
    databases: ['MongoDB', 'SQLite', 'Firestore'],
    tools: ['Git & GitHub', 'Postman', 'Vercel', 'Netlify']
  };

  const projectsByCategory: Record<string, Project[]> = {
    'Web Apps / Web Sites': [
      {
        name: 'Dentivista',
        subtitle: 'Dental & Aesthetics Clinic Marketing Website',
        live: 'https://dentivista.vercel.app/',
        tech: 'React 18, TypeScript, Vite 5, Tailwind CSS 3, Lucide React',
        description: [
          'Single-page marketing website for a dental and aesthetics clinic',
          'Brand message: "Your Health, Our Priority"',
          'Clean, professional green-themed UI to build trust and encourage bookings',
          'Highlights dental and aesthetic services'
        ],
        color: 'border-green-500'
      },
      {
        name: 'SheDrive',
        subtitle: 'Female Ride Sharing Platform',
        live: 'https://shedrive.online/',
        tech: 'React, TypeScript, Tailwind, Supabase, PostgreSQL',
        description: [
          'Built a full-stack ride-sharing platform focused on women\'s safety',
          'Implemented authentication & role-based access',
          'Integrated Supabase backend',
          'Built responsive UI with Tailwind',
          'Improved AI-generated code for scalability & maintainability'
        ],
        color: 'border-emerald-500'
      },
      {
        name: 'Wholesale Business Promo Website',
        subtitle: 'Marketing & Lead Generation Platform',
        live: 'https://wholsaleweb-dmd8.vercel.app/',
        tech: 'HTML5, CSS3, JavaScript, Responsive Design',
        description: [
          'Modern promotional website for a wholesale business to improve online visibility and generate qualified leads',
          'Showcases services and highlights products',
          'Frictionless contact experience to convert visitors'
        ],
        color: 'border-purple-500'
      },
      {
        name: 'Tourism Marketplace Platform',
        subtitle: '',
        tech: 'ASP.NET Core, JavaScript, SQLite',
        description: [
          'Full-stack tourism marketplace connecting tourists with travel agencies',
          'Booking & review system',
          'Admin management panel',
          'Structured relational database'
        ],
        color: 'border-blue-500'
      },
      {
        name: 'E-Commerce Platform',
        subtitle: '',
        live: 'https://eapp-eight.vercel.app/',
        tech: 'HTML, CSS, JavaScript, MongoDB',
        description: [
          'Clean UI/UX',
          'Checkout system',
          'Responsive layout'
        ],
        color: 'border-orange-500'
      }
    ],
    'Mobile Apps': [
      {
        name: 'Synergy Holistic',
        subtitle: 'Mental Wellness App',
        tech: 'Flutter, Firebase, Firestore',
        description: [
          'Role-based authentication',
          'Wellness dashboard',
          'Rich content & live sessions',
          'Secure storage & QR scanning'
        ],
        color: 'border-cyan-500',
        images: ['/synergy/synergy 1.jpeg', '/synergy/synergy 2.jpeg', '/synergy/synergy 3.jpeg', '/synergy/synergy 4.jpeg', '/synergy/synergy 5.jpeg', '/synergy/synergy 6.jpeg', '/synergy/synergy 7.jpeg', '/synergy/synergy 8.jpeg']
      },
      {
        name: 'Employee Productivity App',
        subtitle: '',
        tech: 'Flutter, Firebase Auth, Firestore',
        description: [
          'Task management system',
          'Real-time chat',
          'Push notifications',
          'Role-based routing'
        ],
        color: 'border-amber-500',
        images: ['/employ prod/emplo prod 1.jpg', '/employ prod/employ prod 2.jpg', '/employ prod/employ prod 3.jpg', '/employ prod/employ prod 4.jpg', '/employ prod/employ prod 5.jpg']
      },
      {
        name: 'Health Tracker App',
        subtitle: '',
        tech: 'Flutter, Material 3',
        description: [
          'GDPR-compliant consent',
          'Exercise & meal tracking',
          'Encrypted local storage',
          'Dashboard with charts'
        ],
        color: 'border-rose-500',
        images: ['/health tracker/health track 1.jpg', '/health tracker/health track 2.jpg', '/health tracker/health track 3.jpg', '/health tracker/health track 4.jpg', '/health tracker/health track 5.jpg', '/health tracker/health track 6.jpg', '/health tracker/health track 7.jpg', '/health tracker/health track 8.jpg']
      }
    ]
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-5xl mx-auto px-6 py-16 space-y-32">

        <section id="hero" className="min-h-screen flex flex-col justify-center animate-fadeIn">
          <div className="space-y-6">
            <h1 className="text-6xl md:text-7xl font-bold tracking-tight">
              Talha Sarfraz
            </h1>
            <p className="text-2xl md:text-3xl text-gray-400 font-light">
              Web & Mobile App Developer
            </p>
            <p className="text-lg text-gray-500 max-w-2xl leading-relaxed">
              I build scalable web and cross-platform mobile applications using Flutter, React Native, and modern backend technologies.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-4 text-gray-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Islamabad, Pakistan</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:talhasarfraz024@gmail.com" className="hover:text-white transition-colors">
                  talhasarfraz024@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+92 309 3622732</span>
              </div>
              <div className="flex items-center gap-4">
                <a href="https://github.com/Talha4278" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <a href="https://www.linkedin.com/in/talha-sarfraz-0227a9176/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="https://www.upwork.com/freelancers/~01d43c2f89e0405ca6?mp_source=share" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  <span className="text-sm font-medium">Upwork</span>
                </a>
              </div>
            </div>

            <button
              onClick={() => scrollToSection('projects')}
              className="mt-8 px-8 py-3 bg-white text-black font-medium rounded hover:bg-gray-200 transition-all duration-300 hover:scale-105"
            >
              View My Work
            </button>
          </div>
        </section>

        <section id="about" className="space-y-8">
          <h2 className="text-4xl font-bold">About Me</h2>
          <div className="space-y-4 text-gray-400 text-lg leading-relaxed">
            <p>
              I am a Web & Mobile Application Developer currently pursuing BS in Information Technology at Air University (2021–2025).
            </p>
            <p>I specialize in building scalable, user-focused applications using:</p>
            <ul className="list-none space-y-2 pl-0">
              <li><span className="text-white">Flutter & React Native</span> (Cross-platform mobile apps)</li>
              <li><span className="text-white">Node.js & Express.js</span> (Backend development)</li>
              <li><span className="text-white">Firebase & Supabase</span> (Authentication & BaaS)</li>
              <li><span className="text-white">MongoDB & SQLite</span> (Databases)</li>
            </ul>
            <p>
              I focus on clean architecture, maintainable code, and smooth user experiences from development to deployment.
            </p>
          </div>
        </section>

        <section id="skills" className="space-y-8">
          <h2 className="text-4xl font-bold">Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            <div className="border border-gray-800 rounded-lg p-6 hover:border-gray-600 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <Code2 className="w-6 h-6 text-gray-400" />
                <h3 className="text-xl font-semibold">Frontend</h3>
              </div>
              <ul className="space-y-2 text-gray-400">
                {skills.frontend.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>

            <div className="border border-gray-800 rounded-lg p-6 hover:border-gray-600 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <Smartphone className="w-6 h-6 text-gray-400" />
                <h3 className="text-xl font-semibold">Mobile</h3>
              </div>
              <ul className="space-y-2 text-gray-400">
                {skills.mobile.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>

            <div className="border border-gray-800 rounded-lg p-6 hover:border-gray-600 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <Server className="w-6 h-6 text-gray-400" />
                <h3 className="text-xl font-semibold">Backend</h3>
              </div>
              <ul className="space-y-2 text-gray-400">
                {skills.backend.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>

            <div className="border border-gray-800 rounded-lg p-6 hover:border-gray-600 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <Database className="w-6 h-6 text-gray-400" />
                <h3 className="text-xl font-semibold">Databases</h3>
              </div>
              <ul className="space-y-2 text-gray-400">
                {skills.databases.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>

            <div className="border border-gray-800 rounded-lg p-6 hover:border-gray-600 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <Wrench className="w-6 h-6 text-gray-400" />
                <h3 className="text-xl font-semibold">Tools</h3>
              </div>
              <ul className="space-y-2 text-gray-400">
                {skills.tools.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="projects" className="space-y-8">
          <h2 className="text-4xl font-bold">Projects</h2>
          {Object.entries(projectsByCategory).map(([category, projects]) => (
            <div key={category} className="space-y-6">
              <h3 className="text-2xl font-semibold text-gray-300 mb-4">{category}</h3>
              {projects.map((project, projectIndex) => {
                const projectKey = `${category}-${projectIndex}`;
                return (
              <div
                key={projectKey}
                className={`border-l-4 ${project.color} bg-gray-900/30 p-6 rounded-r-lg hover:bg-gray-900/50 transition-all duration-300 flex flex-col md:flex-row gap-6`}
              >
                <div className="flex-1 min-w-0">
                  <h3 className="text-2xl font-bold">
                    {project.name}
                    {project.subtitle && <span className="text-gray-400 font-normal"> – {project.subtitle}</span>}
                  </h3>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-gray-400 hover:text-white flex items-center gap-1 mt-1"
                    >
                      Live: {project.live}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  <p className="text-sm text-gray-500 mt-2">
                    <span className="font-medium">Tech:</span> {project.tech}
                  </p>
                  <ul className="mt-4 space-y-2 text-gray-400">
                    {project.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-gray-600 mt-1.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {project.images && project.images.length > 0 && (() => {
                  const images = project.images;
                  const total = images.length;
                  const start = thumbnailOffset[projectKey] ?? 0;
                  const visibleCount = Math.min(THUMBNAILS_VISIBLE, total);
                  const slice = images.slice(start, start + visibleCount);
                  const maxStart = Math.max(0, total - visibleCount);
                  const canPrev = maxStart > 0;
                  const canNext = maxStart > 0;
                  return (
                    <div className="flex shrink-0 items-center gap-2 w-full md:w-auto md:min-w-[200px]">
                      {canPrev && (
                        <button
                          type="button"
                          onClick={() => thumbnailGoPrev(projectKey, total)}
                          className="shrink-0 p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-700/50 transition-colors"
                          aria-label="Previous thumbnails"
                        >
                          <ChevronLeft className="w-6 h-6" />
                        </button>
                      )}
                      <div className="flex flex-1 gap-2 min-w-0 justify-center">
                        {slice.map((src: string, i: number) => {
                          const imgIndex = start + i;
                          return (
                            <button
                              key={imgIndex}
                              type="button"
                              onClick={() => openLightbox(project.images!, imgIndex)}
                              className="focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-gray-900 rounded-lg shrink-0 bg-gray-800"
                            >
                              <img
                                src={encodeURI(src)}
                                alt={`${project.name} screenshot ${imgIndex + 1}`}
                                className="h-28 w-32 object-contain rounded-lg border border-gray-700 hover:border-cyan-500 transition-colors cursor-pointer"
                              />
                            </button>
                          );
                        })}
                      </div>
                      {canNext && (
                        <button
                          type="button"
                          onClick={() => thumbnailGoNext(projectKey, total)}
                          className="shrink-0 p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-700/50 transition-colors"
                          aria-label="Next thumbnails"
                        >
                          <ChevronRight className="w-6 h-6" />
                        </button>
                      )}
                    </div>
                  );
                })()}
              </div>
                );
              })}
            </div>
          ))}
        </section>

        <section id="contact" className="space-y-8 pb-16">
          <div className="text-center space-y-6">
            <h2 className="text-4xl font-bold">Let's build something impactful together.</h2>
            <p className="text-xl text-gray-400">
              I'm available for freelance and full-time opportunities.
            </p>
            <a
              href="mailto:talhasarfraz024@gmail.com"
              className="inline-block mt-8 px-8 py-3 bg-white text-black font-medium rounded hover:bg-gray-200 transition-all duration-300 hover:scale-105"
            >
              Contact Me
            </a>
          </div>
        </section>
      </div>

      {lightbox && (
        <div
          ref={lightboxRef}
          tabIndex={0}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 outline-none"
          onClick={closeLightbox}
          onKeyDown={(e) => {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') goPrev();
            if (e.key === 'ArrowRight') goNext();
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Image slideshow"
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white rounded-full hover:bg-white/10 transition-colors z-10"
            aria-label="Close"
          >
            <X className="w-8 h-8" />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); goPrev(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 text-white/80 hover:text-white rounded-full hover:bg-white/10 transition-colors z-10"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-10 h-10" />
          </button>
          <img
            src={encodeURI(lightbox.images[lightbox.index])}
            alt={`Slide ${lightbox.index + 1} of ${lightbox.images.length}`}
            className="max-h-[90vh] max-w-[90vw] w-auto h-auto object-contain rounded"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); goNext(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-white/80 hover:text-white rounded-full hover:bg-white/10 transition-colors z-10"
            aria-label="Next image"
          >
            <ChevronRight className="w-10 h-10" />
          </button>
          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/70 text-sm">
            {lightbox.index + 1} / {lightbox.images.length}
          </span>
        </div>
      )}
    </div>
  );
}

export default App;
