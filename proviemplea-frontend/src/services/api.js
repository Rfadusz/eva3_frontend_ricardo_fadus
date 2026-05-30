/**
 * SERVICIO DE CONSUMO DE ENDPOINTS
 * Nivel Sobresaliente: Explicación de partes fundamentales.
 * * @param {string} endpoint - Dirección URL relativa de la API.
 * @param {string} method - Método HTTP (GET, POST, PUT, DELETE).
 * @param {object} body - Parámetros y cuerpo de la solicitud.
 */
export const fetchProviempleaData = async (endpoint, method = 'GET', body = null) => {
  // 1. Dirección URL base del servidor (ej. JSON Server o API local)
  const baseUrl = 'http://localhost:5173'; 
  
  // 2. Headers: Metadatos de la petición. Indicamos que recibimos JSON.
  // 3. Seguridad: Aquí incluiríamos un token de autorización en un entorno real.
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer simulación-token-seguro-123'
  };

  const config = {
    method,
    headers,
  };

  if (body && method !== 'GET') {
    config.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(`${baseUrl}/${endpoint}`, config);
    if (!response.ok) throw new Error('Error en la respuesta del servidor');
    
    // 4. Respuestas: Parseamos la respuesta a JSON
    return await response.json();
  } catch (error) {
    console.error('Error consumiendo el endpoint:', error);
    return null;
  }
};