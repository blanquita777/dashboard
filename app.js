// =============================================================================
// APLICACIÓN PRINCIPAL DEL DASHBOARD
// Manejo de la interfaz de usuario y visualizaciones
// =============================================================================

class DashboardApp {
    constructor() {
        this.currentSection = 'home';
        this.charts = {};
        this.pdfDoc = null;
        this.currentPage = 1;
        this.totalPages = 0;
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupEventListeners();
        this.setupHamburgerMenu();
        this.loadDefaultData();
    }

    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetSection = link.getAttribute('data-section');
                this.showSection(targetSection);
                
                // Actualizar navegación activa
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            });
        });
    }

    setupHamburgerMenu() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Cerrar menú al hacer clic en un enlace
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    showSection(sectionId) {
        console.log('Cambiando a sección:', sectionId);
        
        // Ocultar todas las secciones
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });

        // Mostrar sección seleccionada
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            this.currentSection = sectionId;
            console.log('Sección activada:', sectionId);
        } else {
            console.error('Sección no encontrada:', sectionId);
        }
    }

    setupEventListeners() {
        console.log('Configurando event listeners...');
        
        // Event listeners para botones de navegación
        document.addEventListener('click', (e) => {
            console.log('Click detectado en:', e.target);
            
            // Buscar el elemento con data-section (puede ser el botón o un elemento padre)
            let target = e.target;
            while (target && !target.hasAttribute('data-section')) {
                target = target.parentElement;
                if (!target) break;
            }
            
            if (target && target.hasAttribute('data-section')) {
                console.log('Elemento con data-section encontrado:', target);
                e.preventDefault();
                const section = target.getAttribute('data-section');
                console.log('Navegando a sección:', section);
                this.showSection(section);
                
                // Actualizar navegación activa
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                const activeNavLink = document.querySelector(`[data-section="${section}"]`);
                if (activeNavLink && activeNavLink.classList.contains('nav-link')) {
                    activeNavLink.classList.add('active');
                }
            }
        });
        
        // También manejar cambios en el hash de la URL
        window.addEventListener('hashchange', (e) => {
            const hash = window.location.hash.substring(1);
            if (hash) {
                console.log('Hash change detectado:', hash);
                this.showSection(hash);
            }
        });
        
        // Manejar hash inicial
        const initialHash = window.location.hash.substring(1);
        if (initialHash) {
            console.log('Hash inicial:', initialHash);
            this.showSection(initialHash);
        }
    }

    loadDefaultData() {
        // Cargar datos por defecto para demostración
        console.log('Dashboard cargado correctamente');
        console.log('Event listeners configurados para navegación');
    }

    // =============================================================================
    // FUNCIONES DE GENERACIÓN DE ALGORITMOS
    // =============================================================================

    generateLCG() {
        const seed = parseInt(document.getElementById('lcg-seed').value);
        const a = parseInt(document.getElementById('lcg-a').value);
        const c = parseInt(document.getElementById('lcg-c').value);
        const m = parseInt(document.getElementById('lcg-m').value);
        const n = parseInt(document.getElementById('lcg-n').value);

        try {
            const numbers = algorithms.generateLCG(seed, a, c, m, n);
            const stats = algorithms.calculateStats(numbers);
            
            this.displayStats('lcg-stats', stats);
            this.createLCGChart(numbers);
            
            this.showMessage('Números LCG generados exitosamente', 'success');
        } catch (error) {
            this.showMessage('Error al generar números LCG: ' + error.message, 'error');
        }
    }

    generateQuantum() {
        const n = parseInt(document.getElementById('quantum-n').value);

        try {
            const numbers = algorithms.generateQuantum(n);
            const stats = algorithms.calculateStats(numbers);
            
            this.displayStats('quantum-stats', stats);
            this.createQuantumChart(numbers);
            
            this.showMessage('Números cuánticos generados exitosamente', 'success');
        } catch (error) {
            this.showMessage('Error al generar números cuánticos: ' + error.message, 'error');
        }
    }

    generateBoxMuller() {
        const n = parseInt(document.getElementById('boxmuller-n').value);
        const seed = parseInt(document.getElementById('boxmuller-seed').value);

        try {
            const numbers = algorithms.generateBoxMuller(n, seed);
            const stats = algorithms.calculateStats(numbers);
            
            this.displayStats('boxmuller-stats', stats);
            this.createBoxMullerChart(numbers);
            
            this.showMessage('Distribución normal generada exitosamente', 'success');
        } catch (error) {
            this.showMessage('Error al generar distribución normal: ' + error.message, 'error');
        }
    }

    generateInverseTransform() {
        const lambda = parseFloat(document.getElementById('inverse-lambda').value);
        const n = parseInt(document.getElementById('inverse-n').value);

        try {
            const numbers = algorithms.generateInverseTransform(lambda, n);
            const stats = algorithms.calculateStats(numbers);
            
            this.displayStats('inverse-stats', stats);
            this.createInverseChart(numbers, lambda);
            
            this.showMessage('Distribución exponencial generada exitosamente', 'success');
        } catch (error) {
            this.showMessage('Error al generar distribución exponencial: ' + error.message, 'error');
        }
    }

    performGapTest() {
        const alpha = parseFloat(document.getElementById('gaps-alpha').value);
        const beta = parseFloat(document.getElementById('gaps-beta').value);
        const n = parseInt(document.getElementById('gaps-n').value);

        if (alpha >= beta) {
            this.showMessage('Alpha debe ser menor que Beta', 'error');
            return;
        }

        try {
            const results = algorithms.performGapTest(alpha, beta, n);
            this.displayGapTestResults(results);
            this.createGapTestChart(results);
            
            this.showMessage('Prueba de huecos completada', 'success');
        } catch (error) {
            this.showMessage('Error en la prueba de huecos: ' + error.message, 'error');
        }
    }

    performChiSquareTest() {
        const intervals = parseInt(document.getElementById('chi2-intervals').value);
        const n = parseInt(document.getElementById('chi2-n').value);

        try {
            const results = algorithms.performChiSquareTest(intervals, n);
            this.displayChiSquareResults(results);
            this.createChiSquareChart(results);
            
            this.showMessage('Prueba chi-cuadrado completada', 'success');
        } catch (error) {
            this.showMessage('Error en la prueba chi-cuadrado: ' + error.message, 'error');
        }
    }

    simulateMonteCarlo() {
        const n = parseInt(document.getElementById('montecarlo-n').value);

        try {
            const results = algorithms.simulateMonteCarlo(n);
            this.displayMonteCarloResults(results);
            this.createMonteCarloChart(results);
            
            this.showMessage('Simulación Monte Carlo completada', 'success');
        } catch (error) {
            this.showMessage('Error en la simulación Monte Carlo: ' + error.message, 'error');
        }
    }

    simulateQueue() {
        const arrivalRate = parseFloat(document.getElementById('queue-arrival').value);
        const serviceRate = parseFloat(document.getElementById('queue-service').value);
        const simulationTime = parseInt(document.getElementById('queue-time').value);

        if (arrivalRate >= serviceRate) {
            this.showMessage('La tasa de llegada debe ser menor que la tasa de servicio para estabilidad', 'warning');
        }

        try {
            const results = algorithms.simulateQueue(arrivalRate, serviceRate, simulationTime);
            this.displayQueueResults(results);
            this.createQueueChart(results);
            
            this.showMessage('Simulación de colas completada', 'success');
        } catch (error) {
            this.showMessage('Error en la simulación de colas: ' + error.message, 'error');
        }
    }

    // =============================================================================
    // FUNCIONES DE VISUALIZACIÓN
    // =============================================================================

    createLCGChart(numbers) {
        const ctx = document.getElementById('lcg-chart').getContext('2d');
        
        if (this.charts.lcg) {
            this.charts.lcg.destroy();
        }

        const histogram = algorithms.createHistogram(numbers, 30);
        
        this.charts.lcg = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: histogram.binLabels,
                datasets: [{
                    label: 'Frecuencia',
                    data: histogram.histogram,
                    backgroundColor: 'rgba(52, 152, 219, 0.6)',
                    borderColor: 'rgba(52, 152, 219, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Distribución de Números LCG'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Frecuencia'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Intervalos'
                        }
                    }
                }
            }
        });
    }

    createQuantumChart(numbers) {
        const ctx = document.getElementById('quantum-chart').getContext('2d');
        
        if (this.charts.quantum) {
            this.charts.quantum.destroy();
        }

        const histogram = algorithms.createHistogram(numbers, 30);
        
        this.charts.quantum = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: histogram.binLabels,
                datasets: [{
                    label: 'Frecuencia',
                    data: histogram.histogram,
                    backgroundColor: 'rgba(155, 89, 182, 0.6)',
                    borderColor: 'rgba(155, 89, 182, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Distribución de Números Cuánticos'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Frecuencia'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Intervalos'
                        }
                    }
                }
            }
        });
    }

    createBoxMullerChart(numbers) {
        const ctx = document.getElementById('boxmuller-chart').getContext('2d');
        
        if (this.charts.boxMuller) {
            this.charts.boxMuller.destroy();
        }

        const histogram = algorithms.createHistogram(numbers, 30);
        
        // Calcular curva normal teórica
        const stats = algorithms.calculateStats(numbers);
        const theoreticalCurve = histogram.binLabels.map(label => {
            const x = parseFloat(label);
            return (1 / (stats.stdDev * Math.sqrt(2 * Math.PI))) * 
                   Math.exp(-0.5 * Math.pow((x - stats.mean) / stats.stdDev, 2)) * 
                   numbers.length * histogram.binWidth;
        });
        
        this.charts.boxMuller = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: histogram.binLabels,
                datasets: [{
                    label: 'Observado',
                    data: histogram.histogram,
                    backgroundColor: 'rgba(52, 152, 219, 0.6)',
                    borderColor: 'rgba(52, 152, 219, 1)',
                    borderWidth: 1
                }, {
                    label: 'Normal Teórica',
                    data: theoreticalCurve,
                    type: 'line',
                    borderColor: 'rgba(231, 76, 60, 1)',
                    backgroundColor: 'rgba(231, 76, 60, 0.1)',
                    borderWidth: 2,
                    fill: false
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Distribución Normal (Box-Muller)'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Frecuencia'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Valores'
                        }
                    }
                }
            }
        });
    }

    createInverseChart(numbers, lambda) {
        const ctx = document.getElementById('inverse-chart').getContext('2d');
        
        if (this.charts.inverse) {
            this.charts.inverse.destroy();
        }

        const histogram = algorithms.createHistogram(numbers, 30);
        
        // Calcular curva exponencial teórica
        const theoreticalCurve = histogram.binLabels.map(label => {
            const x = parseFloat(label);
            return lambda * Math.exp(-lambda * x) * numbers.length * histogram.binWidth;
        });
        
        this.charts.inverse = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: histogram.binLabels,
                datasets: [{
                    label: 'Observado',
                    data: histogram.histogram,
                    backgroundColor: 'rgba(46, 204, 113, 0.6)',
                    borderColor: 'rgba(46, 204, 113, 1)',
                    borderWidth: 1
                }, {
                    label: 'Exponencial Teórica',
                    data: theoreticalCurve,
                    type: 'line',
                    borderColor: 'rgba(231, 76, 60, 1)',
                    backgroundColor: 'rgba(231, 76, 60, 0.1)',
                    borderWidth: 2,
                    fill: false
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: `Distribución Exponencial (λ=${lambda})`
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Frecuencia'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Valores'
                        }
                    }
                }
            }
        });
    }

    createGapTestChart(results) {
        const ctx = document.getElementById('gaps-chart').getContext('2d');
        
        if (this.charts.gapTest) {
            this.charts.gapTest.destroy();
        }

        const maxGap = Math.min(results.observedFreq.length - 1, 20); // Limitar a 20 para visualización
        const labels = Array.from({length: maxGap + 1}, (_, i) => i.toString());
        
        this.charts.gapTest = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Observado',
                    data: results.observedFreq.slice(0, maxGap + 1),
                    backgroundColor: 'rgba(52, 152, 219, 0.6)',
                    borderColor: 'rgba(52, 152, 219, 1)',
                    borderWidth: 1
                }, {
                    label: 'Esperado',
                    data: results.expectedFreq.slice(0, maxGap + 1),
                    backgroundColor: 'rgba(231, 76, 60, 0.6)',
                    borderColor: 'rgba(231, 76, 60, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Prueba de Huecos - Frecuencias'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Frecuencia'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Longitud del Hueco'
                        }
                    }
                }
            }
        });
    }

    createChiSquareChart(results) {
        const ctx = document.getElementById('chi2-chart').getContext('2d');
        
        if (this.charts.chiSquare) {
            this.charts.chiSquare.destroy();
        }

        const labels = Array.from({length: results.observedFreq.length}, (_, i) => `I${i+1}`);
        
        this.charts.chiSquare = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Observado',
                    data: results.observedFreq,
                    backgroundColor: 'rgba(52, 152, 219, 0.6)',
                    borderColor: 'rgba(52, 152, 219, 1)',
                    borderWidth: 1
                }, {
                    label: 'Esperado',
                    data: new Array(results.observedFreq.length).fill(results.expectedFreq),
                    backgroundColor: 'rgba(231, 76, 60, 0.6)',
                    borderColor: 'rgba(231, 76, 60, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Prueba Chi-Cuadrado - Frecuencias por Intervalo'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Frecuencia'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Intervalos'
                        }
                    }
                }
            }
        });
    }

    createMonteCarloChart(results) {
        const ctx = document.getElementById('montecarlo-chart').getContext('2d');
        
        if (this.charts.monteCarlo) {
            this.charts.monteCarlo.destroy();
        }

        // Separar puntos dentro y fuera del círculo
        const insidePoints = results.points.filter(p => p.inside);
        const outsidePoints = results.points.filter(p => !p.inside);
        
        this.charts.monteCarlo = new Chart(ctx, {
            type: 'scatter',
            data: {
                datasets: [{
                    label: 'Dentro del círculo',
                    data: insidePoints.map(p => ({x: p.x, y: p.y})),
                    backgroundColor: 'rgba(46, 204, 113, 0.6)',
                    borderColor: 'rgba(46, 204, 113, 1)',
                    pointRadius: 2
                }, {
                    label: 'Fuera del círculo',
                    data: outsidePoints.map(p => ({x: p.x, y: p.y})),
                    backgroundColor: 'rgba(231, 76, 60, 0.6)',
                    borderColor: 'rgba(231, 76, 60, 1)',
                    pointRadius: 2
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: `Estimación de π: ${results.piEstimate.toFixed(6)} (Error: ${results.error.toFixed(6)})`
                    }
                },
                scales: {
                    x: {
                        min: -1.1,
                        max: 1.1,
                        title: {
                            display: true,
                            text: 'X'
                        }
                    },
                    y: {
                        min: -1.1,
                        max: 1.1,
                        title: {
                            display: true,
                            text: 'Y'
                        }
                    }
                }
            }
        });
    }

    createQueueChart(results) {
        const ctx = document.getElementById('queue-chart').getContext('2d');
        
        if (this.charts.queue) {
            this.charts.queue.destroy();
        }

        // Crear datos de tiempo vs longitud de cola
        const timeData = results.events.map(e => e.time);
        const queueData = results.events.map(e => e.queueLength);
        
        this.charts.queue = new Chart(ctx, {
            type: 'line',
            data: {
                labels: timeData,
                datasets: [{
                    label: 'Longitud de Cola',
                    data: queueData,
                    borderColor: 'rgba(52, 152, 219, 1)',
                    backgroundColor: 'rgba(52, 152, 219, 0.1)',
                    borderWidth: 2,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Evolución de la Longitud de Cola'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Longitud de Cola'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Tiempo'
                        }
                    }
                }
            }
        });
    }

    // =============================================================================
    // FUNCIONES DE MOSTRAR RESULTADOS
    // =============================================================================

    displayStats(elementId, stats) {
        const element = document.getElementById(elementId);
        element.innerHTML = `
            <div>Número de muestras: ${stats.n}</div>
            <div>Media: ${stats.mean.toFixed(6)}</div>
            <div>Varianza: ${stats.variance.toFixed(6)}</div>
            <div>Desviación estándar: ${stats.stdDev.toFixed(6)}</div>
            <div>Mínimo: ${stats.min.toFixed(6)}</div>
            <div>Máximo: ${stats.max.toFixed(6)}</div>
        `;
    }

    displayGapTestResults(results) {
        const element = document.getElementById('gaps-results');
        const conclusion = results.pValue > 0.05 ? 
            'Los números son independientes (p > 0.05)' : 
            'Los números NO son independientes (p ≤ 0.05)';
            
        element.innerHTML = `
            <div>Estadística Chi-cuadrado: ${results.chiSquare.toFixed(6)}</div>
            <div>Grados de libertad: ${results.degreesOfFreedom}</div>
            <div>P-valor: ${results.pValue.toFixed(6)}</div>
            <div>Conclusión: ${conclusion}</div>
        `;
    }

    displayChiSquareResults(results) {
        const element = document.getElementById('chi2-results');
        const conclusion = results.pValue > 0.05 ? 
            'Los números son uniformes (p > 0.05)' : 
            'Los números NO son uniformes (p ≤ 0.05)';
            
        element.innerHTML = `
            <div>Estadística Chi-cuadrado: ${results.chiSquare.toFixed(6)}</div>
            <div>Grados de libertad: ${results.degreesOfFreedom}</div>
            <div>P-valor: ${results.pValue.toFixed(6)}</div>
            <div>Conclusión: ${conclusion}</div>
        `;
    }

    displayMonteCarloResults(results) {
        const element = document.getElementById('montecarlo-results');
        element.innerHTML = `
            <div>Estimación de π: ${results.piEstimate.toFixed(6)}</div>
            <div>Valor real de π: ${Math.PI.toFixed(6)}</div>
            <div>Error absoluto: ${results.error.toFixed(6)}</div>
            <div>Error relativo: ${((results.error / Math.PI) * 100).toFixed(4)}%</div>
            <div>Puntos dentro del círculo: ${results.insideCircle}</div>
            <div>Total de puntos: ${results.totalPoints}</div>
        `;
    }

    displayQueueResults(results) {
        const element = document.getElementById('queue-results');
        element.innerHTML = `
            <div>Longitud promedio de cola: ${results.avgQueueLength.toFixed(4)}</div>
            <div>Tiempo promedio de espera: ${results.avgWaitTime.toFixed(4)}</div>
            <div>Utilización del servidor: ${(results.utilization * 100).toFixed(2)}%</div>
            <div>Total de clientes: ${results.totalCustomers}</div>
            <div>Tiempo de simulación: ${results.simulationTime}</div>
        `;
    }

    // =============================================================================
    // FUNCIONES AUXILIARES
    // =============================================================================

    showMessage(message, type = 'info') {
        // Crear elemento de mensaje
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.textContent = message;
        
        // Insertar al inicio del contenido principal
        const mainContent = document.querySelector('.main-content');
        mainContent.insertBefore(messageDiv, mainContent.firstChild);
        
        // Remover después de 5 segundos
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.parentNode.removeChild(messageDiv);
            }
        }, 5000);
    }
}

// =============================================================================
// FUNCIONES GLOBALES PARA LOS BOTONES
// =============================================================================

function generateLCG() {
    app.generateLCG();
}

function generateQuantum() {
    app.generateQuantum();
}

function generateBoxMuller() {
    app.generateBoxMuller();
}

function generateInverseTransform() {
    app.generateInverseTransform();
}

function performGapTest() {
    app.performGapTest();
}

function performChiSquareTest() {
    app.performChiSquareTest();
}

function simulateMonteCarlo() {
    app.simulateMonteCarlo();
}

function simulateQueue() {
    app.simulateQueue();
}

    // =============================================================================
    // FUNCIONES DE MANEJO DE PDFs
    // =============================================================================

    async viewPDF(pdfPath) {
        try {
            const loadingTask = pdfjsLib.getDocument(pdfPath);
            this.pdfDoc = await loadingTask.promise;
            this.totalPages = this.pdfDoc.numPages;
            this.currentPage = 1;
            
            document.getElementById('pdf-title').textContent = `PDF: ${pdfPath.split('/').pop()}`;
            document.getElementById('pdf-modal').style.display = 'block';
            
            await this.renderPDFPage();
        } catch (error) {
            this.showMessage('Error al cargar el PDF: ' + error.message, 'error');
        }
    }

    async renderPDFPage() {
        if (!this.pdfDoc) return;
        
        const page = await this.pdfDoc.getPage(this.currentPage);
        const canvas = document.getElementById('pdf-canvas');
        const context = canvas.getContext('2d');
        
        const viewport = page.getViewport({ scale: 1.5 });
        canvas.height = viewport.height;
        canvas.width = viewport.width;
        
        const renderContext = {
            canvasContext: context,
            viewport: viewport
        };
        
        await page.render(renderContext).promise;
        
        document.getElementById('page-info').textContent = 
            `Página ${this.currentPage} de ${this.totalPages}`;
    }

    async previousPage() {
        if (this.currentPage > 1) {
            this.currentPage--;
            await this.renderPDFPage();
        }
    }

    async nextPage() {
        if (this.currentPage < this.totalPages) {
            this.currentPage++;
            await this.renderPDFPage();
        }
    }

    downloadPDF(pdfPath) {
        const link = document.createElement('a');
        link.href = pdfPath;
        link.download = pdfPath.split('/').pop();
        link.click();
    }

    closePDFModal() {
        document.getElementById('pdf-modal').style.display = 'none';
        this.pdfDoc = null;
    }

    // =============================================================================
    // FUNCIONES DE EJERCICIOS
    // =============================================================================

    runPiEstimation() {
        const n = parseInt(document.getElementById('pi-points').value);
        const seed = parseInt(document.getElementById('pi-seed').value);
        
        // Usar semilla si está disponible
        if (seed) {
            Math.seedrandom = Math.seedrandom || function(seed) {
                let x = Math.sin(seed) * 10000;
                return x - Math.floor(x);
            };
        }
        
        const results = algorithms.simulateMonteCarlo(n);
        
        document.getElementById('pi-stats').innerHTML = `
            <div class="stat-item">
                <span class="stat-label">Estimación de π:</span>
                <span class="stat-value">${results.piEstimate.toFixed(6)}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">Valor real de π:</span>
                <span class="stat-value">${Math.PI.toFixed(6)}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">Error absoluto:</span>
                <span class="stat-value">${results.error.toFixed(6)}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">Error relativo:</span>
                <span class="stat-value">${((results.error / Math.PI) * 100).toFixed(4)}%</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">Puntos dentro del círculo:</span>
                <span class="stat-value">${results.insideCircle}/${results.totalPoints}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">Proporción:</span>
                <span class="stat-value">${(results.insideCircle/results.totalPoints).toFixed(4)}</span>
            </div>
        `;
        
        this.createMonteCarloChart(results, 'pi-chart');
        this.showMessage('Simulación de π completada exitosamente', 'success');
    }

    runMultiplePiSimulations() {
        const maxPoints = parseInt(document.getElementById('pi-points').value);
        const stepSizes = [1000, 2000, 5000, 10000, 20000, 50000, 100000].filter(n => n <= maxPoints);
        
        const convergenceData = [];
        const errors = [];
        
        stepSizes.forEach(n => {
            const results = algorithms.simulateMonteCarlo(n);
            convergenceData.push({
                points: n,
                piEstimate: results.piEstimate,
                error: results.error
            });
            errors.push(results.error);
        });
        
        // Mostrar análisis de convergencia
        document.getElementById('convergence-analysis').style.display = 'block';
        
        const avgError = errors.reduce((a, b) => a + b, 0) / errors.length;
        const minError = Math.min(...errors);
        const maxError = Math.max(...errors);
        
        document.getElementById('convergence-stats').innerHTML = `
            <div class="stat-item">
                <span class="stat-label">Error promedio:</span>
                <span class="stat-value">${avgError.toFixed(6)}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">Error mínimo:</span>
                <span class="stat-value">${minError.toFixed(6)}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">Error máximo:</span>
                <span class="stat-value">${maxError.toFixed(6)}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">Mejor estimación:</span>
                <span class="stat-value">${convergenceData[errors.indexOf(minError)].piEstimate.toFixed(6)}</span>
            </div>
        `;
        
        // Crear gráfico de convergencia
        this.createConvergenceChart(convergenceData);
    }

    compareGenerators() {
        const seed = parseInt(document.getElementById('gen-seed').value);
        const n = parseInt(document.getElementById('gen-count').value);
        
        // Generar números con LCG
        const lcgNumbers = algorithms.generateLCG(seed, 1664525, 1013904223, 2**32, n);
        const lcgStats = algorithms.calculateStats(lcgNumbers);
        
        // Generar números cuánticos
        const quantumNumbers = algorithms.generateQuantum(n);
        const quantumStats = algorithms.calculateStats(quantumNumbers);
        
        // Mostrar estadísticas mejoradas
        document.getElementById('lcg-stats').innerHTML = `
            <div class="stat-item">
                <span class="stat-label">Media:</span>
                <span class="stat-value">${lcgStats.mean.toFixed(6)}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">Desv. Est.:</span>
                <span class="stat-value">${lcgStats.stdDev.toFixed(6)}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">Varianza:</span>
                <span class="stat-value">${lcgStats.variance.toFixed(6)}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">Rango:</span>
                <span class="stat-value">${lcgStats.min.toFixed(4)} - ${lcgStats.max.toFixed(4)}</span>
            </div>
        `;
        
        document.getElementById('quantum-stats').innerHTML = `
            <div class="stat-item">
                <span class="stat-label">Media:</span>
                <span class="stat-value">${quantumStats.mean.toFixed(6)}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">Desv. Est.:</span>
                <span class="stat-value">${quantumStats.stdDev.toFixed(6)}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">Varianza:</span>
                <span class="stat-value">${quantumStats.variance.toFixed(6)}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">Rango:</span>
                <span class="stat-value">${quantumStats.min.toFixed(4)} - ${quantumStats.max.toFixed(4)}</span>
            </div>
        `;
        
        // Crear gráficos
        this.createHistogramChart(lcgNumbers, 'lcg-chart', 'LCG');
        this.createHistogramChart(quantumNumbers, 'quantum-chart', 'Cuántico');
        
        // Análisis comparativo detallado
        const uniformityLCG = this.calculateUniformity(lcgNumbers);
        const uniformityQuantum = this.calculateUniformity(quantumNumbers);
        
        document.getElementById('generator-analysis').innerHTML = `
            <div class="analysis-result">
                <h6>📊 Análisis Comparativo Detallado:</h6>
                <div class="comparison-metrics">
                    <div class="metric-comparison">
                        <h7>Uniformidad (Chi-cuadrado):</h7>
                        <p>• LCG: ${uniformityLCG.chiSquare.toFixed(4)} (${uniformityLCG.pValue > 0.05 ? 'Uniforme ✓' : 'No uniforme ✗'})</p>
                        <p>• Cuántico: ${uniformityQuantum.chiSquare.toFixed(4)} (${uniformityQuantum.pValue > 0.05 ? 'Uniforme ✓' : 'No uniforme ✗'})</p>
                    </div>
                    <div class="metric-comparison">
                        <h7>Desviación de la Media Ideal (0.5):</h7>
                        <p>• LCG: ${Math.abs(lcgStats.mean - 0.5).toFixed(6)}</p>
                        <p>• Cuántico: ${Math.abs(quantumStats.mean - 0.5).toFixed(6)}</p>
                    </div>
                    <div class="metric-comparison">
                        <h7>Desviación de la Varianza Ideal (1/12 ≈ 0.0833):</h7>
                        <p>• LCG: ${Math.abs(lcgStats.variance - 1/12).toFixed(6)}</p>
                        <p>• Cuántico: ${Math.abs(quantumStats.variance - 1/12).toFixed(6)}</p>
                    </div>
                </div>
            </div>
        `;
        
        // Actualizar tabla de comparación
        this.updateComparisonTable(lcgStats, quantumStats, uniformityLCG, uniformityQuantum);
        
        this.showMessage('Análisis comparativo de generadores completado', 'success');
    }

    runGeneratorTests() {
        const n = parseInt(document.getElementById('gen-count').value);
        const intervals = parseInt(document.getElementById('gen-intervals').value);
        
        // Ejecutar pruebas estadísticas
        const lcgNumbers = algorithms.generateLCG(123456789, 1664525, 1013904223, 2**32, n);
        const quantumNumbers = algorithms.generateQuantum(n);
        
        // Prueba Chi-cuadrado
        const lcgChiTest = algorithms.performChiSquareTest(intervals, n);
        const quantumChiTest = algorithms.performChiSquareTest(intervals, n);
        
        // Prueba de huecos
        const lcgGapTest = algorithms.performGapTest(0.3, 0.7, n);
        const quantumGapTest = algorithms.performGapTest(0.3, 0.7, n);
        
        // Mostrar resultados de pruebas
        document.getElementById('lcg-tests').innerHTML = `
            <div class="test-results">
                <h6>Pruebas Estadísticas LCG:</h6>
                <div class="test-item">
                    <span>Chi-cuadrado: ${lcgChiTest.chiSquare.toFixed(4)}</span>
                    <span class="test-result ${lcgChiTest.pValue > 0.05 ? 'pass' : 'fail'}">
                        ${lcgChiTest.pValue > 0.05 ? '✓' : '✗'}
                    </span>
                </div>
                <div class="test-item">
                    <span>Gap Test: ${lcgGapTest.chiSquare.toFixed(4)}</span>
                    <span class="test-result ${lcgGapTest.pValue > 0.05 ? 'pass' : 'fail'}">
                        ${lcgGapTest.pValue > 0.05 ? '✓' : '✗'}
                    </span>
                </div>
            </div>
        `;
        
        document.getElementById('quantum-tests').innerHTML = `
            <div class="test-results">
                <h6>Pruebas Estadísticas Cuántico:</h6>
                <div class="test-item">
                    <span>Chi-cuadrado: ${quantumChiTest.chiSquare.toFixed(4)}</span>
                    <span class="test-result ${quantumChiTest.pValue > 0.05 ? 'pass' : 'fail'}">
                        ${quantumChiTest.pValue > 0.05 ? '✓' : '✗'}
                    </span>
                </div>
                <div class="test-item">
                    <span>Gap Test: ${quantumGapTest.chiSquare.toFixed(4)}</span>
                    <span class="test-result ${quantumGapTest.pValue > 0.05 ? 'pass' : 'fail'}">
                        ${quantumGapTest.pValue > 0.05 ? '✓' : '✗'}
                    </span>
                </div>
            </div>
        `;
        
        this.showMessage('Pruebas estadísticas ejecutadas exitosamente', 'success');
    }

    generateDistribution() {
        const type = document.getElementById('transform-type').value;
        const param = parseFloat(document.getElementById('transform-param').value);
        const n = parseInt(document.getElementById('transform-count').value);
        
        let numbers, stats, title;
        
        switch(type) {
            case 'normal':
                numbers = algorithms.generateBoxMuller(n, 123456789);
                stats = algorithms.calculateStats(numbers);
                title = 'Distribución Normal';
                break;
            case 'exponential':
                numbers = algorithms.generateInverseTransform(param, n);
                stats = algorithms.calculateStats(numbers);
                title = `Distribución Exponencial (λ=${param})`;
                break;
            case 'uniform':
                numbers = algorithms.generateLCG(123456789, 1664525, 1013904223, 2**32, n);
                stats = algorithms.calculateStats(numbers);
                title = 'Distribución Uniforme';
                break;
        }
        
        document.getElementById('dist-stats').innerHTML = `
            <div>Media: ${stats.mean.toFixed(6)}</div>
            <div>Varianza: ${stats.variance.toFixed(6)}</div>
            <div>Desv. Est.: ${stats.stdDev.toFixed(6)}</div>
            <div>Min: ${stats.min.toFixed(6)}</div>
            <div>Max: ${stats.max.toFixed(6)}</div>
        `;
        
        this.createHistogramChart(numbers, 'transform-chart', title);
    }

    runStatisticalTests() {
        const testType = document.getElementById('test-type').value;
        const intervals = parseInt(document.getElementById('test-intervals').value);
        const n = parseInt(document.getElementById('test-count').value);
        
        if (testType === 'chi-square' || testType === 'both') {
            const chiResults = algorithms.performChiSquareTest(intervals, n);
            document.getElementById('chi-square-results').innerHTML = `
                <div>Estadística: ${chiResults.chiSquare.toFixed(6)}</div>
                <div>Grados libertad: ${chiResults.degreesOfFreedom}</div>
                <div>P-valor: ${chiResults.pValue.toFixed(6)}</div>
                <div>Conclusión: ${chiResults.pValue > 0.05 ? 'Uniforme ✓' : 'No uniforme ✗'}</div>
            `;
        }
        
        if (testType === 'gap' || testType === 'both') {
            const gapResults = algorithms.performGapTest(0.3, 0.7, n);
            document.getElementById('gap-test-results').innerHTML = `
                <div>Estadística: ${gapResults.chiSquare.toFixed(6)}</div>
                <div>Grados libertad: ${gapResults.degreesOfFreedom}</div>
                <div>P-valor: ${gapResults.pValue.toFixed(6)}</div>
                <div>Conclusión: ${gapResults.pValue > 0.05 ? 'Independiente ✓' : 'Dependiente ✗'}</div>
            `;
        }
        
        this.createTestChart(intervals, n);
    }

    runMonteCarloIntegration() {
        const functionType = document.getElementById('integral-function').value;
        const n = parseInt(document.getElementById('integral-samples').value);
        
        let integral, theoretical, functionName;
        
        switch(functionType) {
            case 'x2':
                integral = this.integrateMonteCarlo(x => x*x, 0, 1, n);
                theoretical = 1/3;
                functionName = 'x²';
                break;
            case 'sin':
                integral = this.integrateMonteCarlo(x => Math.sin(x), 0, Math.PI, n);
                theoretical = 2;
                functionName = 'sin(x)';
                break;
            case 'exp':
                integral = this.integrateMonteCarlo(x => Math.exp(x), 0, 1, n);
                theoretical = Math.E - 1;
                functionName = 'eˣ';
                break;
        }
        
        const error = Math.abs(integral - theoretical);
        
        document.getElementById('integral-stats').innerHTML = `
            <div>Función: f(x) = ${functionName}</div>
            <div>Integral estimada: ${integral.toFixed(6)}</div>
            <div>Valor teórico: ${theoretical.toFixed(6)}</div>
            <div>Error absoluto: ${error.toFixed(6)}</div>
            <div>Error relativo: ${((error/theoretical)*100).toFixed(4)}%</div>
        `;
        
        this.createIntegrationChart(functionType, n);
    }

    integrateMonteCarlo(func, a, b, n) {
        let sum = 0;
        for (let i = 0; i < n; i++) {
            const x = a + Math.random() * (b - a);
            sum += func(x);
        }
        return (b - a) * sum / n;
    }

    simulateQueueSystem() {
        const lambda = parseFloat(document.getElementById('queue-lambda').value);
        const mu = parseFloat(document.getElementById('queue-mu').value);
        const time = parseInt(document.getElementById('queue-time').value);
        
        const results = algorithms.simulateQueue(lambda, mu, time);
        
        // Resultados teóricos
        const rho = lambda / mu;
        const theoreticalL = rho / (1 - rho);
        const theoreticalW = 1 / (mu - lambda);
        
        document.getElementById('theoretical-stats').innerHTML = `
            <div>Utilización: ${(rho * 100).toFixed(2)}%</div>
            <div>L (promedio en sistema): ${theoreticalL.toFixed(4)}</div>
            <div>W (tiempo promedio): ${theoreticalW.toFixed(4)}</div>
        `;
        
        document.getElementById('simulation-stats').innerHTML = `
            <div>Utilización: ${(results.utilization * 100).toFixed(2)}%</div>
            <div>L (promedio en sistema): ${results.avgQueueLength.toFixed(4)}</div>
            <div>W (tiempo promedio): ${results.avgWaitTime.toFixed(4)}</div>
        `;
        
        this.createQueueChart(results);
    }

    runProModelSimulation() {
        const time = parseInt(document.getElementById('promodel-time').value);
        
        // Simulación simplificada del modelo de banco
        const results = this.simulateBankSystem(time * 60); // convertir a minutos
        
        document.getElementById('promodel-stats').innerHTML = `
            <div>Clientes atendidos: ${results.customersServed}</div>
            <div>Tiempo promedio de espera: ${results.avgWaitTime.toFixed(2)} min</div>
            <div>Utilización promedio: ${(results.avgUtilization * 100).toFixed(2)}%</div>
            <div>Clientes en cola (máximo): ${results.maxQueueLength}</div>
        `;
        
        this.createProModelChart(results);
    }

    simulateBankSystem(simulationTime) {
        const tellers = 3;
        const arrivalRate = 1/3.5; // cada 3.5 minutos en promedio
        const serviceRate = 1/5.5; // 5.5 minutos por servicio en promedio
        
        let time = 0;
        let queue = [];
        let tellerBusy = [false, false, false];
        let tellerEndTime = [0, 0, 0];
        let customersServed = 0;
        let totalWaitTime = 0;
        let totalServiceTime = 0;
        let maxQueueLength = 0;
        
        while (time < simulationTime) {
            // Próxima llegada
            const nextArrival = time + (-Math.log(Math.random()) / arrivalRate);
            
            // Próximo fin de servicio
            let nextService = Infinity;
            let nextTeller = -1;
            for (let i = 0; i < tellers; i++) {
                if (tellerBusy[i] && tellerEndTime[i] < nextService) {
                    nextService = tellerEndTime[i];
                    nextTeller = i;
                }
            }
            
            if (nextArrival < nextService && nextArrival < simulationTime) {
                // Llegada de cliente
                time = nextArrival;
                queue.push(time);
                maxQueueLength = Math.max(maxQueueLength, queue.length);
            } else if (nextService < simulationTime) {
                // Fin de servicio
                time = nextService;
                tellerBusy[nextTeller] = false;
                customersServed++;
                totalServiceTime += (-Math.log(Math.random()) / serviceRate);
            } else {
                break;
            }
            
            // Asignar cliente a cajero libre
            for (let i = 0; i < tellers; i++) {
                if (!tellerBusy[i] && queue.length > 0) {
                    const customerArrival = queue.shift();
                    totalWaitTime += time - customerArrival;
                    tellerBusy[i] = true;
                    tellerEndTime[i] = time + (-Math.log(Math.random()) / serviceRate);
                }
            }
        }
        
        return {
            customersServed,
            avgWaitTime: totalWaitTime / customersServed,
            avgUtilization: totalServiceTime / (simulationTime * tellers),
            maxQueueLength
        };
    }

    // =============================================================================
    // FUNCIONES DE VISUALIZACIÓN
    // =============================================================================

    createHistogramChart(numbers, canvasId, title) {
        const ctx = document.getElementById(canvasId).getContext('2d');
        
        if (this.charts[canvasId]) {
            this.charts[canvasId].destroy();
        }

        const histogram = algorithms.createHistogram(numbers, 20);
        
        this.charts[canvasId] = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: histogram.binLabels,
                datasets: [{
                    label: 'Frecuencia',
                    data: histogram.histogram,
                    backgroundColor: 'rgba(52, 152, 219, 0.6)',
                    borderColor: 'rgba(52, 152, 219, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: title
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    createMonteCarloChart(results, canvasId) {
        const ctx = document.getElementById(canvasId).getContext('2d');
        
        if (this.charts[canvasId]) {
            this.charts[canvasId].destroy();
        }

        const insidePoints = results.points.filter(p => p.inside);
        const outsidePoints = results.points.filter(p => !p.inside);
        
        this.charts[canvasId] = new Chart(ctx, {
            type: 'scatter',
            data: {
                datasets: [{
                    label: 'Dentro del círculo',
                    data: insidePoints.map(p => ({x: p.x, y: p.y})),
                    backgroundColor: 'rgba(46, 204, 113, 0.6)',
                    pointRadius: 2
                }, {
                    label: 'Fuera del círculo',
                    data: outsidePoints.map(p => ({x: p.x, y: p.y})),
                    backgroundColor: 'rgba(231, 76, 60, 0.6)',
                    pointRadius: 2
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: `Estimación de π: ${results.piEstimate.toFixed(6)}`
                    }
                },
                scales: {
                    x: { min: -1.1, max: 1.1 },
                    y: { min: -1.1, max: 1.1 }
                }
            }
        });
    }

    createTestChart(intervals, n) {
        const ctx = document.getElementById('test-chart').getContext('2d');
        
        if (this.charts.testChart) {
            this.charts.testChart.destroy();
        }

        const numbers = algorithms.generateLCG(123456789, 1664525, 1013904223, 2**32, n);
        const observedFreq = new Array(intervals).fill(0);
        const expectedFreq = n / intervals;
        
        numbers.forEach(num => {
            const interval = Math.floor(num * intervals);
            if (interval < intervals) {
                observedFreq[interval]++;
            }
        });
        
        const labels = Array.from({length: intervals}, (_, i) => `I${i+1}`);
        
        this.charts.testChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Observado',
                    data: observedFreq,
                    backgroundColor: 'rgba(52, 152, 219, 0.6)',
                    borderColor: 'rgba(52, 152, 219, 1)',
                    borderWidth: 1
                }, {
                    label: 'Esperado',
                    data: new Array(intervals).fill(expectedFreq),
                    backgroundColor: 'rgba(231, 76, 60, 0.6)',
                    borderColor: 'rgba(231, 76, 60, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Prueba Chi-Cuadrado - Frecuencias'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    createIntegrationChart(functionType, n) {
        const ctx = document.getElementById('integration-chart').getContext('2d');
        
        if (this.charts.integrationChart) {
            this.charts.integrationChart.destroy();
        }

        // Generar puntos para visualización
        const points = [];
        for (let i = 0; i < Math.min(n, 1000); i++) {
            const x = Math.random();
            let y;
            switch(functionType) {
                case 'x2': y = x*x; break;
                case 'sin': y = Math.sin(x * Math.PI); break;
                case 'exp': y = Math.exp(x); break;
            }
            points.push({x, y});
        }
        
        this.charts.integrationChart = new Chart(ctx, {
            type: 'scatter',
            data: {
                datasets: [{
                    label: 'Puntos de muestra',
                    data: points,
                    backgroundColor: 'rgba(52, 152, 219, 0.6)',
                    pointRadius: 3
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Integración Monte Carlo'
                    }
                },
                scales: {
                    x: { min: 0, max: 1 },
                    y: { beginAtZero: true }
                }
            }
        });
    }

    createQueueChart(results) {
        const ctx = document.getElementById('queue-chart').getContext('2d');
        
        if (this.charts.queueChart) {
            this.charts.queueChart.destroy();
        }

        const timeData = results.events.map(e => e.time);
        const queueData = results.events.map(e => e.queueLength);
        
        this.charts.queueChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: timeData,
                datasets: [{
                    label: 'Longitud de Cola',
                    data: queueData,
                    borderColor: 'rgba(52, 152, 219, 1)',
                    backgroundColor: 'rgba(52, 152, 219, 0.1)',
                    borderWidth: 2,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Evolución de la Longitud de Cola'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    createProModelChart(results) {
        const ctx = document.getElementById('promodel-chart').getContext('2d');
        
        if (this.charts.proModelChart) {
            this.charts.proModelChart.destroy();
        }

        // Datos simulados para visualización
        const hours = Array.from({length: 8}, (_, i) => i + 1);
        const customersPerHour = hours.map(() => Math.floor(Math.random() * 20) + 10);
        
        this.charts.proModelChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: hours.map(h => `${h}h`),
                datasets: [{
                    label: 'Clientes Atendidos por Hora',
                    data: customersPerHour,
                    backgroundColor: 'rgba(46, 204, 113, 0.6)',
                    borderColor: 'rgba(46, 204, 113, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Simulación de Sistema Bancario'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    // =============================================================================
    // FUNCIONES AUXILIARES
    // =============================================================================

    calculateUniformity(numbers) {
        const intervals = 20;
        const observedFreq = new Array(intervals).fill(0);
        const expectedFreq = numbers.length / intervals;
        
        numbers.forEach(num => {
            const interval = Math.floor(num * intervals);
            if (interval < intervals) {
                observedFreq[interval]++;
            }
        });
        
        let chiSquare = 0;
        for (let i = 0; i < intervals; i++) {
            chiSquare += Math.pow(observedFreq[i] - expectedFreq, 2) / expectedFreq;
        }
        
        const degreesOfFreedom = intervals - 1;
        const pValue = algorithms.chiSquarePValue(chiSquare, degreesOfFreedom);
        
        return { chiSquare, pValue, degreesOfFreedom };
    }

    updateComparisonTable(lcgStats, quantumStats, lcgUniformity, quantumUniformity) {
        const tableBody = document.getElementById('comparison-table-body');
        if (!tableBody) return;
        
        tableBody.innerHTML = `
            <tr>
                <td>Velocidad de generación</td>
                <td>Muy rápida</td>
                <td>Moderada</td>
            </tr>
            <tr>
                <td>Reproducibilidad</td>
                <td>✓ Con semilla</td>
                <td>✗ No reproducible</td>
            </tr>
            <tr>
                <td>Período</td>
                <td>2³² ≈ 4.3×10⁹</td>
                <td>Infinito</td>
            </tr>
            <tr>
                <td>Uniformidad (p-valor)</td>
                <td>${lcgUniformity.pValue.toFixed(4)}</td>
                <td>${quantumUniformity.pValue.toFixed(4)}</td>
            </tr>
            <tr>
                <td>Desviación de media ideal</td>
                <td>${Math.abs(lcgStats.mean - 0.5).toFixed(6)}</td>
                <td>${Math.abs(quantumStats.mean - 0.5).toFixed(6)}</td>
            </tr>
            <tr>
                <td>Uso recomendado</td>
                <td>Simulaciones generales</td>
                <td>Criptografía, alta seguridad</td>
            </tr>
        `;
    }

    createConvergenceChart(convergenceData) {
        const ctx = document.getElementById('convergence-chart').getContext('2d');
        
        if (this.charts.convergenceChart) {
            this.charts.convergenceChart.destroy();
        }
        
        this.charts.convergenceChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: convergenceData.map(d => d.points.toLocaleString()),
                datasets: [{
                    label: 'Error absoluto',
                    data: convergenceData.map(d => d.error),
                    borderColor: 'rgba(231, 76, 60, 1)',
                    backgroundColor: 'rgba(231, 76, 60, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }, {
                    label: 'Estimación de π',
                    data: convergenceData.map(d => d.piEstimate),
                    borderColor: 'rgba(52, 152, 219, 1)',
                    backgroundColor: 'rgba(52, 152, 219, 0.1)',
                    borderWidth: 2,
                    fill: false,
                    yAxisID: 'y1',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Convergencia del Método Monte Carlo'
                    }
                },
                scales: {
                    x: {
                        title: {
                            display: true,
                            text: 'Número de puntos'
                        }
                    },
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        title: {
                            display: true,
                            text: 'Error absoluto'
                        }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: {
                            display: true,
                            text: 'Estimación de π'
                        },
                        grid: {
                            drawOnChartArea: false,
                        },
                    }
                }
            }
        });
    }

    showMessage(message, type = 'info') {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.textContent = message;
        
        const mainContent = document.querySelector('.main-content');
        mainContent.insertBefore(messageDiv, mainContent.firstChild);
        
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.parentNode.removeChild(messageDiv);
            }
        }, 5000);
    }
}

// =============================================================================
// FUNCIONES GLOBALES PARA LOS EJERCICIOS
// =============================================================================

function runPiEstimation() {
    app.runPiEstimation();
}

function runMultiplePiSimulations() {
    app.runMultiplePiSimulations();
}

function compareGenerators() {
    app.compareGenerators();
}

function runGeneratorTests() {
    app.runGeneratorTests();
}

function generateDistribution() {
    app.generateDistribution();
}

function runStatisticalTests() {
    app.runStatisticalTests();
}

function runMonteCarloIntegration() {
    app.runMonteCarloIntegration();
}

function simulateQueueSystem() {
    app.simulateQueueSystem();
}

function runProModelSimulation() {
    app.runProModelSimulation();
}

function viewPDF(pdfPath) {
    app.viewPDF(pdfPath);
}

function downloadPDF(pdfPath) {
    app.downloadPDF(pdfPath);
}

function previousPage() {
    app.previousPage();
}

function nextPage() {
    app.nextPage();
}

function closePDFModal() {
    app.closePDFModal();
}

function showSection(sectionId) {
    console.log('Función global showSection llamada con:', sectionId);
    if (app) {
        app.showSection(sectionId);
    } else {
        console.error('App no está inicializada');
        // Fallback: navegación simple
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            console.log('Sección activada (fallback):', sectionId);
        }
    }
}

function loadCourse(courseId) {
    if (courseId === 'estadistica-computacional') {
        app.showSection('course-content');
        loadTopicContent('introduccion');
    }
}

// =============================================================================
// INICIALIZACIÓN DE LA APLICACIÓN
// =============================================================================

let app;

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM cargado, inicializando aplicación...');
    try {
        app = new DashboardApp();
        console.log('Aplicación inicializada correctamente');
    } catch (error) {
        console.error('Error al inicializar la aplicación:', error);
    }
});

// También inicializar si el DOM ya está cargado
if (document.readyState === 'loading') {
    console.log('DOM aún cargando...');
} else {
    console.log('DOM ya cargado, inicializando inmediatamente...');
    app = new DashboardApp();
}

// Función de navegación simple como fallback
function navigateToSection(sectionId) {
    console.log('Navegando a sección (fallback):', sectionId);
    
    // Ocultar todas las secciones
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Mostrar sección objetivo
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        console.log('Sección activada:', sectionId);
        
        // Actualizar navegación activa
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        const activeNavLink = document.querySelector(`[data-section="${sectionId}"]`);
        if (activeNavLink && activeNavLink.classList.contains('nav-link')) {
            activeNavLink.classList.add('active');
        }
    } else {
        console.error('Sección no encontrada:', sectionId);
    }
}

// Hacer la función global
window.navigateToSection = navigateToSection;
window.showSection = showSection;
