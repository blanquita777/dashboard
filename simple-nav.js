// =============================================================================
// NAVEGACIÓN SIMPLE PARA EL DASHBOARD
// =============================================================================

console.log('Cargando navegación simple...');

// Función simple de navegación
function navigateToSection(sectionId) {
    console.log('Navegando a sección:', sectionId);
    
    // Ocultar todas las secciones
    const sections = document.querySelectorAll('.content-section');
    console.log('Secciones encontradas:', sections.length);
    
    sections.forEach(section => {
        section.classList.remove('active');
        console.log('Ocultando sección:', section.id);
    });
    
    // Mostrar sección objetivo
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        console.log('Mostrando sección:', sectionId);
        
        // Actualizar navegación activa
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        
        const activeNavLink = document.querySelector(`[data-section="${sectionId}"]`);
        if (activeNavLink && activeNavLink.classList.contains('nav-link')) {
            activeNavLink.classList.add('active');
            console.log('Navegación activa actualizada');
        }
        
        return true;
    } else {
        console.error('Sección no encontrada:', sectionId);
        return false;
    }
}

// Función para cargar curso
function loadCourse(courseId) {
    console.log('Cargando curso:', courseId);
    if (courseId === 'estadistica-computacional') {
        navigateToSection('course-content');
        // Cargar el primer tema por defecto
        setTimeout(() => {
            if (typeof topics !== 'undefined' && Object.keys(topics).length > 0) {
                const firstTopic = Object.keys(topics)[0];
                console.log('Cargando primer tema por defecto:', firstTopic);
                loadTopicContent(firstTopic);
            }
        }, 100);
    }
}

// Función para cargar tema
function loadTopicContent(topicId) {
    console.log('Cargando tema:', topicId);
    
    // Verificar que topics esté disponible
    if (typeof topics === 'undefined') {
        console.error('Variable topics no está definida');
        return;
    }
    
    // Obtener el contenido del tema desde topics.js
    if (topics[topicId]) {
        const topic = topics[topicId];
        console.log('Tema encontrado:', topic.title);
        
        // Buscar el área de contenido
        const contentArea = document.querySelector('.topic-content');
        if (contentArea) {
            console.log('Área de contenido encontrada, cargando tema...');
            
            // Construir el HTML del tema
            let html = `
                <div class="topic-header">
                    <h2><i class="${topic.icon}"></i> ${topic.title}</h2>
                    <p class="topic-description">${topic.description}</p>
                </div>
                <div class="topic-sections">
            `;
            
            // Agregar cada sección del tema
            Object.values(topic.content).forEach(section => {
                html += `
                    <div class="topic-section">
                        <h3>${section.title}</h3>
                        <div class="section-content">
                            ${section.content}
                        </div>
                    </div>
                `;
            });
            
            html += '</div>';
            
            // Insertar el contenido
            contentArea.innerHTML = html;
            console.log('Contenido del tema cargado exitosamente');
            
            // Actualizar navegación activa
            document.querySelectorAll('.topic-link').forEach(link => {
                link.classList.remove('active');
            });
            const activeLink = document.querySelector(`[data-topic="${topicId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
            
        } else {
            console.error('Área de contenido no encontrada');
        }
    } else {
        console.error('Tema no encontrado:', topicId);
        console.log('Temas disponibles:', Object.keys(topics));
    }
}

// Funciones para PDFs
function viewPDF(pdfPath) {
    console.log('Abriendo PDF:', pdfPath);
    // Crear modal para mostrar PDF
    const modal = document.createElement('div');
    modal.id = 'pdf-modal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Visualizador de PDF</h3>
                <button onclick="closePDFModal()" class="close-btn">&times;</button>
            </div>
            <div class="modal-body">
                <iframe src="${pdfPath}" width="100%" height="600px"></iframe>
            </div>
            <div class="modal-footer">
                <button onclick="downloadPDF('${pdfPath}')" class="btn btn-primary">
                    <i class="fas fa-download"></i> Descargar PDF
                </button>
                <button onclick="closePDFModal()" class="btn btn-secondary">Cerrar</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    modal.style.display = 'block';
}

function downloadPDF(pdfPath) {
    console.log('Descargando PDF:', pdfPath);
    const link = document.createElement('a');
    link.href = pdfPath;
    link.download = pdfPath.split('/').pop();
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function closePDFModal() {
    const modal = document.getElementById('pdf-modal');
    if (modal) {
        modal.remove();
    }
}

function viewCode(codePath) {
    console.log('Abriendo código:', codePath);
    // Crear modal para mostrar código
    const modal = document.createElement('div');
    modal.id = 'code-modal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Visualizador de Código</h3>
                <button onclick="closeCodeModal()" class="close-btn">&times;</button>
            </div>
            <div class="modal-body">
                <pre><code id="code-content">Cargando código...</code></pre>
            </div>
            <div class="modal-footer">
                <button onclick="closeCodeModal()" class="btn btn-secondary">Cerrar</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    modal.style.display = 'block';
    
    // Cargar el código
    fetch(codePath)
        .then(response => response.text())
        .then(code => {
            document.getElementById('code-content').textContent = code;
        })
        .catch(error => {
            document.getElementById('code-content').textContent = 'Error al cargar el código: ' + error.message;
        });
}

function closeCodeModal() {
    const modal = document.getElementById('code-modal');
    if (modal) {
        modal.remove();
    }
}

// Hacer funciones globales
window.navigateToSection = navigateToSection;
window.loadCourse = loadCourse;
window.loadTopicContent = loadTopicContent;
window.viewPDF = viewPDF;
window.downloadPDF = downloadPDF;
window.viewCode = viewCode;
window.closePDFModal = closePDFModal;
window.closeCodeModal = closeCodeModal;

// Event listeners simples
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM cargado, configurando navegación...');
    
    // Verificar que las secciones existan
    const sections = document.querySelectorAll('.content-section');
    console.log('Secciones disponibles:', Array.from(sections).map(s => s.id));
    
    // Verificar que topics esté disponible
    if (typeof topics !== 'undefined') {
        console.log('Variable topics disponible:', Object.keys(topics));
    } else {
        console.error('Variable topics no está disponible');
    }
    
    // Configurar event listeners para enlaces de navegación
    document.querySelectorAll('[data-section]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            console.log('Click en enlace de navegación:', sectionId);
            navigateToSection(sectionId);
        });
    });
    
    // Configurar event listeners para enlaces de temas
    document.querySelectorAll('[data-topic]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const topicId = this.getAttribute('data-topic');
            console.log('Click en enlace de tema:', topicId);
            loadTopicContent(topicId);
        });
    });
    
    console.log('Navegación configurada correctamente');
});

console.log('Navegación simple cargada');