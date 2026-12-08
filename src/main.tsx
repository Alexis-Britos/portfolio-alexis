
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { profile, technologies, projects, type Project } from './data';
import './styles.css';

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

const emailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`;

function External({
  href,
  children,
  className = '',
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}

function ProjectCard({ project: p }: { project: Project }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="project panel">
      {p.image && (
        <img
          className="project-image"
          src={asset(p.image)}
          alt={`Vista de ${p.name}`}
          loading="lazy"
        />
      )}

      <div className="project-body">
        <h3>{p.name}</h3>
        <p>{p.description}</p>

        <div className="tags">
          {p.technologies.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>

        <div className="actions">
          {p.demo && (
            <External href={p.demo} className="btn primary">
              Probar sistema
            </External>
          )}

          {p.repository && (
            <External href={p.repository} className="btn secondary">
              Código
            </External>
          )}

          <button
            className="btn secondary"
            aria-expanded={expanded}
            aria-controls={`detail-${p.id}`}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? 'Ocultar detalles' : 'Ver detalles'}
          </button>
        </div>

        {expanded && (
          <p id={`detail-${p.id}`} className="details">
            {p.details}
          </p>
        )}
      </div>
    </article>
  );
}

function App() {
  const [menu, setMenu] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <>
      <a className="skip" href="#inicio">
        Saltar al contenido
      </a>

      {/* Navegación */}
      <header>
        <nav className="wrap nav" aria-label="Navegación principal">
          <a href="#inicio" className="brand">
            <span className="mark">
              AB<span>.</span>
            </span>
            <span>Alexis Britos</span>
          </a>

          <button
            className="menu"
            aria-expanded={menu}
            aria-controls="navigation"
            onClick={() => setMenu(!menu)}
          >
            {menu ? 'Cerrar' : 'Menú'}
          </button>

          <div
            id="navigation"
            className={`navlinks ${menu ? 'open' : ''}`}
          >
            {[
              ['inicio', 'Inicio'],
              ['sobre-mi', 'Sobre mí'],
              ['tecnologias', 'Tecnologías'],
              ['proyectos', 'Proyectos'],
              ['contacto', 'Contacto'],
            ].map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMenu(false)}
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main>
        {/* Inicio */}
        <section id="inicio" className="hero wrap">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="dot" />
              DESARROLLO DE SOFTWARE · CIBERSEGURIDAD
            </div>

            <h1>
              Hola, soy{' '}
              <span>
                Alexis
                <br />
                Britos Franco.
              </span>
            </h1>

            <p className="role">{profile.title}</p>

            <p className="intro">
              Me interesa construir soluciones de software funcionales,
              aprender nuevas tecnologías y seguir creciendo en el mundo
              de los sistemas.
            </p>

            <div className="actions">
              <a className="btn primary" href="#proyectos">
                Explorar proyectos <span aria-hidden="true">↓</span>
              </a>

              <a className="btn secondary" href="#contacto">
                Contactarme
              </a>
            </div>

            <div className="social">
              <External href={profile.github}>GitHub</External>
              <External href={profile.linkedin}>LinkedIn</External>

              {profile.cv && (
                <a href={asset(profile.cv)} download>
                  Descargar CV ↓
                </a>
              )}
            </div>
          </div>

          <div className="portrait-wrap">
            <div className="portrait">
              {profile.photo && !photoFailed ? (
                <img
                  src={asset(profile.photo)}
                  alt={profile.name}
                  onError={() => setPhotoFailed(true)}
                />
              ) : (
                <div
                  className="monogram"
                  aria-label="Iniciales de Alexis Britos"
                >
                  AB<span>.</span>
                </div>
              )}

              <div className="portrait-caption">
                <span className="dot" />
                SOFTWARE &amp; SECURITY
              </div>
            </div>

            <span className="corner top" />
            <span className="corner bottom" />
          </div>
        </section>

        {/* Sobre mí */}
        <section id="sobre-mi" className="section wrap">
          <div className="eyebrow">01 / PERFIL</div>

          <h2>
            Sobre mí<span>.</span>
          </h2>

          <div className="about-grid">
            <div className="panel about">
              <p>
                Soy Técnico en Programación y actualmente estudio la
                Licenciatura en Ciberseguridad. Mi objetivo es seguir
                desarrollándome profesionalmente en el área de sistemas,
                combinando el desarrollo de aplicaciones con una formación
                en seguridad informática.
              </p>

              <p>
                Estoy interesado en oportunidades laborales y en colaborar
                en proyectos de software.
              </p>
            </div>

            <div className="panel focus">
              <span className="eyebrow">MI ENFOQUE</span>

              <h3>Aprender. Construir. Mejorar.</h3>

              <p>
                Desarrollo web, servicios backend, bases de datos y seguridad.
              </p>
            </div>
          </div>
        </section>

        {/* Tecnologías */}
        <section id="tecnologias" className="section wrap">
          <div className="eyebrow">02 / HERRAMIENTAS</div>

          <h2>
            Tecnologías<span>.</span>
          </h2>

          <p className="section-desc">
            Herramientas y tecnologías con las que trabajo y continúo
            aprendiendo.
          </p>

          <div className="tech-grid">
            {technologies.map((t) => (
              <article className="panel tech" key={t.name}>
                <span className="tech-icon" aria-hidden="true">
                  {t.short}
                </span>

                <div>
                  <h3>{t.name}</h3>
                  <p>{t.area}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Proyectos */}
        <section id="proyectos" className="section wrap">
          <div className="eyebrow">03 / PORTFOLIO</div>

          <h2>
            Mis proyectos<span>.</span>
          </h2>

          <p className="section-desc">
            Un espacio para compartir mis desarrollos, sus funcionalidades
            y las tecnologías utilizadas.
          </p>

          {projects.length ? (
            <div className="project-grid">
              {projects.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          ) : (
            <div className="panel empty">
              <span className="empty-icon" aria-hidden="true">
                &lt;/&gt;
              </span>

              <h3>Próximamente, mis proyectos</h3>

              <p>
                Estoy preparando mis desarrollos para compartirlos en este
                espacio.
              </p>

              <External href={profile.github} className="btn secondary">
                Visitar GitHub
              </External>
            </div>
          )}
        </section>

        {/* Contacto */}
        <section id="contacto" className="section wrap">
          <div className="panel contact">
            <div>
              <div className="eyebrow">04 / CONTACTO</div>

              <h2>
                Hablemos<span>.</span>
              </h2>

              <p>
                ¿Tenés una oportunidad laboral o un proyecto en mente?
                Podés contactarme por correo o LinkedIn.
              </p>

              <a
                className="email"
                href={emailUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {profile.email}
              </a>
            </div>

            <div className="actions">
              <External href={emailUrl} className="btn primary">
                Enviar correo
              </External>

              <External
                className="btn secondary"
                href={profile.linkedin}
              >
                LinkedIn
              </External>

              {profile.cv && (
                <a
                  className="btn secondary"
                  href={asset(profile.cv)}
                  download
                >
                  Descargar CV ↓
                </a>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Pie de página */}
      <footer className="wrap">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>

        <a href="#inicio">Volver arriba ↑</a>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
