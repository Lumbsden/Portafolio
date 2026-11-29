
import { useState } from 'react'
import './App.css'
import tahilynPhoto from './assets/tahilyn-portfolio.png'

const projectImages = import.meta.glob<string>(
  './assets/projects/*.png',
  { eager: true, import: 'default' }
)

const filters = [
  'Todos',
  'Desarrollo web',
  'Videojuegos',
  'QA e IA',
] as const

type Filter = typeof filters[number]

/* =========================================
   TECNOLOGÍAS
========================================= */

const skillGroups = [
  {
    title: 'Desarrollo de software',
    technologies: [
      { name: 'HTML5', icon: 'html5/html5-original' },
      { name: 'CSS3', icon: 'css3/css3-original' },
      { name: 'JavaScript', icon: 'javascript/javascript-original' },
      { name: 'TypeScript', icon: 'typescript/typescript-original' },
      { name: 'React', icon: 'react/react-original' },
      { name: 'Python', icon: 'python/python-original' },
    ],
  },
  {
    title: 'Quality Assurance',
    technologies: [
      { name: 'Postman', icon: 'postman/postman-original' },
      { name: 'API Testing', icon: '' },
      { name: 'REST APIs', icon: '' },
      { name: 'Swagger', icon: 'swagger/swagger-original' },
      { name: 'OpenAPI', icon: '' },
      { name: 'Mobile Testing', icon: '' },
      { name: 'Test Cases', icon: '' },
      { name: 'Bug Reporting', icon: '' },
      { name: 'JSON', icon: 'json/json-original' },
    ],
  },
  {
    title: 'Herramientas de desarrollo',
    technologies: [
      { name: 'Git', icon: 'git/git-original' },
      { name: 'GitHub', icon: 'github/github-original' },
      { name: 'VS Code', icon: 'vscode/vscode-original' },
      { name: 'Vite', icon: 'vitejs/vitejs-original' },
      { name: 'npm', icon: 'npm/npm-original-wordmark' },
      { name: 'Netlify', icon: 'netlify/netlify-original' },
    ],
  },
]

/* =========================================
   EXPERIENCIA TÉCNICA
========================================= */

const experiences = [
  {
    title: 'QA Testing & API Documentation',
    category: 'QUALITY ASSURANCE',
    description:
      'Experiencia práctica en validación funcional de APIs REST, flujos de onboarding, documentación técnica y aseguramiento de la calidad de software.',
    activities: [
      'Pruebas manuales de APIs',
      'Validación de respuestas JSON',
      'Escenarios positivos y negativos',
      'Documentación de endpoints',
      'Evidencias de pruebas',
    ],
    technologies: [
      'Postman',
      'Swagger',
      'OpenAPI',
      'REST APIs',
      'HTTP',
    ],
  },
  {
    title: 'Software Development',
    category: 'DESARROLLO',
    description:
      'Desarrollo de proyectos personales y colaborativos, creación de aplicaciones web, interfaces responsivas y mantenimiento de soluciones digitales.',
    activities: [
      'Desarrollo frontend',
      'Diseño de interfaces',
      'Control de versiones',
      'Despliegue de aplicaciones',
      'Resolución de errores',
    ],
    technologies: [
      'React',
      'JavaScript',
      'TypeScript',
      'Git',
      'GitHub',
    ],
  },
  {
    title: 'Game Development',
    category: 'VIDEOJUEGOS',
    description:
      'Participación en proyectos colaborativos de videojuegos, con interés en la jugabilidad, validación funcional y mejora de la experiencia del usuario.',
    activities: [
      'Proyectos colaborativos',
      'Evaluación de jugabilidad',
      'Pruebas funcionales',
      'Mejora de interfaces',
    ],
    technologies: [
      'Game Development',
      'QA Testing',
      'UI/UX',
    ],
  },
]

/* =========================================
   PROYECTOS
========================================= */

type Project = {
  title: string
  initials: string
  category: string
  filter: Exclude<Filter, 'Todos'>
  description: string
  technologies: string[]
  status: string
  image?: string
  promotional?: boolean
  collaboration?: string
  github?: string
  demo?: string
}

const projects: Project[] = [
  {
    title: 'ChessBattles',
    initials: 'CB',
    category: 'VIDEOJUEGO',
    filter: 'Videojuegos',
    description:
      'Videojuego de ajedrez con modalidades 2D y 3D, inteligencia artificial y funcionalidades multijugador en desarrollo.',
    technologies: [
      'Game Development',
      'QA Testing',
      'Multiplayer',
    ],
    status: 'En desarrollo',
    image: 'chessbattles.png',
    promotional: true,
    collaboration: 'En colaboración con Edgar Gómez',
    demo: 'https://xchessbattles.netlify.app/',
  },
  {
    title: 'MindCircuit',
    initials: 'MC',
    category: 'VIDEOJUEGO',
    filter: 'Videojuegos',
    description:
      'Rompecabezas visual que desafía los reflejos, la concentración y el pensamiento estratégico mediante la conexión de nodos de energía.',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Supabase',
    ],
    status: 'En actualización',
    image: 'mindcircuit.png',
    promotional: true,
    collaboration: 'En colaboración con Edgar Gómez',
    demo: 'https://mindcircuit.netlify.app/',
  },
  {
    title: 'Generative Mobile Art',
    initials: 'GA',
    category: 'CREATIVE CODING',
    filter: 'Desarrollo web',
    description:
      'Experiencia web interactiva que genera composiciones artísticas animadas mediante patrones, partículas y colores dinámicos.',
    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'Creative Coding',
    ],
    status: 'Completado',
    image: 'generative-mobile-art.png',
    promotional: true,
    github: 'https://github.com/Lumbsden/generative-mobile-art',
    demo: 'https://lumbsden.github.io/generative-mobile-art/',
  },
  {
    title: 'TestPilot AI',
    initials: 'AI',
    category: 'QA / INTELIGENCIA ARTIFICIAL',
    filter: 'QA e IA',
    description:
      'Prototipo para crear y organizar casos de prueba, registrar resultados y exportar información. La integración de inteligencia artificial está pendiente.',
    technologies: [
      'React',
      'TypeScript',
      'Node.js',
      'QA Testing',
    ],
    status: 'Prototipo de hackathon',
    image: 'testpilot-ai.png',
    github: 'https://github.com/Lumbsden/testpilot-ai',
  },
  {
    title: 'Medicitas',
    initials: 'MD',
    category: 'HEALTHTECH',
    filter: 'Desarrollo web',
    description:
      'Sistema de gestión de citas médicas que facilita la consulta de disponibilidad, la reserva de citas y la administración de clínicas.',
    technologies: [
      'Cloudflare',
      'D1',
      'Drizzle ORM',
    ],
    status: 'En pausa',
    image: 'medicitas.png',
  },
  {
    title: 'NexoTerritorio',
    initials: 'NT',
    category: 'SOFTWARE',
    filter: 'Desarrollo web',
    description:
      'Proyecto tecnológico orientado al desarrollo de soluciones digitales y la construcción de un producto mínimo viable.',
    technologies: [
      'MVP',
      'Software Development',
    ],
    status: 'Pendiente de actualización',
    image: 'nexoterritorio.png',
  },
  {
    title: 'LumbsdenStore',
    initials: 'LS',
    category: 'E-COMMERCE',
    filter: 'Desarrollo web',
    description:
      'Tienda web con catálogo de productos, páginas de detalle, selección de cantidades y carrito de compras persistente.',
    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'LocalStorage',
    ],
    status: 'En actualización',
    image: 'lumbsdenstore.png',
  },
  {
    title: 'API Testing',
    initials: 'QA',
    category: 'QUALITY ASSURANCE',
    filter: 'QA e IA',
    description:
      'Caso de estudio sobre validación de APIs REST, códigos HTTP, respuestas JSON, escenarios de prueba y reporte de defectos.',
    technologies: [
      'Postman',
      'REST API',
      'JSON',
      'QA',
    ],
    status: 'Caso de estudio en preparación',
    image: 'api-testing.png',
  },
]

const navigation = [
  { title: 'Inicio', href: '#inicio' },
  { title: 'Tecnologías', href: '#skills' },
  { title: 'Proyectos', href: '#proyectos' },
  { title: 'Sobre mí', href: '#sobre-mi' },
  { title: 'Experiencia', href: '#experiencia' },
  { title: 'Contacto', href: '#contacto' },
]

function App() {
  const [activeFilter, setActiveFilter] =
    useState<Filter>('Todos')

  const visibleProjects =
    activeFilter === 'Todos'
      ? projects
      : projects.filter(
          (project) => project.filter === activeFilter
        )

  return (
    <main>

      {/* INICIO */}

      <section className="hero" id="inicio">

        <nav
          className="navbar"
          aria-label="Navegación principal"
        >
          <a href="#inicio" className="logo">
            TL.
          </a>

          <div className="nav-links">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.title}
              </a>
            ))}
          </div>
        </nav>

        <div className="hero-content">

          <div className="hero-text">

            <p className="hello">Hola, soy</p>

            <h1>
              Tahilyn <span>Lumbsden</span>
            </h1>

            <h2
              className="professional-title"
              translate="no"
            >
              Software Developer <span>&</span> QA Tester
            </h2>

            <p className="description">
              Desarrollo soluciones tecnológicas combinando
              programación, control de calidad e innovación.
              Trabajo en aplicaciones web, testing de software,
              videojuegos y proyectos colaborativos, con un
              enfoque en la mejora continua, la funcionalidad
              y la experiencia del usuario.
            </p>

            <div className="buttons">

              <a
                href="#proyectos"
                className="primary-button"
              >
                Ver proyectos ↗
              </a>

              <a
                href="https://github.com/Lumbsden"
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-button"
              >
                GitHub
              </a>

            </div>
          </div>

          <div className="hero-photo-wrapper">

            <div
              className="hero-photo-glow"
              aria-hidden="true"
            />

            <img
              src={tahilynPhoto}
              alt="Fotografía profesional de Tahilyn Lumbsden"
              className="hero-photo"
            />

          </div>
        </div>
      </section>


      {/* TECNOLOGÍAS */}

      <section className="skills" id="skills">

        <div className="section-header">
          <span className="section-number">01.</span>
          <p className="section-tag">TECNOLOGÍAS</p>
        </div>

        <div className="skills-intro">

          <h2>
            Tecnologías que utilizo
            <span> para construir soluciones.</span>
          </h2>

          <p>
            Combino herramientas de desarrollo,
            metodologías de control de calidad
            y tecnologías modernas para crear
            y validar productos digitales.
          </p>

        </div>

        <div className="skills-grid">

          {skillGroups.map((group, index) => (
            <article
              className="skill-group"
              key={group.title}
            >

              <span className="skill-group-number">
                {String(index + 1).padStart(2, '0')}
              </span>

              <h3>{group.title}</h3>

              <div className="skill-tags">

                {group.technologies.map((technology) => (
                  <span key={technology.name}>

                    {technology.icon && (
                      <img
                        src={`https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${technology.icon}.svg`}
                        alt=""
                        width="24"
                        height="24"
                        loading="lazy"
                        className={
                          technology.name === 'GitHub'
                            ? 'github-icon'
                            : ''
                        }
                        onError={(event) => {
                          event.currentTarget.hidden = true
                        }}
                      />
                    )}

                    {technology.name}

                  </span>
                ))}

              </div>
            </article>
          ))}

        </div>
      </section>


      {/* PROYECTOS */}

      <section className="projects" id="proyectos">

        <div className="section-header">
          <span className="section-number">02.</span>
          <p className="section-tag">PORTAFOLIO</p>
        </div>

        <div className="projects-heading">

          <h2>
            Ideas convertidas en
            <span> proyectos reales.</span>
          </h2>

          <p>
            Explora mis proyectos personales y colaborativos
            en desarrollo de software, videojuegos,
            inteligencia artificial y Quality Assurance.
          </p>

        </div>

        <div className="project-toolbar">

          <div
            className="project-filters"
            role="group"
            aria-label="Filtrar proyectos"
          >

            {filters.map((filter) => (
              <button
                type="button"
                key={filter}
                aria-pressed={activeFilter === filter}
                className={`filter-button ${
                  activeFilter === filter ? 'active' : ''
                }`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}

          </div>

          <p className="project-count" aria-live="polite">
            {visibleProjects.length} proyectos
          </p>

        </div>

        <div className="projects-grid">

          {visibleProjects.map((project) => {
            const imageUrl = project.image
              ? projectImages[
                  `./assets/projects/${project.image}`
                ]
              : undefined

            return (
              <article
                className="project-card"
                key={project.title}
              >

                <div className="project-image-wrapper">

                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={`Portada de ${project.title}`}
                      className="project-image"
                      loading="lazy"
                    />
                  ) : (
                    <div className="project-placeholder">
                      <strong>{project.initials}</strong>
                      <span>{project.title}</span>
                    </div>
                  )}

                  <span className="project-category">
                    {project.category}
                  </span>

                  {imageUrl && project.promotional && (
                    <span className="concept-label">
                      Imagen promocional
                    </span>
                  )}

                </div>

                <div className="project-body">

                  <div className="project-status">
                    <span
                      className="status-dot"
                      aria-hidden="true"
                    />
                    {project.status}
                  </div>

                  <h3>{project.title}</h3>

                  {project.collaboration && (
                    <p className="collaboration">
                      {project.collaboration}
                    </p>
                  )}

                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="project-technologies">

                    {project.technologies.map((technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    ))}

                  </div>

                  <div className="project-links">

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-demo"
                      >
                        {project.filter === 'Videojuegos'
                          ? 'Jugar ahora ↗'
                          : 'Ver proyecto ↗'}
                      </a>
                    )}

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-code"
                      >
                        Ver código ↗
                      </a>
                    )}

                    {!project.demo && !project.github && (
                      <span className="project-pending">
                        Más información próximamente
                      </span>
                    )}

                  </div>
                </div>
              </article>
            )
          })}

        </div>
      </section>


      {/* SOBRE MÍ */}

      <section className="about" id="sobre-mi">

        <div className="section-header">
          <span className="section-number">03.</span>
          <p className="section-tag">SOBRE MÍ</p>
        </div>

        <div className="about-content">

          <div>
            <h2>
              Aprendo construyendo,
              <span> pruebo mejorando.</span>
            </h2>
          </div>

          <div className="about-text">

            <p>
              Soy desarrolladora de software y QA Tester
              en constante formación, apasionada por la
              tecnología, la creatividad y la resolución
              de problemas.
            </p>

            <p>
              Mi perfil combina desarrollo de aplicaciones,
              aseguramiento de la calidad y documentación
              técnica. Me interesa comprender los sistemas
              desde su construcción hasta su validación.
            </p>

            <p>
              Actualmente trabajo en proyectos personales
              y colaborativos relacionados con desarrollo
              web, videojuegos e inteligencia artificial.
            </p>

            <p>
              Mi objetivo es continuar creciendo dentro
              de la industria tecnológica, fortaleciendo
              mis competencias y aportando soluciones
              funcionales, confiables y bien estructuradas.
            </p>

          </div>
        </div>
      </section>


      {/* EXPERIENCIA TÉCNICA */}

      <section className="skills" id="experiencia">

        <div className="section-header">
          <span className="section-number">04.</span>
          <p className="section-tag">EXPERIENCIA TÉCNICA</p>
        </div>

        <div className="skills-intro">

          <h2>
            Construyendo experiencia
            <span> a través de la práctica.</span>
          </h2>

          <p>
            Mi trayectoria tecnológica combina desarrollo,
            pruebas de software, documentación técnica
            y participación en proyectos colaborativos.
          </p>

        </div>

        <div className="projects-grid">

          {experiences.map((experience) => (
            <article
              className="project-card"
              key={experience.title}
            >

              <div className="project-body">

                <div className="project-status">
                  <span
                    className="status-dot"
                    aria-hidden="true"
                  />
                  {experience.category}
                </div>

                <h3>{experience.title}</h3>

                <p className="project-description">
                  {experience.description}
                </p>

                <ul
                  style={{
                    color: '#aaa6b8',
                    fontSize: '0.9rem',
                    lineHeight: '1.9',
                    paddingLeft: '20px',
                    marginTop: '20px',
                  }}
                >
                  {experience.activities.map((activity) => (
                    <li key={activity}>{activity}</li>
                  ))}
                </ul>

                <div
                  className="project-technologies"
                  style={{ marginTop: 'auto', paddingTop: '20px' }}
                >
                  {experience.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

              </div>
            </article>
          ))}

        </div>

        <p
          style={{
            color: '#aaa6b8',
            fontSize: '0.85rem',
            lineHeight: '1.7',
            marginTop: '28px',
          }}
        >
          La información presentada describe competencias
          técnicas generales y respeta la confidencialidad
          de los proyectos profesionales.
        </p>

      </section>


      {/* FORMACIÓN CONTINUA */}

      <section className="about" id="formacion">

        <div className="section-header">
          <span className="section-number">05.</span>
          <p className="section-tag">FORMACIÓN CONTINUA</p>
        </div>

        <div className="about-content">

          <div>
            <h2>
              El aprendizaje
              <span> nunca se detiene.</span>
            </h2>
          </div>

          <div className="about-text">

            <p>
              Mantengo un enfoque de aprendizaje continuo
              mediante proyectos prácticos, investigación
              y exploración de nuevas tecnologías.
            </p>

            <p>
              Actualmente busco fortalecer mis conocimientos
              en desarrollo de software, automatización de
              pruebas, inteligencia artificial y buenas
              prácticas de calidad.
            </p>

            <div className="skill-tags">
              <span>Software Engineering</span>
              <span>Test Automation</span>
              <span>Artificial Intelligence</span>
              <span>API Testing</span>
              <span>Game Development</span>
              <span>Cybersecurity</span>
            </div>

          </div>
        </div>
      </section>


      {/* CONTACTO */}

      <section className="contact" id="contacto">

        <div className="section-header">
          <span className="section-number">06.</span>
          <p className="section-tag">CONTACTO</p>
        </div>

        <div className="contact-content">

          <p className="contact-small">
            ¿TIENES UN PROYECTO O UNA OPORTUNIDAD?
          </p>

          <h2>
            Construyamos algo
            <span> juntos.</span>
          </h2>

          <p className="contact-description">
            Estoy abierta a oportunidades profesionales,
            proyectos y colaboraciones relacionadas con
            desarrollo de software, Quality Assurance
            y tecnología.
          </p>

          <div className="contact-actions">

            <a
              href="mailto:tahilynlumbsden@gmail.com"
              className="primary-button"
            >
              Enviar correo ↗
            </a>

            <a
              href="https://github.com/Lumbsden"
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-button"
            >
              Ver GitHub ↗
            </a>

          </div>

          <p
            style={{
              color: '#aaa6b8',
              marginTop: '30px',
              fontSize: '0.9rem',
            }}
          >
            Panamá · Disponible para oportunidades remotas
          </p>

        </div>
      </section>


      {/* FOOTER */}

      <footer className="footer">

        <div className="footer-content">

          <div>
            <strong>TL.</strong>
            <p>Software Developer & QA Tester</p>
          </div>

          <div className="footer-links">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.title}
              </a>
            ))}
          </div>

        </div>

        <div className="footer-bottom">

          <span>
            © {new Date().getFullYear()} Tahilyn Lumbsden
          </span>

          <span>
            Diseñado y desarrollado con React + TypeScript
          </span>

        </div>
      </footer>

    </main>
  )
}

export default App
