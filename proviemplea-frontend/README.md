# 🚀 Proviemplea - Plataforma de Búsqueda Inversa

Plataforma frontend desarrollada para el Departamento de Empleo de la Municipalidad de Providencia, optimizando la intermediación laboral eliminando sesgos y procesos manuales.

## 🛠 Instrucciones de Instalación

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/Rfadusz/proviemplea-plataforma-laboral.git
   cd proviemplea-plataforma-laboral
2. Instalar dependencias: `npm install`
3. Ejecutar entorno de desarrollo: `npm run dev`
4. Abrir en el navegador local (`http://localhost:5173`)

## 🧩 Guía de Uso de Componentes
- `<TalentCard />`: Renderiza la información de un candidato. Requiere la prop `talento` (objeto con datos) y `onContactar` (función callback para autocompletar el formulario).
- `<TestimonialCarousel />`: Componente accesible por teclado para mostrar casos de éxito. No requiere props externas; maneja su propio estado.
- `<ContactForm />`: Formulario interactivo y seguro. Recibe la prop `selectedService` para vincular al talento de interés.

## 🌿 Gestión de Colaboración (Git Flow y Control de Versiones)
Para mantener un trabajo en equipo sobresaliente, el desarrollo colaborativo se estructuró de la siguiente manera:
1. **Creación de ramas por funcionalidad:** `git checkout -b feature/componente-carrusel`
2. **Documentación en commits:** `git add .` seguido de `git commit -m "feat: Implementa carrusel con accesibilidad WCAG 2.1"`
3. **Despliegue y revisión:** `git push origin feature/componente-carrusel` para gestionar los Pull Requests y unificar el código en la rama `main`.
