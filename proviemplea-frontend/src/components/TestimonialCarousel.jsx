import React, { useState } from 'react';

const testimonios = [
  { id: 1, texto: "Proviemplea nos ayudó a encontrar al desarrollador ideal.", autor: "Empresa Tech" },
  { id: 2, texto: "El modelo de búsqueda inversa ahorra semanas de reclutamiento.", autor: "Startup Innova" }
];

const TestimonialCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => setCurrentIndex((prev) => (prev === testimonios.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrentIndex((prev) => (prev === 0 ? testimonios.length - 1 : prev - 1));

  return (
    <section 
      aria-roledescription="carousel" 
      aria-label="Testimonios de empresas"
      className="relative w-full max-w-3xl mx-auto overflow-hidden bg-gray-50 p-8 rounded-lg shadow"
    >
      <div className="flex items-center justify-between">
        <button 
          onClick={prevSlide} 
          aria-label="Testimonio anterior"
          className="p-3 hover:bg-blue-200 bg-blue-100 text-blue-800 rounded-full focus:ring-2 focus:ring-blue-600 transition-colors"
        >
          &#8592;
        </button>
        
        <div aria-live="polite" className="text-center px-8">
          <p className="text-lg italic text-gray-700">"{testimonios[currentIndex].texto}"</p>
          <p className="mt-4 font-bold text-blue-900">- {testimonios[currentIndex].autor}</p>
        </div>

        <button 
          onClick={nextSlide} 
          aria-label="Siguiente testimonio"
          className="p-3 hover:bg-blue-200 bg-blue-100 text-blue-800 rounded-full focus:ring-2 focus:ring-blue-600 transition-colors"
        >
          &#8594;
        </button>
      </div>
    </section>
  );
};

export default TestimonialCarousel;