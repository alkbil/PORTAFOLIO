import Image from "next/image";
import { FaPython, FaJava, FaJsSquare, FaReact, FaHtml5, FaGitAlt, FaDatabase } from "react-icons/fa";
import { SiMysql, SiPostgresql, SiMongodb, SiStreamlit, SiOpenai } from "react-icons/si";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black">
      {/* Header/Navigation */}
      <header className="fixed top-0 w-full bg-white border-b border-black z-50">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">CRISTÓBAL ALCAVIL</h1>
            <ul className="flex gap-8 text-sm uppercase tracking-wider">
              <li><a href="#about" className="hover:opacity-50 transition-opacity">Sobre mí</a></li>
              <li><a href="#projects" className="hover:opacity-50 transition-opacity">Proyectos</a></li>
              <li><a href="#contact" className="hover:opacity-50 transition-opacity">Contacto</a></li>
            </ul>
          </div>
        </nav>
      </header>

      {/* About Section */}
      <section id="about" className="container mx-auto px-6 pt-24 pb-20 border-t border-black">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-4xl font-bold mb-6">Sobre mí</h3>
            <p className="text-lg leading-relaxed mb-4">
              Estudiante de Ingeniería en Informática en Duoc UC (4° semestre), 
              especializado en desarrollo full-stack e inteligencia artificial.
            </p>
            <p className="text-lg leading-relaxed mb-4">
              Experiencia en proyectos de e-commerce y sistemas inteligentes conversacionales 
              con arquitectura ReAct y modelos de lenguaje.
            </p>
            <p className="text-lg leading-relaxed">
              Ubicado en Santiago, Chile. Enfocado en desarrollo de software, IA y automatización.
            </p>
          </div>
          <div>
            <h4 className="text-2xl font-bold mb-4">Tecnologías</h4>
            <div className="grid grid-cols-2 gap-4">
              {[
                { name: "Python", icon: <FaPython className="text-2xl" style={{color: '#3776AB'}} /> },
                { name: "Java", icon: <FaJava className="text-2xl" style={{color: '#007396'}} /> },
                { name: "JavaScript", icon: <FaJsSquare className="text-2xl" style={{color: '#F7DF1E'}} /> },
                { name: "React", icon: <FaReact className="text-2xl" style={{color: '#61DAFB'}} /> },
                { name: "HTML/CSS", icon: <FaHtml5 className="text-2xl" style={{color: '#E34F26'}} /> },
                { name: "MySQL", icon: <SiMysql className="text-2xl" style={{color: '#4479A1'}} /> },
                { name: "PostgreSQL", icon: <SiPostgresql className="text-2xl" style={{color: '#4169E1'}} /> },
                { name: "MongoDB", icon: <SiMongodb className="text-2xl" style={{color: '#47A248'}} /> },
                { name: "Git", icon: <FaGitAlt className="text-2xl" style={{color: '#F05032'}} /> },
                { name: "LangChain", icon: <FaDatabase className="text-2xl" style={{color: '#000000'}} /> },
                { name: "OpenAI", icon: <SiOpenai className="text-2xl" style={{color: '#412991'}} /> },
                { name: "Streamlit", icon: <SiStreamlit className="text-2xl" style={{color: '#FF4B4B'}} /> },
              ].map((tech) => (
                <div key={tech.name} className="border border-black p-4 flex items-center justify-center gap-3 hover:bg-black transition-colors group">
                  {tech.icon}
                  <span className="group-hover:text-white">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="container mx-auto px-6 py-20 border-t border-black">
        <h3 className="text-4xl font-bold mb-12">Proyectos Destacados</h3>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Proyecto 1 */}
          <div className="border border-black group hover:bg-black hover:text-white transition-colors">
            <div className="aspect-video bg-gray-100 group-hover:bg-gray-800 transition-colors relative overflow-hidden">
              <Image 
                src="/projects/WEB_1000SABORES.png" 
                alt="E-commerce 1000 Sabores"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <h4 className="text-2xl font-bold mb-2">E-commerce 1000 Sabores</h4>
              <p className="mb-4">
                Sistema full-stack de ventas online para pastelería con autenticación, 
                catálogo de productos, carrito de compras y gestión completa de pedidos.
              </p>
              <p className="text-sm mb-4 opacity-80">
                Git/GitHub, VS Code, IntelliJ IDEA, Postman, MySQL, Maven
              </p>
              <div className="flex gap-4 text-sm">
                <a href="https://github.com/alkbil/1000SABORES" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-50">Ver Código</a>
              </div>
            </div>
          </div>

          {/* Proyecto 2 */}
          <div className="border border-black group hover:bg-black hover:text-white transition-colors">
            <div className="aspect-video bg-gray-100 group-hover:bg-gray-800 transition-colors relative overflow-hidden">
              <Image 
                src="/projects/CHATBOT_1000SABORES.png" 
                alt="Agente Inteligente Conversacional"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <h4 className="text-2xl font-bold mb-2">Agente Inteligente Conversacional</h4>
              <p className="mb-4">
                Sistema de agente conversacional basado en arquitectura ReAct con memoria dual 
                para automatizar la atención al cliente en tiempo real.
              </p>
              <p className="text-sm mb-4 opacity-80">
                LangChain, OpenAI GPT-4, Python, Streamlit, Pandas
              </p>
              <div className="flex gap-4 text-sm">
                <a href="https://github.com/alkbil/CHATBOT100SABORES" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-50">Ver Código</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto px-6 py-20 border-t border-black">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-4xl font-bold mb-6">Contacto</h3>
          <p className="text-xl mb-8">
            ¿Interesado en trabajar juntos? Envíame un mensaje.
          </p>
          <div className="flex flex-col gap-4 items-center">
            <a href="mailto:cristobalrenato.2005@gmail.com" className="text-xl underline hover:opacity-50">
              cristobalrenato.2005@gmail.com
            </a>
            <a href="tel:+56920331153" className="text-lg hover:opacity-50">
              +56 9 2033 1153
            </a>
            <div className="flex gap-6 mt-4">
              <a href="https://github.com/alkbil" target="_blank" rel="noopener noreferrer" className="hover:opacity-50 transition-opacity">GitHub</a>
              <a href="https://www.linkedin.com/in/calcavil2005" target="_blank" rel="noopener noreferrer" className="hover:opacity-50 transition-opacity">LinkedIn</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-black py-8">
        <div className="container mx-auto px-6 text-center text-sm">
          <p>&copy; 2025 Cristóbal Alcavil. Todos los derechos reservados.</p>
        </div>
      </footer>
    </main>
  );
}
