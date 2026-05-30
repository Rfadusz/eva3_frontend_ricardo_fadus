import React from 'react';

const TalentCard = ({ talento, onContactar }) => {
  return (
    <article className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
      <img 
        src={talento.imagen} 
        alt={`Fotografía de ${talento.nombre}`} 
        loading="lazy" 
        className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
      />
      <h3 className="text-xl font-bold text-center text-blue-900">{talento.nombre}</h3>
      <p className="text-sm text-center text-gray-500 mb-4 font-semibold">{talento.profesion}</p>
      <p className="text-gray-700 text-sm mb-6 text-center line-clamp-3">{talento.descripcion}</p>
      <button 
        onClick={() => onContactar(talento.profesion)}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-colors"
        aria-label={`Contactar talento para perfil de ${talento.profesion}`}
      >
        Contactar Talento
      </button>
    </article>
  );
};

export default TalentCard;