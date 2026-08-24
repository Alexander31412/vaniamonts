import React, { useState } from "react";
import { createRoot } from "react-dom/client";

import {
  ArrowRight,
  CheckCircle2,
  Instagram,
  MessageCircle,
  Facebook,
  Video,
  BookOpen,
  UserRound,
  Clock,
  Menu,
  X,
} from "lucide-react";

import "./styles.css";

// =====================================================
// DATOS DE CONTACTO
// =====================================================

const WHATSAPP = "+529614550970";

const INSTAGRAM = "https://www.instagram.com/vanimonts/";

const FACEBOOK = "https://www.facebook.com/vanimonts.ar?locale=es_LA";

// =====================================================
// CURSOS
// =====================================================

const courses = [
  {
    icon: BookOpen,
    title: "Inglés básico",
    text: "Ideal para comenzar desde cero y desarrollar las bases del idioma.",
  },
  {
    icon: MessageCircle,
    title: "Inglés conversacional",
    text: "Mejora tu fluidez y confianza para comunicarte en situaciones reales.",
  },
  {
    icon: Video,
    title: "Inglés intermedio",
    text: "Refuerza tu vocabulario, gramática y comprensión del idioma.",
  },
];

// =====================================================
// BENEFICIOS
// =====================================================

const benefits = [
  "Clases 100% en línea",
  "Atención personalizada",
  "Material de apoyo",
  "Horarios flexibles",
  "Clases para diferentes niveles",
  "Acompañamiento durante tu aprendizaje",
];

// =====================================================
// WHATSAPP
// =====================================================

function whatsappMessage(course = "") {
  const message = course
    ? `Hola, me interesa recibir información sobre el curso de ${course}.`
    : "Hola, me gustaría recibir información sobre los cursos de inglés.";

  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

// =====================================================
// APP
// =====================================================

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <header className="navbar">

        <a
          href="#inicio"
          className="brand"
          onClick={closeMenu}
        >
          <img
            src="/logo.png"
            alt="English with Teacher"
          />

          <span>
            <strong>English with Teacher</strong>
            <small>CURSOS DE INGLÉS</small>
          </span>
        </a>


        {/* BOTÓN MENÚ CELULAR */}

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
        >
          {menuOpen ? (
            <X size={27} />
          ) : (
            <Menu size={27} />
          )}
        </button>


        {/* MENÚ */}

        <nav className={menuOpen ? "nav-open" : ""}>

          <a href="#inicio" onClick={closeMenu}>
            Inicio
          </a>

          <a href="#cursos" onClick={closeMenu}>
            Cursos
          </a>

          <a href="#profesora" onClick={closeMenu}>
            Sobre mí
          </a>

          <a href="#contacto" onClick={closeMenu}>
            Contacto
          </a>

        </nav>


        {/* WHATSAPP DESKTOP */}

        <a
          className="btn btn-primary btn-small nav-whatsapp"
          href={whatsappMessage()}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={17} />
          WhatsApp
        </a>

      </header>


      <main>

        {/* =====================================================
            HERO
        ===================================================== */}

        <section className="hero" id="inicio">

          <div className="hero-copy">

            <span className="eyebrow">
              APRENDE INGLÉS EN LÍNEA
            </span>

            <h1>
              Aprende inglés y
              <em> comunícate</em>
              con confianza.
            </h1>

            <p>
              Clases de inglés en línea diseñadas para ayudarte
              a mejorar tus habilidades de manera práctica,
              dinámica y personalizada.
            </p>

            <div className="hero-buttons">

              <a
                className="btn btn-primary"
                href="#cursos"
              >
                Conoce los cursos
                <ArrowRight size={18} />
              </a>

              <a
                className="btn btn-outline"
                href={whatsappMessage()}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} />
                Hablar por WhatsApp
              </a>

            </div>


            <div className="hero-note">

              <CheckCircle2 size={18} />

              <span>
                Clases completamente en línea
              </span>

            </div>

          </div>


          {/* IMAGEN PROFESORA */}

          <div className="hero-image">

            <div className="hero-image-decoration"></div>

            <img
              src="/profesora.jpeg"
              alt="Profesora de inglés"
            />

            <div className="floating-card">

              <Video size={20} />

              <div>
                <strong>Clases en línea</strong>
                <span>Desde cualquier lugar</span>
              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            CURSOS
        ===================================================== */}

        <section
          className="section courses"
          id="cursos"
        >

          <div className="courses-image">

            <img
              src="/cursos.png"
              alt="Cursos de inglés"
            />

          </div>


          <div className="section-heading">

            <span className="eyebrow">
              APRENDE A TU RITMO
            </span>

            <h2>
              Cursos de inglés
            </h2>

            <p>
              Encuentra una opción adecuada para tu nivel
              y objetivos.
            </p>

          </div>


          <div className="course-grid">

            {courses.map(
              ({ icon: Icon, title, text }) => (

                <article
                  className="course-card"
                  key={title}
                >

                  <div className="course-icon">
                    <Icon size={25} />
                  </div>

                  <h3>
                    {title}
                  </h3>

                  <p>
                    {text}
                  </p>

                  <a
                    href={whatsappMessage(title)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Solicitar información
                    <ArrowRight size={16} />
                  </a>

                </article>

              )
            )}

          </div>

        </section>


        {/* =====================================================
            SOBRE LA PROFESORA
        ===================================================== */}

        <section
          className="section about"
          id="profesora"
        >

          <div className="about-image">

            <img
              src="/profesora.jpeg"
              alt="Profesora de inglés"
            />

          </div>


          <div className="about-copy">

            <span className="eyebrow">
              CONÓCEME
            </span>

            <h2>
              Aprende inglés con acompañamiento personalizado.
            </h2>

            <p>
              Hola, soy{" "}
              <strong>
                Vania Montserrat Alvarez Rios
              </strong>
              , profesora de inglés.
            </p>

            <p>
              Mi objetivo es ayudarte a desarrollar tus
              habilidades en inglés de una manera práctica,
              clara y adaptada a tus necesidades.
            </p>

            <p>
              Ya sea que quieras comenzar desde cero,
              mejorar tu conversación o reforzar tus
              conocimientos, podemos trabajar juntos.
            </p>

            <a
              className="text-link"
              href={whatsappMessage()}
              target="_blank"
              rel="noreferrer"
            >
              Quiero más información
              <ArrowRight size={17} />
            </a>

          </div>

        </section>


        {/* =====================================================
            BENEFICIOS
        ===================================================== */}

        <section className="section benefits">

          <div className="section-heading centered">

            <span className="eyebrow">
              ¿POR QUÉ APRENDER CONMIGO?
            </span>

            <h2>
              Una experiencia pensada para ti.
            </h2>

          </div>


          <div className="benefit-grid">

            {benefits.map((benefit) => (

              <div
                className="benefit"
                key={benefit}
              >

                <CheckCircle2 size={22} />

                <span>
                  {benefit}
                </span>

              </div>

            ))}

          </div>

        </section>


        {/* =====================================================
            MODALIDAD
        ===================================================== */}

        <section className="section modality">

          <div className="modality-content">

            <span className="eyebrow">
              MODALIDAD
            </span>

            <h2>
              Aprende desde donde estés.
            </h2>

            <p>
              Solo necesitas conexión a internet y ganas
              de aprender. Las clases se realizan
              completamente en línea.
            </p>


            <div className="modality-items">

              <div>

                <Video size={22} />

                <strong>
                  Clases online
                </strong>

                <span>
                  Aprende desde casa
                </span>

              </div>


              <div>

                <Clock size={22} />

                <strong>
                  Horarios flexibles
                </strong>

                <span>
                  Consulta disponibilidad
                </span>

              </div>


              <div>

                <UserRound size={22} />

                <strong>
                  Atención personalizada
                </strong>

                <span>
                  Enfocada en tus objetivos
                </span>

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            CONTACTO
        ===================================================== */}

        <section
          className="contact"
          id="contacto"
        >

          <div className="contact-copy">

            <span className="eyebrow">
              ¿LISTO PARA COMENZAR?
            </span>

            <h2>
              Da el siguiente paso en tu aprendizaje.
            </h2>

            <p>
              Escríbeme para conocer los cursos disponibles,
              horarios y modalidades.
            </p>

          </div>


          <div className="contact-actions">

            <a
              className="btn btn-light"
              href={whatsappMessage()}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} />
              Hablar por WhatsApp
            </a>


            <a
              className="btn btn-outline-light"
              href={FACEBOOK}
              target="_blank"
              rel="noreferrer"
            >
              <Facebook size={18} />
              Visitar Facebook
            </a>


            <a
              className="btn btn-outline-light"
              href={INSTAGRAM}
              target="_blank"
              rel="noreferrer"
            >
              <Instagram size={18} />
              Instagram
            </a>

          </div>

        </section>

      </main>


      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer>

        <div className="footer-brand">

          <a
            className="brand"
            href="#inicio"
          >

            <img
              src="/logo.png"
              alt="English with Teacher"
            />

            <span>

              <strong>
                English with Teacher
              </strong>

              <small>
                CURSOS DE INGLÉS
              </small>

            </span>

          </a>

          <p>
            Cursos de inglés en línea para aprender,
            practicar y comunicarte con confianza.
          </p>

        </div>


        <div className="footer-links">

          <strong>
            Enlaces
          </strong>

          <a href="#inicio">
            Inicio
          </a>

          <a href="#cursos">
            Cursos
          </a>

          <a href="#profesora">
            Sobre mí
          </a>

          <a href="#contacto">
            Contacto
          </a>

        </div>


        <div className="footer-social">

          <strong>
            Redes sociales
          </strong>

          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noreferrer"
          >
            <Instagram size={18} />
            Instagram
          </a>

          <a
            href={FACEBOOK}
            target="_blank"
            rel="noreferrer"
          >
            <Facebook size={18} />
            Facebook
          </a>

          <a
            href={whatsappMessage()}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} />
            WhatsApp
          </a>

        </div>

      </footer>


      <div className="copyright">

        © 2026 English with Teacher.
        Todos los derechos reservados.

      </div>

    </>
  );
}


// =====================================================
// RENDER
// =====================================================

createRoot(
  document.getElementById("root")
).render(
  <App />
);