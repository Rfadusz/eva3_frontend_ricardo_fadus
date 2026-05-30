# 📋 Minuta de Sesión de Retrospectiva del Equipo de Desarrollo

**Líder de la sesión:** Ricky / Fadu
**Fecha:** 29 de Mayo de 2026
**Objetivo:** Establecer liderazgo en la mejora continua e identificar áreas de optimización en el uso del framework React y Tailwind CSS.

## 1. Identificación de Áreas de Mejora
Durante este ciclo de desarrollo, observamos que pasar información desde los componentes hijos (las tarjetas de talento) hacia el componente hermano (el formulario de contacto) requirió elevar el estado hasta `App.jsx`. Aunque funcional, en futuras iteraciones esto podría generar "prop drilling" si la plataforma escala.

## 2. Resolución de Problemas Complejos
Durante la implementación del carrusel, enfrentamos desafíos con el desbordamiento de elementos en pantallas móviles muy pequeñas. Logramos mitigar este obstáculo anticipándonos al comportamiento del DOM mediante clases utilitarias de Tailwind (`overflow-hidden`, `max-w-3xl`) y estructurando un contenedor semántico interactivo que cumple con todos los lectores de pantalla (A11y).

## 3. Plan de Acción Estratégico (Próxima Iteración)
- **Innovación en el Estado:** Refactorizar la aplicación implementando Context API para gestionar el estado global del "Talento Seleccionado", limpiando las props de los componentes.
- **Seguridad Evolutiva:** Reemplazar la simulación de protección anti-bots del formulario por una integración completa de Google reCAPTCHA v3, garantizando que el Departamento de Empleo reciba solicitudes verificadas de empresas reales.
- **Mejora Continua:** Agendar sesiones de "Pair Programming" para fortalecer el dominio del equipo en pruebas unitarias de componentes frontend.