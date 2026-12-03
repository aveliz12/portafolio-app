import Image from "next/image";
import QueryHero from "./QueryHero";
import { perfil, appsClientes, experiencia, repos } from "./data";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <a className="skip" href="#contenido">
        Saltar al contenido
      </a>

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a href="#inicio" className={styles.brand}>
            {perfil.nombre}
          </a>
          <nav aria-label="Secciones">
            <ul className={styles.nav}>
              <li><a href="#proyectos">Proyectos</a></li>
              <li><a href="#experiencia">Experiencia</a></li>
              <li><a href="#codigo">Código</a></li>
              <li><a href="#contacto">Contacto</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="contenido">
        <section id="inicio" className={styles.hero}>
          <div className={styles.heroText}>
            <Image
              src="/img/alexander.jpg"
              alt="Retrato de Alexander Véliz"
              width={96}
              height={96}
              className={styles.avatar}
              priority
            />
            <h1 className={styles.title}>{perfil.nombre}</h1>
            <p className={styles.lede}>
              Ingeniero en Software en {perfil.base}. Construyo apps web y
              móviles completas: la interfaz, la API y la base de datos.
            </p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#proyectos">
                Ver proyectos
              </a>
              <a className={styles.secondary} href={`mailto:${perfil.email}`}>
                Escribirme
              </a>
            </div>
          </div>
          <div className={styles.heroQuery}>
            <QueryHero />
          </div>
        </section>

        <section id="proyectos" className={styles.section} aria-labelledby="proyectos-h">
          <h2 id="proyectos-h" className={styles.h2}>Apps para clientes</h2>
          <div className={styles.cases}>
            {appsClientes.map((app) => (
              <article key={app.nombre} className={styles.case}>
                <figure className={styles.shot}>
                  <Image
                    src={app.imagen}
                    alt={app.alt}
                    width={app.ancho}
                    height={app.alto}
                    sizes="(max-width: 1160px) 100vw, 1120px"
                  />
                </figure>
                <div className={styles.caseBody}>
                  <div>
                    <h3 className={styles.h3}>{app.nombre}</h3>
                    <p className={styles.meta}>
                      {app.cliente}
                      <br />
                      {app.rol}, {app.periodo}
                    </p>
                  </div>
                  <div>
                    <p className={styles.prose}>{app.descripcion}</p>
                    <ul className={styles.tags} aria-label="Tecnologías">
                      {app.stack.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experiencia" className={styles.section} aria-labelledby="experiencia-h">
          <h2 id="experiencia-h" className={styles.h2}>Experiencia</h2>
          <ol className={styles.timeline}>
            {experiencia.map((e) => (
              <li key={`${e.lugar}-${e.periodo}`} className={styles.stage}>
                <p className={styles.period}>{e.periodo}</p>
                <div>
                  <h3 className={styles.h3}>
                    {e.puesto}
                    <span className={styles.place}>{e.lugar}</span>
                  </h3>
                  <p className={styles.prose}>{e.detalle}</p>
                  <ul className={styles.tags} aria-label="Tecnologías">
                    {e.stack.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
          <p className={styles.education}>
            Formación: {perfil.formacion}.
          </p>
        </section>

        <section id="codigo" className={styles.section} aria-labelledby="codigo-h">
          <h2 id="codigo-h" className={styles.h2}>Código abierto</h2>
          <p className={styles.sectionLede}>
            Proyectos personales cuyo código puedes revisar en GitHub.
          </p>
          <ul className={styles.repos}>
            {repos.map((r) => (
              <li key={r.nombre} className={styles.repo}>
                <h3 className={styles.h3}>{r.nombre}</h3>
                <p className={styles.prose}>{r.descripcion}</p>
                <ul className={styles.tags} aria-label="Tecnologías">
                  {r.stack.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <p className={styles.links}>
                  {r.enlaces.map((l) => (
                    <a key={l.url} href={l.url} target="_blank" rel="noreferrer">
                      {l.texto}
                    </a>
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section id="contacto" className={`${styles.section} ${styles.contact}`} aria-labelledby="contacto-h">
          <h2 id="contacto-h" className={styles.h2}>Contacto</h2>
          <p className={styles.sectionLede}>
            ¿Tienes un proyecto o una vacante? Escríbeme y te respondo.
          </p>
          <a className={styles.email} href={`mailto:${perfil.email}`}>
            {perfil.email}
          </a>
          <ul className={styles.social}>
            <li><a href={perfil.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a href={perfil.github} target="_blank" rel="noreferrer">GitHub</a></li>
          </ul>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>Hecho por {perfil.nombre} con Next.js.</p>
      </footer>
    </>
  );
}
