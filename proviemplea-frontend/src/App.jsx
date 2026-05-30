import React, { useState, useEffect } from 'react';
import TalentCard from './components/TalentCard';
import TestimonialCarousel from './components/TestimonialCarousel';
import ContactForm from './components/ContactForm';

function App() {
  const [talentos, setTalentos] = useState([]);
  const [servicioSeleccionado, setServicioSeleccionado] = useState('');

  // Consumimos el endpoint simulado al cargar la página
  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const response = await fetch('/db.json');
        const data = await response.json();
        setTalentos(data.talentos);
      } catch (error) {
        console.error("Error al cargar los talentos:", error);
      }
    };
    cargarDatos();
  }, []);

  const handleContactar = (profesion) => {
    setServicioSeleccionado(profesion);
    document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <header className="bg-blue-900 text-white p-4 shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Proviemplea</h1>
          <nav>
            <ul className="flex gap-6 font-medium">
              <li><a href="#talentos" className="hover:text-blue-300 transition-colors">Talentos</a></li>
              <li><a href="#testimonios" className="hover:text-blue-300 transition-colors">Testimonios</a></li>
              <li><a href="#contacto" className="hover:text-blue-300 transition-colors">Contacto</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto py-12 px-4 space-y-24">
        
        <section id="talentos" className="scroll-mt-24">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-gray-900">Búsqueda Inversa de Talento</h2>
            <p className="mt-4 text-gray-600">Encuentra a los mejores profesionales de Providencia de forma transparente.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {talentos.map(talento => (
              <TalentCard 
                key={talento.id} 
                talento={talento} 
                onContactar={handleContactar} 
              />
            ))}
          </div>
        </section>

        <section id="testimonios" className="scroll-mt-24 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-gray-900">Casos de Éxito</h2>
            <p className="mt-4 text-gray-600">Empresas que ya confían en nuestro talento local.</p>
          </div>
          <TestimonialCarousel />
        </section>

        <section id="contacto" className="scroll-mt-24 pb-12">
          <ContactForm selectedService={servicioSeleccionado} />
        </section>

      </main>

      <footer className="bg-gray-900 text-gray-300 text-center p-6 mt-12">
        <p>&copy; 2026 Municipalidad de Providencia - Departamento de Empleo.</p>
        <p className="text-sm mt-2">Plataforma de intermediación laboral inclusiva.</p>
      </footer>
    </div>
  );
}

export default App;