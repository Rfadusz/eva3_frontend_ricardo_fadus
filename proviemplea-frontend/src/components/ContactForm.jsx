import React, { useState, useEffect } from 'react';

const ContactForm = ({ selectedService }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    servicio: '',
    mensaje: ''
  });
  const [isBot, setIsBot] = useState(true);

  useEffect(() => {
    if (selectedService) {
      setFormData(prev => ({ ...prev, servicio: selectedService }));
    }
  }, [selectedService]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nombre || !formData.email) {
      alert("Por favor complete los campos obligatorios.");
      return;
    }
    if (isBot) {
      alert("Error de seguridad: Verificación anti-robots fallida. Por favor, marque la casilla.");
      return;
    }
    console.log("Datos enviados de forma segura al backend:", formData);
    alert("Solicitud enviada con éxito a Proviemplea.");
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow-lg border border-gray-100">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">Contacto Comercial</h2>
      
      <div className="mb-4">
        <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-1">Empresa / Nombre *</label>
        <input type="text" id="nombre" name="nombre" value={formData.nombre} onChange={handleChange} required className="block w-full rounded-md shadow-sm p-3 border border-gray-300 focus:ring-blue-500 focus:border-blue-500 outline-none" />
      </div>

      <div className="mb-4">
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Correo Electrónico *</label>
        <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="block w-full rounded-md shadow-sm p-3 border border-gray-300 focus:ring-blue-500 focus:border-blue-500 outline-none" />
      </div>

      <div className="mb-4">
        <label htmlFor="servicio" className="block text-sm font-medium text-gray-700 mb-1">Perfil de Interés</label>
        <input type="text" id="servicio" name="servicio" value={formData.servicio} readOnly className="block w-full bg-gray-100 border-gray-300 rounded-md shadow-sm p-3 border cursor-not-allowed outline-none text-gray-500" placeholder="Seleccione un talento arriba..." />
      </div>

      <div className="mb-6 flex items-center bg-gray-50 p-3 rounded border border-gray-200">
        <input type="checkbox" id="recaptcha" onChange={(e) => setIsBot(!e.target.checked)} className="h-5 w-5 text-blue-600 border-gray-300 rounded cursor-pointer" />
        <label htmlFor="recaptcha" className="ml-3 block text-sm text-gray-900 font-medium cursor-pointer">No soy un robot (Simulación de reCAPTCHA)</label>
      </div>

      <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:ring-4 focus:ring-green-500 focus:ring-opacity-50 transition-all shadow-md">
        Enviar Solicitud Segura
      </button>
    </form>
  );
};

export default ContactForm;