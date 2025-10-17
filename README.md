# 📊 Dashboard de Estadística Computacional

Un dashboard interactivo y profesional que consolida el aprendizaje de algoritmos de simulación mediante implementación, visualización y análisis de los métodos estudiados durante la unidad de Estadística Computacional.

## 🎯 Características Principales

### ✨ Interfaz Profesional
- **Diseño moderno y responsivo** con navegación intuitiva
- **Portafolio personal** integrado con presentación profesional
- **Navegación tipo cursos** organizada por temas de estudio
- **Visualizaciones interactivas** en tiempo real

### 📚 Contenido Educativo Completo
- **7 temas organizados** como notebook de curso
- **Contexto teórico** detallado para cada algoritmo
- **Ejercicios ejecutables** con explicaciones paso a paso
- **Código documentado** y comentado
- **Recursos PDF** integrados para visualización y descarga

### 🔬 Algoritmos Implementados

#### 1. **Generadores de Números Aleatorios**
- **Linear Congruential Generator (LCG)**
- **Generador de números cuánticos**
- Comparación estadística entre generadores

#### 2. **Transformaciones de Distribución**
- **Transformación Box-Muller** para distribución normal
- **Método de Transformación Inversa** para distribución exponencial
- Visualización de distribuciones teóricas vs observadas

#### 3. **Pruebas de Bondad de Ajuste**
- **Prueba Chi-Cuadrado** para uniformidad
- **Prueba de Huecos (Gap Test)** para independencia
- Análisis estadístico con p-valores

#### 4. **Métodos Monte Carlo**
- **Estimación de π** mediante muestreo aleatorio
- **Integración Monte Carlo** para funciones complejas
- Análisis de convergencia y error

#### 5. **Teoría de Colas**
- **Simulación M/M/1** con comparación teórica
- Análisis de métricas del sistema
- Visualización de evolución temporal

#### 6. **Simulación con ProModel**
- **Modelo de sistema bancario** simplificado
- Conceptos de simulación de eventos discretos
- Análisis de rendimiento del sistema

## 🛠️ Tecnologías Utilizadas

### Frontend
- **HTML5** - Estructura semántica
- **CSS3** - Diseño moderno con variables CSS y Grid/Flexbox
- **JavaScript ES6+** - Lógica de aplicación y algoritmos
- **Chart.js** - Visualizaciones interactivas
- **Math.js** - Cálculos matemáticos avanzados
- **PDF.js** - Visualización de documentos PDF

### Características Técnicas
- **Arquitectura modular** con separación de responsabilidades
- **Responsive design** para todos los dispositivos
- **Navegación SPA** sin recarga de página
- **Manejo de estado** para datos y visualizaciones
- **Validación de entradas** y manejo de errores

## 📁 Estructura del Proyecto

```
Dashboard/
├── index.html              # Página principal
├── styles.css              # Estilos profesionales
├── app.js                  # Lógica principal de la aplicación
├── algorithms.js           # Implementación de algoritmos
├── topics.js              # Contenido educativo de temas
├── README.md              # Documentación del proyecto
└── temas/                 # Recursos educativos
    ├── Introduccion.pdf
    ├── (OK) Simulación-ProModel.pdf
    ├── entropy-21-00960.pdf
    ├── investigacic3b3n-de-operaciones-9na-edicic3b3n-hamdy-a-taha-fl.pdf
    ├── Quantum Random.pdf
    ├── Trabajo de unidad I.pdf
    └── prueba de huecos-boxmuller + lcg/
        └── generador_normal_gui.py
```

## 🚀 Instalación y Uso

### Requisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Servidor web local (opcional, para desarrollo)

### Instalación
1. **Clonar o descargar** el proyecto
2. **Abrir `index.html`** en un navegador web
3. **O usar un servidor local** para mejor rendimiento:
   ```bash
   # Con Python
   python -m http.server 8000
   
   # Con Node.js
   npx serve .
   
   # Con PHP
   php -S localhost:8000
   ```

### Navegación
1. **Inicio** - Presentación del dashboard y estadísticas
2. **Cursos** - Acceso al curso de Estadística Computacional
3. **Portafolio** - Información personal y proyectos
4. **Contacto** - Información de contacto

## 📖 Guía de Uso

### Explorando los Temas
1. **Navegar a Cursos** desde el menú principal
2. **Seleccionar "Estadística Computacional"**
3. **Explorar los 7 temas** en el sidebar izquierdo
4. **Cada tema incluye:**
   - Contexto y objetivos
   - Fundamentos teóricos
   - Ejercicios prácticos
   - Recursos adicionales

### Ejecutando Ejercicios
1. **Leer el contexto** del ejercicio
2. **Configurar parámetros** en los controles
3. **Ejecutar** el algoritmo
4. **Analizar resultados** y visualizaciones
5. **Revisar código** y explicaciones

### Visualizando PDFs
1. **Hacer clic en "Ver PDF"** en cualquier recurso
2. **Navegar páginas** con los controles
3. **Descargar** si es necesario
4. **Cerrar** el visor cuando termine

## 🎓 Objetivos Educativos

### Competencias Desarrolladas
- **Comprensión teórica** de algoritmos de simulación
- **Implementación práctica** de métodos estadísticos
- **Análisis crítico** de resultados
- **Visualización de datos** y patrones
- **Documentación técnica** de algoritmos

### Criterios de Evaluación
- ✅ **Implementación funcional** de todos los algoritmos
- ✅ **Claridad en presentación** de entradas/salidas
- ✅ **Organización y estética** del dashboard
- ✅ **Explicación del funcionamiento** de cada componente
- ✅ **Casos de prueba** con datos sintéticos
- ✅ **Documentación completa** y clara

## 🔧 Personalización

### Modificar Algoritmos
Los algoritmos están implementados en `algorithms.js` y pueden ser extendidos o modificados fácilmente.

### Agregar Nuevos Temas
1. **Editar `topics.js`** para agregar contenido
2. **Implementar algoritmos** en `algorithms.js`
3. **Actualizar navegación** en `index.html`
4. **Agregar estilos** si es necesario

### Personalizar Estilos
El archivo `styles.css` utiliza variables CSS para fácil personalización de colores, espaciado y tipografía.

## 📊 Casos de Prueba

### Datos Sintéticos Incluidos
- **Generadores LCG** con diferentes parámetros
- **Distribuciones normales** con Box-Muller
- **Pruebas estadísticas** con muestras controladas
- **Simulaciones Monte Carlo** con diferentes tamaños de muestra
- **Sistemas de colas** con variados parámetros

### Validación de Resultados
- **Comparación con valores teóricos** conocidos
- **Análisis de convergencia** en métodos Monte Carlo
- **Pruebas de bondad de ajuste** para validar distribuciones
- **Métricas de rendimiento** en simulaciones

## 🌟 Características Destacadas

### Interactividad
- **Controles dinámicos** para ajustar parámetros
- **Visualizaciones en tiempo real** con Chart.js
- **Navegación fluida** sin recarga de página
- **Feedback inmediato** en ejercicios

### Profesionalismo
- **Diseño moderno** con gradientes y sombras
- **Tipografía clara** y jerarquía visual
- **Iconografía consistente** con Font Awesome
- **Responsive design** para todos los dispositivos

### Educativo
- **Explicaciones detalladas** de cada concepto
- **Código comentado** y documentado
- **Ejemplos prácticos** con datos reales
- **Recursos adicionales** integrados

## 📈 Métricas del Proyecto

- **7 temas** de estadística computacional
- **15+ algoritmos** implementados
- **100% interactivo** con visualizaciones
- **Responsive** para todos los dispositivos
- **Modular** y fácilmente extensible

## 🤝 Contribuciones

Este proyecto está diseñado como un trabajo individual de curso, pero las mejoras y extensiones son bienvenidas:

1. **Fork** del proyecto
2. **Crear rama** para nueva funcionalidad
3. **Implementar** mejoras
4. **Documentar** cambios
5. **Enviar pull request**

## 📄 Licencia

Este proyecto es parte de un trabajo académico de Estadística Computacional. Todos los derechos reservados.

## 👨‍💻 Autor

**Estudiante de Estadística Computacional**
- Especialización en algoritmos de simulación
- Desarrollo de herramientas educativas interactivas
- Enfoque en visualización de datos y análisis estadístico

---

*Dashboard desarrollado como parte del curso de Estadística Computacional - 2024*
