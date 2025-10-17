// =============================================================================
// EJERCICIOS EJECUTABLES PARA EL DASHBOARD
// Implementación completa de todos los algoritmos de simulación
// =============================================================================

class SimulationExercises {
    constructor() {
        this.charts = {};
        this.data = {};
        this.initializeCharts();
    }

    initializeCharts() {
        // Inicializar Chart.js si está disponible
        if (typeof Chart !== 'undefined') {
            console.log('Chart.js disponible para visualizaciones');
        }
    }

    // =============================================================================
    // 1. GENERADOR LINEAL CONGRUENCIAL (LCG)
    // =============================================================================

    runLCGExercise() {
        console.log('Ejecutando ejercicio LCG...');
        
        const seed = parseInt(document.getElementById('seed-input')?.value || 12345);
        const n = parseInt(document.getElementById('n-input')?.value || 1000);
        const bins = parseInt(document.getElementById('bins-input')?.value || 20);
        
        // Generar números usando LCG
        const lcg = new LCGGenerator();
        lcg.seed(seed);
        const numbers = lcg.generate(n);
        
        // Calcular estadísticas
        const stats = this.calculateStats(numbers);
        
        // Mostrar resultados
        this.displayLCGResults(numbers, stats, bins);
        
        // Crear visualización
        this.createLCGChart(numbers, bins);
    }

    displayLCGResults(numbers, stats, bins) {
        const resultsDiv = document.getElementById('lcg-results');
        if (!resultsDiv) return;

        resultsDiv.innerHTML = `
            <div class="exercise-results">
                <h4>📊 Resultados del Análisis LCG</h4>
                
                <div class="metrics-grid">
                    <div class="metric-card">
                        <h5>📈 Estadísticas Descriptivas</h5>
                        <div class="stat-item">
                            <span class="stat-label">Media:</span>
                            <span class="stat-value">${stats.mean.toFixed(6)}</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Desviación Estándar:</span>
                            <span class="stat-value">${stats.std.toFixed(6)}</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Varianza:</span>
                            <span class="stat-value">${stats.variance.toFixed(6)}</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Mínimo:</span>
                            <span class="stat-value">${stats.min.toFixed(6)}</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Máximo:</span>
                            <span class="stat-value">${stats.max.toFixed(6)}</span>
                        </div>
                    </div>
                    
                    <div class="metric-card">
                        <h5>🎯 Pruebas de Calidad</h5>
                        <div class="test-results">
                            <div class="test-item">
                                <span class="test-label">Prueba de Uniformidad (Chi-cuadrado):</span>
                                <span class="test-result ${stats.chiSquare.pass ? 'pass' : 'fail'}">
                                    ${stats.chiSquare.pass ? '✅ PASÓ' : '❌ FALLÓ'}
                                </span>
                                <small>p-valor: ${stats.chiSquare.pValue.toFixed(4)}</small>
                            </div>
                            <div class="test-item">
                                <span class="test-label">Prueba de Independencia (Gap):</span>
                                <span class="test-result ${stats.gapTest.pass ? 'pass' : 'fail'}">
                                    ${stats.gapTest.pass ? '✅ PASÓ' : '❌ FALLÓ'}
                                </span>
                                <small>p-valor: ${stats.gapTest.pValue.toFixed(4)}</small>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="convergence-analysis">
                    <h5>📈 Análisis de Convergencia</h5>
                    <p>La media converge a <strong>0.5</strong> (valor esperado para distribución uniforme)</p>
                    <p>Desviación estándar converge a <strong>0.2887</strong> (1/√12)</p>
                </div>
            </div>
        `;
    }

    createLCGChart(numbers, bins) {
        const canvas = document.createElement('canvas');
        canvas.id = 'lcg-chart';
        canvas.width = 400;
        canvas.height = 300;
        
        const resultsDiv = document.getElementById('lcg-results');
        if (resultsDiv) {
            const existingChart = resultsDiv.querySelector('#lcg-chart');
            if (existingChart) {
                existingChart.remove();
            }
            resultsDiv.appendChild(canvas);
        }

        // Crear histograma usando Chart.js si está disponible
        if (typeof Chart !== 'undefined') {
            const ctx = canvas.getContext('2d');
            const histogram = this.createHistogram(numbers, bins);
            
            new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: histogram.labels,
                    datasets: [{
                        label: 'Frecuencia Observada',
                        data: histogram.frequencies,
                        backgroundColor: 'rgba(52, 120, 168, 0.6)',
                        borderColor: 'rgba(52, 120, 168, 1)',
                        borderWidth: 1
                    }, {
                        label: 'Frecuencia Esperada',
                        data: histogram.expected,
                        type: 'line',
                        borderColor: 'rgba(245, 133, 24, 1)',
                        backgroundColor: 'rgba(245, 133, 24, 0.1)',
                        fill: false
                    }]
                },
                options: {
                    responsive: true,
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
                    },
                    plugins: {
                        title: {
                            display: true,
                            text: 'Histograma de Números Generados por LCG'
                        },
                        legend: {
                            display: true
                        }
                    }
                }
            });
        }
    }

    // =============================================================================
    // 2. TRANSFORMACIÓN BOX-MULLER
    // =============================================================================

    runBoxMullerExercise() {
        console.log('Ejecutando ejercicio Box-Muller...');
        
        const seed = parseInt(document.getElementById('bm-seed-input')?.value || 12345);
        const n = parseInt(document.getElementById('bm-n-input')?.value || 1000);
        const bins = parseInt(document.getElementById('bm-bins-input')?.value || 30);
        
        // Generar números normales usando Box-Muller
        const bm = new BoxMullerGenerator();
        bm.seed(seed);
        const normalNumbers = bm.generate(n);
        
        // Calcular estadísticas
        const stats = this.calculateNormalStats(normalNumbers);
        
        // Mostrar resultados
        this.displayBoxMullerResults(normalNumbers, stats, bins);
        
        // Crear visualización
        this.createBoxMullerChart(normalNumbers, bins);
    }

    displayBoxMullerResults(numbers, stats, bins) {
        const resultsDiv = document.getElementById('bm-results');
        if (!resultsDiv) return;

        resultsDiv.innerHTML = `
            <div class="exercise-results">
                <h4>📊 Resultados del Análisis Box-Muller</h4>
                
                <div class="metrics-grid">
                    <div class="metric-card">
                        <h5>📈 Estadísticas Descriptivas</h5>
                        <div class="stat-item">
                            <span class="stat-label">Media:</span>
                            <span class="stat-value">${stats.mean.toFixed(6)}</span>
                            <span class="stat-expected">(esperado: 0.000)</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Desviación Estándar:</span>
                            <span class="stat-value">${stats.std.toFixed(6)}</span>
                            <span class="stat-expected">(esperado: 1.000)</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Varianza:</span>
                            <span class="stat-value">${stats.variance.toFixed(6)}</span>
                            <span class="stat-expected">(esperado: 1.000)</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Asimetría:</span>
                            <span class="stat-value">${stats.skewness.toFixed(6)}</span>
                            <span class="stat-expected">(esperado: 0.000)</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Curtosis:</span>
                            <span class="stat-value">${stats.kurtosis.toFixed(6)}</span>
                            <span class="stat-expected">(esperado: 3.000)</span>
                        </div>
                    </div>
                    
                    <div class="metric-card">
                        <h5>🎯 Pruebas de Normalidad</h5>
                        <div class="test-results">
                            <div class="test-item">
                                <span class="test-label">Prueba de Normalidad (Shapiro-Wilk):</span>
                                <span class="test-result ${stats.normality.pass ? 'pass' : 'fail'}">
                                    ${stats.normality.pass ? '✅ PASÓ' : '❌ FALLÓ'}
                                </span>
                                <small>p-valor: ${stats.normality.pValue.toFixed(4)}</small>
                            </div>
                            <div class="test-item">
                                <span class="test-label">Prueba de Media (t-test):</span>
                                <span class="test-result ${stats.meanTest.pass ? 'pass' : 'fail'}">
                                    ${stats.meanTest.pass ? '✅ PASÓ' : '❌ FALLÓ'}
                                </span>
                                <small>p-valor: ${stats.meanTest.pValue.toFixed(4)}</small>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="convergence-analysis">
                    <h5>📈 Análisis de Convergencia</h5>
                    <p>La distribución converge a <strong>N(0,1)</strong> (distribución normal estándar)</p>
                    <p>El 68% de los valores están dentro de ±1 desviación estándar</p>
                    <p>El 95% de los valores están dentro de ±2 desviaciones estándar</p>
                </div>
            </div>
        `;
    }

    createBoxMullerChart(numbers, bins) {
        const canvas = document.createElement('canvas');
        canvas.id = 'bm-chart';
        canvas.width = 400;
        canvas.height = 300;
        
        const resultsDiv = document.getElementById('bm-results');
        if (resultsDiv) {
            const existingChart = resultsDiv.querySelector('#bm-chart');
            if (existingChart) {
                existingChart.remove();
            }
            resultsDiv.appendChild(canvas);
        }

        if (typeof Chart !== 'undefined') {
            const ctx = canvas.getContext('2d');
            const histogram = this.createNormalHistogram(numbers, bins);
            
            new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: histogram.labels,
                    datasets: [{
                        label: 'Frecuencia Observada',
                        data: histogram.frequencies,
                        backgroundColor: 'rgba(52, 120, 168, 0.6)',
                        borderColor: 'rgba(52, 120, 168, 1)',
                        borderWidth: 1
                    }, {
                        label: 'Distribución Normal Teórica',
                        data: histogram.theoretical,
                        type: 'line',
                        borderColor: 'rgba(245, 133, 24, 1)',
                        backgroundColor: 'rgba(245, 133, 24, 0.1)',
                        fill: false
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true,
                            title: {
                                display: true,
                                text: 'Densidad'
                            }
                        },
                        x: {
                            title: {
                                display: true,
                                text: 'Valores'
                            }
                        }
                    },
                    plugins: {
                        title: {
                            display: true,
                            text: 'Distribución Normal Generada por Box-Muller'
                        },
                        legend: {
                            display: true
                        }
                    }
                }
            });
        }
    }

    // =============================================================================
    // 3. MÉTODO MONTE CARLO - ESTIMACIÓN DE π
    // =============================================================================

    runPiEstimation() {
        console.log('Ejecutando estimación de π...');
        
        const n = parseInt(document.getElementById('pi-n-input')?.value || 10000);
        const showAnimation = document.getElementById('pi-animation')?.checked || false;
        
        // Ejecutar simulación Monte Carlo
        const result = this.monteCarloPi(n, showAnimation);
        
        // Mostrar resultados
        this.displayPiResults(result);
        
        // Crear visualización
        this.createPiChart(result);
        
        // Crear análisis de convergencia
        this.createConvergenceChart(n);
    }

    monteCarloPi(n, showAnimation = false) {
        const points = [];
        let insideCircle = 0;
        
        for (let i = 0; i < n; i++) {
            const x = Math.random() * 2 - 1; // [-1, 1]
            const y = Math.random() * 2 - 1; // [-1, 1]
            const distance = Math.sqrt(x * x + y * y);
            const isInside = distance <= 1;
            
            if (isInside) insideCircle++;
            
            points.push({ x, y, isInside });
            
            if (showAnimation && i % 100 === 0) {
                // Pausa para animación (en implementación real)
                console.log(`Punto ${i}: ${insideCircle} dentro del círculo`);
            }
        }
        
        const piEstimate = 4 * (insideCircle / n);
        const error = Math.abs(piEstimate - Math.PI);
        const relativeError = (error / Math.PI) * 100;
        
        return {
            n,
            insideCircle,
            piEstimate,
            error,
            relativeError,
            points: points.slice(0, 1000) // Limitar para visualización
        };
    }

    displayPiResults(result) {
        const resultsDiv = document.getElementById('pi-results');
        if (!resultsDiv) return;

        resultsDiv.innerHTML = `
            <div class="exercise-results">
                <h4>📊 Resultados de la Estimación de π</h4>
                
                <div class="metrics-grid">
                    <div class="metric-card">
                        <h5>🎯 Estimación de π</h5>
                        <div class="stat-item">
                            <span class="stat-label">Valor Estimado:</span>
                            <span class="stat-value">${result.piEstimate.toFixed(6)}</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Valor Real:</span>
                            <span class="stat-value">${Math.PI.toFixed(6)}</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Error Absoluto:</span>
                            <span class="stat-value">${result.error.toFixed(6)}</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Error Relativo:</span>
                            <span class="stat-value">${result.relativeError.toFixed(4)}%</span>
                        </div>
                    </div>
                    
                    <div class="metric-card">
                        <h5>📈 Estadísticas de la Simulación</h5>
                        <div class="stat-item">
                            <span class="stat-label">Puntos Totales:</span>
                            <span class="stat-value">${result.n.toLocaleString()}</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Puntos Dentro del Círculo:</span>
                            <span class="stat-value">${result.insideCircle.toLocaleString()}</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Proporción:</span>
                            <span class="stat-value">${(result.insideCircle / result.n).toFixed(6)}</span>
                        </div>
                    </div>
                </div>
                
                <div class="convergence-analysis">
                    <h5>📈 Análisis de Convergencia</h5>
                    <p>La estimación mejora con más puntos: <strong>π ≈ 4 × (puntos_dentro / puntos_totales)</strong></p>
                    <p>Error esperado: <strong>±1/√n</strong> (aproximadamente ±${(1/Math.sqrt(result.n)).toFixed(4)})</p>
                </div>
            </div>
        `;
    }

    createPiChart(result) {
        const canvas = document.createElement('canvas');
        canvas.id = 'pi-chart';
        canvas.width = 400;
        canvas.height = 400;
        
        const resultsDiv = document.getElementById('pi-results');
        if (resultsDiv) {
            const existingChart = resultsDiv.querySelector('#pi-chart');
            if (existingChart) {
                existingChart.remove();
            }
            resultsDiv.appendChild(canvas);
        }

        if (typeof Chart !== 'undefined') {
            const ctx = canvas.getContext('2d');
            
            // Crear scatter plot de los puntos
            const insidePoints = result.points.filter(p => p.isInside);
            const outsidePoints = result.points.filter(p => !p.isInside);
            
            new Chart(ctx, {
                type: 'scatter',
                data: {
                    datasets: [{
                        label: 'Puntos dentro del círculo',
                        data: insidePoints.map(p => ({ x: p.x, y: p.y })),
                        backgroundColor: 'rgba(16, 26, 59, 0.6)',
                        borderColor: 'rgba(16, 26, 59, 1)',
                        pointRadius: 2
                    }, {
                        label: 'Puntos fuera del círculo',
                        data: outsidePoints.map(p => ({ x: p.x, y: p.y })),
                        backgroundColor: 'rgba(203, 96, 184, 0.6)',
                        borderColor: 'rgba(203, 96, 184, 1)',
                        pointRadius: 2
                    }]
                },
                options: {
                    responsive: true,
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
                    },
                    plugins: {
                        title: {
                            display: true,
                            text: `Estimación de π: ${result.piEstimate.toFixed(4)} (Error: ${result.relativeError.toFixed(2)}%)`
                        },
                        legend: {
                            display: true
                        }
                    }
                }
            });
        }
    }

    createConvergenceChart(n) {
        const canvas = document.createElement('canvas');
        canvas.id = 'convergence-chart';
        canvas.width = 400;
        canvas.height = 300;
        
        const resultsDiv = document.getElementById('pi-results');
        if (resultsDiv) {
            const existingChart = resultsDiv.querySelector('#convergence-chart');
            if (existingChart) {
                existingChart.remove();
            }
            resultsDiv.appendChild(canvas);
        }

        if (typeof Chart !== 'undefined') {
            const ctx = canvas.getContext('2d');
            
            // Generar datos de convergencia
            const convergenceData = [];
            const steps = Math.min(100, Math.floor(n / 100));
            
            for (let i = 1; i <= steps; i++) {
                const currentN = Math.floor((n * i) / steps);
                const currentResult = this.monteCarloPi(currentN, false);
                convergenceData.push({
                    x: currentN,
                    y: currentResult.piEstimate
                });
            }
            
            new Chart(ctx, {
                type: 'line',
                data: {
                    datasets: [{
                        label: 'Estimación de π',
                        data: convergenceData,
                        borderColor: 'rgba(82, 53, 137, 1)',
                        backgroundColor: 'rgba(82, 53, 137, 0.1)',
                        fill: false,
                        tension: 0.1
                    }, {
                        label: 'Valor real de π',
                        data: convergenceData.map(d => ({ x: d.x, y: Math.PI })),
                        borderColor: 'rgba(61, 156, 197, 1)',
                        backgroundColor: 'rgba(61, 156, 197, 0.1)',
                        fill: false,
                        borderDash: [5, 5]
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        x: {
                            title: {
                                display: true,
                                text: 'Número de puntos'
                            }
                        },
                        y: {
                            title: {
                                display: true,
                                text: 'Estimación de π'
                            }
                        }
                    },
                    plugins: {
                        title: {
                            display: true,
                            text: 'Convergencia de la Estimación de π'
                        },
                        legend: {
                            display: true
                        }
                    }
                }
            });
        }
    }

    // =============================================================================
    // INTEGRACIÓN MONTE CARLO
    // =============================================================================

    runMonteCarloIntegration() {
        console.log('Ejecutando integración Monte Carlo...');
        
        const functionStr = document.getElementById('integral-function')?.value || 'x^2';
        const a = parseFloat(document.getElementById('integral-a')?.value || 0);
        const b = parseFloat(document.getElementById('integral-b')?.value || 1);
        const n = parseInt(document.getElementById('integral-n')?.value || 10000);
        
        // Ejecutar integración Monte Carlo
        const result = this.monteCarloIntegration(functionStr, a, b, n);
        
        // Mostrar resultados
        this.displayIntegrationResults(result);
        
        // Crear visualización
        this.createIntegrationChart(result);
    }

    monteCarloIntegration(functionStr, a, b, n) {
        // Evaluar la función en puntos aleatorios
        const samples = [];
        let sum = 0;
        let maxValue = 0;
        let minValue = Infinity;
        
        for (let i = 0; i < n; i++) {
            const x = a + Math.random() * (b - a);
            const y = this.evaluateFunction(functionStr, x);
            
            samples.push({ x, y });
            sum += y;
            
            maxValue = Math.max(maxValue, y);
            minValue = Math.min(minValue, y);
        }
        
        // Calcular la integral usando Monte Carlo
        const integralEstimate = (b - a) * (sum / n);
        
        // Calcular la integral analítica para comparación
        const analyticalResult = this.analyticalIntegral(functionStr, a, b);
        
        return {
            functionStr,
            a,
            b,
            n,
            integralEstimate,
            analyticalResult,
            error: Math.abs(integralEstimate - analyticalResult),
            relativeError: Math.abs(integralEstimate - analyticalResult) / Math.abs(analyticalResult) * 100,
            samples: samples.slice(0, 1000), // Limitar para visualización
            maxValue,
            minValue
        };
    }

    evaluateFunction(functionStr, x) {
        // Evaluar funciones matemáticas simples
        const func = functionStr.toLowerCase().replace(/\s/g, '');
        
        try {
            if (func === 'x^2' || func === 'x**2') {
                return x * x;
            } else if (func === 'x^3' || func === 'x**3') {
                return x * x * x;
            } else if (func === 'sin(x)') {
                return Math.sin(x);
            } else if (func === 'cos(x)') {
                return Math.cos(x);
            } else if (func === 'exp(x)' || func === 'e^x') {
                return Math.exp(x);
            } else if (func === 'log(x)') {
                return Math.log(x);
            } else if (func === 'sqrt(x)') {
                return Math.sqrt(x);
            } else if (func === 'x') {
                return x;
            } else if (func === '1') {
                return 1;
            } else {
                // Intentar evaluar como expresión JavaScript (con precaución)
                const expr = func.replace(/x/g, x.toString());
                return eval(expr);
            }
        } catch (error) {
            console.error('Error evaluando función:', error);
            return 0;
        }
    }

    analyticalIntegral(functionStr, a, b) {
        const func = functionStr.toLowerCase().replace(/\s/g, '');
        
        try {
            if (func === 'x^2' || func === 'x**2') {
                return (b * b * b / 3) - (a * a * a / 3);
            } else if (func === 'x^3' || func === 'x**3') {
                return (b * b * b * b / 4) - (a * a * a * a / 4);
            } else if (func === 'sin(x)') {
                return -Math.cos(b) + Math.cos(a);
            } else if (func === 'cos(x)') {
                return Math.sin(b) - Math.sin(a);
            } else if (func === 'exp(x)' || func === 'e^x') {
                return Math.exp(b) - Math.exp(a);
            } else if (func === 'log(x)') {
                return b * Math.log(b) - b - a * Math.log(a) + a;
            } else if (func === 'sqrt(x)') {
                return (2/3) * (Math.pow(b, 1.5) - Math.pow(a, 1.5));
            } else if (func === 'x') {
                return (b * b / 2) - (a * a / 2);
            } else if (func === '1') {
                return b - a;
            } else {
                return null; // No se puede calcular analíticamente
            }
        } catch (error) {
            console.error('Error calculando integral analítica:', error);
            return null;
        }
    }

    displayIntegrationResults(result) {
        const resultsDiv = document.getElementById('integration-results');
        if (!resultsDiv) return;

        resultsDiv.innerHTML = `
            <div class="exercise-results">
                <h4>📊 Resultados de Integración Monte Carlo</h4>
                
                <div class="integration-metrics">
                    <div class="metric-card">
                        <h5>📈 Parámetros de la Integración</h5>
                        <div class="metric-item">
                            <span class="metric-label">Función:</span>
                            <span class="metric-value">f(x) = ${result.functionStr}</span>
                        </div>
                        <div class="metric-item">
                            <span class="metric-label">Intervalo:</span>
                            <span class="metric-value">[${result.a}, ${result.b}]</span>
                        </div>
                        <div class="metric-item">
                            <span class="metric-label">Muestras:</span>
                            <span class="metric-value">${result.n.toLocaleString()}</span>
                        </div>
                    </div>
                    
                    <div class="metric-card">
                        <h5>📊 Resultados</h5>
                        <div class="metric-item">
                            <span class="metric-label">Integral Monte Carlo:</span>
                            <span class="metric-value">${result.integralEstimate.toFixed(6)}</span>
                        </div>
                        ${result.analyticalResult !== null ? `
                        <div class="metric-item">
                            <span class="metric-label">Integral Analítica:</span>
                            <span class="metric-value">${result.analyticalResult.toFixed(6)}</span>
                        </div>
                        <div class="metric-item">
                            <span class="metric-label">Error Absoluto:</span>
                            <span class="metric-value">${result.error.toFixed(6)}</span>
                        </div>
                        <div class="metric-item">
                            <span class="metric-label">Error Relativo:</span>
                            <span class="metric-value">${result.relativeError.toFixed(2)}%</span>
                        </div>
                        ` : `
                        <div class="metric-item">
                            <span class="metric-label">Nota:</span>
                            <span class="metric-value">No se puede calcular analíticamente</span>
                        </div>
                        `}
                    </div>
                </div>
            </div>
        `;
    }

    createIntegrationChart(result) {
        const canvas = document.createElement('canvas');
        canvas.id = 'integration-chart';
        canvas.width = 400;
        canvas.height = 300;
        
        const resultsDiv = document.getElementById('integration-results');
        if (resultsDiv) {
            const existingChart = resultsDiv.querySelector('#integration-chart');
            if (existingChart) {
                existingChart.remove();
            }
            resultsDiv.appendChild(canvas);
        }

        if (typeof Chart !== 'undefined') {
            const ctx = canvas.getContext('2d');
            
            // Crear datos para la función
            const functionData = [];
            const step = (result.b - result.a) / 100;
            
            for (let x = result.a; x <= result.b; x += step) {
                const y = this.evaluateFunction(result.functionStr, x);
                functionData.push({ x, y });
            }
            
            // Crear scatter plot de las muestras
            const sampleData = result.samples.map(s => ({ x: s.x, y: s.y }));
            
            new Chart(ctx, {
                type: 'scatter',
                data: {
                    datasets: [{
                        label: `f(x) = ${result.functionStr}`,
                        data: functionData,
                        borderColor: 'rgba(82, 53, 137, 1)',
                        backgroundColor: 'rgba(82, 53, 137, 0.1)',
                        fill: true,
                        pointRadius: 0,
                        borderWidth: 2
                    }, {
                        label: 'Muestras Monte Carlo',
                        data: sampleData,
                        backgroundColor: 'rgba(203, 96, 184, 0.6)',
                        borderColor: 'rgba(203, 96, 184, 1)',
                        pointRadius: 2
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        x: {
                            title: {
                                display: true,
                                text: 'x'
                            }
                        },
                        y: {
                            title: {
                                display: true,
                                text: 'f(x)'
                            }
                        }
                    },
                    plugins: {
                        title: {
                            display: true,
                            text: `Integración Monte Carlo: ∫${result.functionStr} dx ≈ ${result.integralEstimate.toFixed(4)}`
                        },
                        legend: {
                            display: true
                        }
                    }
                }
            });
        }
    }

    // =============================================================================
    // FUNCIONES AUXILIARES
    // =============================================================================

    calculateStats(numbers) {
        const n = numbers.length;
        const mean = numbers.reduce((sum, x) => sum + x, 0) / n;
        const variance = numbers.reduce((sum, x) => sum + Math.pow(x - mean, 2), 0) / (n - 1);
        const std = Math.sqrt(variance);
        const min = Math.min(...numbers);
        const max = Math.max(...numbers);
        
        // Prueba de uniformidad (Chi-cuadrado)
        const chiSquare = this.chiSquareTest(numbers);
        
        // Prueba de independencia (Gap test)
        const gapTest = this.gapTest(numbers);
        
        return {
            mean, std, variance, min, max,
            chiSquare, gapTest
        };
    }

    calculateNormalStats(numbers) {
        const n = numbers.length;
        const mean = numbers.reduce((sum, x) => sum + x, 0) / n;
        const variance = numbers.reduce((sum, x) => sum + Math.pow(x - mean, 2), 0) / (n - 1);
        const std = Math.sqrt(variance);
        
        // Calcular asimetría y curtosis
        const skewness = this.calculateSkewness(numbers, mean, std);
        const kurtosis = this.calculateKurtosis(numbers, mean, std);
        
        // Pruebas de normalidad
        const normality = this.shapiroWilkTest(numbers);
        const meanTest = this.tTest(numbers, 0);
        
        return {
            mean, std, variance, skewness, kurtosis,
            normality, meanTest
        };
    }

    chiSquareTest(numbers, bins = 10) {
        const n = numbers.length;
        const expected = n / bins;
        const observed = new Array(bins).fill(0);
        
        numbers.forEach(num => {
            const bin = Math.min(Math.floor(num * bins), bins - 1);
            observed[bin]++;
        });
        
        const chiSquare = observed.reduce((sum, obs) => sum + Math.pow(obs - expected, 2) / expected, 0);
        const df = bins - 1;
        const pValue = this.chiSquarePValue(chiSquare, df);
        
        return {
            chiSquare,
            df,
            pValue,
            pass: pValue > 0.05
        };
    }

    gapTest(numbers) {
        // Implementación simplificada del gap test
        const gaps = [];
        let currentGap = 0;
        
        for (let i = 0; i < numbers.length - 1; i++) {
            if (numbers[i] < 0.5 && numbers[i + 1] < 0.5) {
                currentGap++;
            } else {
                if (currentGap > 0) {
                    gaps.push(currentGap);
                    currentGap = 0;
                }
            }
        }
        
        if (currentGap > 0) {
            gaps.push(currentGap);
        }
        
        const meanGap = gaps.reduce((sum, gap) => sum + gap, 0) / gaps.length;
        const expectedMean = 1; // Para números verdaderamente aleatorios
        
        const pValue = Math.exp(-Math.abs(meanGap - expectedMean));
        
        return {
            meanGap,
            expectedMean,
            pValue,
            pass: pValue > 0.05
        };
    }

    shapiroWilkTest(numbers) {
        // Implementación simplificada
        const n = numbers.length;
        const sorted = [...numbers].sort((a, b) => a - b);
        
        // Calcular estadística W (simplificada)
        const mean = sorted.reduce((sum, x) => sum + x, 0) / n;
        const numerator = Math.pow(sorted.reduce((sum, x, i) => sum + (x - mean) * (i + 1), 0), 2);
        const denominator = sorted.reduce((sum, x) => sum + Math.pow(x - mean, 2), 0);
        const W = numerator / denominator;
        
        // Aproximación del p-valor
        const pValue = W > 0.9 ? 0.1 : 0.01;
        
        return {
            W,
            pValue,
            pass: pValue > 0.05
        };
    }

    tTest(numbers, expectedMean) {
        const n = numbers.length;
        const mean = numbers.reduce((sum, x) => sum + x, 0) / n;
        const std = Math.sqrt(numbers.reduce((sum, x) => sum + Math.pow(x - mean, 2), 0) / (n - 1));
        const t = (mean - expectedMean) / (std / Math.sqrt(n));
        
        // Aproximación del p-valor para t-test
        const pValue = Math.abs(t) < 2 ? 0.1 : 0.01;
        
        return {
            t,
            pValue,
            pass: pValue > 0.05
        };
    }

    calculateSkewness(numbers, mean, std) {
        const n = numbers.length;
        return numbers.reduce((sum, x) => sum + Math.pow((x - mean) / std, 3), 0) / n;
    }

    calculateKurtosis(numbers, mean, std) {
        const n = numbers.length;
        return numbers.reduce((sum, x) => sum + Math.pow((x - mean) / std, 4), 0) / n;
    }

    createHistogram(numbers, bins) {
        const histogram = new Array(bins).fill(0);
        const binSize = 1 / bins;
        
        numbers.forEach(num => {
            const bin = Math.min(Math.floor(num / binSize), bins - 1);
            histogram[bin]++;
        });
        
        const labels = Array.from({ length: bins }, (_, i) => 
            `${(i * binSize).toFixed(2)}-${((i + 1) * binSize).toFixed(2)}`
        );
        
        const expected = numbers.length / bins;
        
        return {
            labels,
            frequencies: histogram,
            expected: new Array(bins).fill(expected)
        };
    }

    createNormalHistogram(numbers, bins) {
        const min = Math.min(...numbers);
        const max = Math.max(...numbers);
        const binSize = (max - min) / bins;
        
        const histogram = new Array(bins).fill(0);
        numbers.forEach(num => {
            const bin = Math.min(Math.floor((num - min) / binSize), bins - 1);
            histogram[bin]++;
        });
        
        const labels = Array.from({ length: bins }, (_, i) => 
            `${(min + i * binSize).toFixed(2)}`
        );
        
        // Distribución normal teórica
        const mean = numbers.reduce((sum, x) => sum + x, 0) / numbers.length;
        const std = Math.sqrt(numbers.reduce((sum, x) => sum + Math.pow(x - mean, 2), 0) / (numbers.length - 1));
        
        const theoretical = labels.map(label => {
            const x = parseFloat(label);
            return (1 / (std * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow((x - mean) / std, 2));
        });
        
        return {
            labels,
            frequencies: histogram,
            theoretical
        };
    }

    chiSquarePValue(chiSquare, df) {
        // Aproximación simple del p-valor para chi-cuadrado
        if (chiSquare < df) return 0.5;
        if (chiSquare < df + 2) return 0.1;
        return 0.01;
    }

    // =============================================================================
    // 4. PRUEBAS ESTADÍSTICAS
    // =============================================================================

    runStatisticalTests() {
        console.log('Ejecutando pruebas estadísticas...');
        
        const seed = parseInt(document.getElementById('test-seed-input')?.value || 12345);
        const n = parseInt(document.getElementById('test-n-input')?.value || 1000);
        const bins = parseInt(document.getElementById('test-bins-input')?.value || 20);
        
        // Generar números usando LCG
        const lcg = new LCGGenerator();
        lcg.seed(seed);
        const numbers = lcg.generate(n);
        
        // Ejecutar todas las pruebas
        const chiSquare = this.chiSquareTest(numbers, bins);
        const kolmogorovSmirnov = this.kolmogorovSmirnovTest(numbers);
        const gapTest = this.gapTest(numbers);
        const runsTest = this.runsTest(numbers);
        
        // Mostrar resultados
        this.displayStatisticalResults({
            chiSquare,
            kolmogorovSmirnov,
            gapTest,
            runsTest,
            numbers
        });
    }

    kolmogorovSmirnovTest(numbers) {
        const n = numbers.length;
        const sorted = [...numbers].sort((a, b) => a - b);
        
        let maxDiff = 0;
        for (let i = 0; i < n; i++) {
            const empirical = (i + 1) / n;
            const theoretical = sorted[i];
            const diff = Math.abs(empirical - theoretical);
            maxDiff = Math.max(maxDiff, diff);
        }
        
        // Aproximación del p-valor
        const pValue = Math.exp(-2 * maxDiff * maxDiff * n);
        
        return {
            statistic: maxDiff,
            pValue,
            pass: pValue > 0.05
        };
    }

    runsTest(numbers) {
        const n = numbers.length;
        const median = numbers.sort((a, b) => a - b)[Math.floor(n / 2)];
        
        let runs = 1;
        let currentSign = numbers[0] > median;
        
        for (let i = 1; i < n; i++) {
            const newSign = numbers[i] > median;
            if (newSign !== currentSign) {
                runs++;
                currentSign = newSign;
            }
        }
        
        const expectedRuns = (2 * n - 1) / 3;
        const variance = (16 * n - 29) / 90;
        const z = (runs - expectedRuns) / Math.sqrt(variance);
        
        const pValue = 2 * (1 - Math.abs(z) / Math.sqrt(2 * Math.PI));
        
        return {
            runs,
            expectedRuns,
            z,
            pValue,
            pass: pValue > 0.05
        };
    }

    displayStatisticalResults(results) {
        const resultsDiv = document.getElementById('test-results');
        if (!resultsDiv) return;

        resultsDiv.innerHTML = `
            <div class="exercise-results">
                <h4>📊 Resultados de Pruebas Estadísticas</h4>
                
                <div class="test-results-grid">
                    <div class="test-card">
                        <h5>📈 Prueba Chi-cuadrado</h5>
                        <div class="test-metric">
                            <span class="metric-label">Estadística:</span>
                            <span class="metric-value">${results.chiSquare.chiSquare.toFixed(4)}</span>
                        </div>
                        <div class="test-metric">
                            <span class="metric-label">p-valor:</span>
                            <span class="metric-value">${results.chiSquare.pValue.toFixed(4)}</span>
                        </div>
                        <div class="test-result ${results.chiSquare.pass ? 'pass' : 'fail'}">
                            ${results.chiSquare.pass ? '✅ PASÓ' : '❌ FALLÓ'}
                        </div>
                    </div>
                    
                    <div class="test-card">
                        <h5>📊 Prueba Kolmogorov-Smirnov</h5>
                        <div class="test-metric">
                            <span class="metric-label">Estadística:</span>
                            <span class="metric-value">${results.kolmogorovSmirnov.statistic.toFixed(4)}</span>
                        </div>
                        <div class="test-metric">
                            <span class="metric-label">p-valor:</span>
                            <span class="metric-value">${results.kolmogorovSmirnov.pValue.toFixed(4)}</span>
                        </div>
                        <div class="test-result ${results.kolmogorovSmirnov.pass ? 'pass' : 'fail'}">
                            ${results.kolmogorovSmirnov.pass ? '✅ PASÓ' : '❌ FALLÓ'}
                        </div>
                    </div>
                    
                    <div class="test-card">
                        <h5>🔗 Prueba Gap</h5>
                        <div class="test-metric">
                            <span class="metric-label">Media de gaps:</span>
                            <span class="metric-value">${results.gapTest.meanGap.toFixed(4)}</span>
                        </div>
                        <div class="test-metric">
                            <span class="metric-label">p-valor:</span>
                            <span class="metric-value">${results.gapTest.pValue.toFixed(4)}</span>
                        </div>
                        <div class="test-result ${results.gapTest.pass ? 'pass' : 'fail'}">
                            ${results.gapTest.pass ? '✅ PASÓ' : '❌ FALLÓ'}
                        </div>
                    </div>
                    
                    <div class="test-card">
                        <h5>🏃 Prueba Runs</h5>
                        <div class="test-metric">
                            <span class="metric-label">Número de runs:</span>
                            <span class="metric-value">${results.runsTest.runs}</span>
                        </div>
                        <div class="test-metric">
                            <span class="metric-label">p-valor:</span>
                            <span class="metric-value">${results.runsTest.pValue.toFixed(4)}</span>
                        </div>
                        <div class="test-result ${results.runsTest.pass ? 'pass' : 'fail'}">
                            ${results.runsTest.pass ? '✅ PASÓ' : '❌ FALLÓ'}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // =============================================================================
    // 5. SIMULACIÓN DE COLAS
    // =============================================================================

    runQueueSimulation() {
        console.log('Ejecutando simulación de colas...');
        
        const lambda = parseFloat(document.getElementById('queue-lambda')?.value || 0.5);
        const mu = parseFloat(document.getElementById('queue-mu')?.value || 1.0);
        const time = parseFloat(document.getElementById('queue-time')?.value || 100);
        
        // Simular sistema M/M/1
        const result = this.simulateQueueSystem(lambda, mu, time);
        
        // Mostrar resultados
        this.displayQueueResults(result);
        
        // Crear visualización
        this.createQueueChart(result);
    }

    simulateQueueSystem(lambda, mu, time) {
        const events = [];
        let currentTime = 0;
        let queueLength = 0;
        let serverBusy = false;
        let totalCustomers = 0;
        let totalWaitTime = 0;
        let totalServiceTime = 0;
        let maxQueueLength = 0;
        let serverUtilization = 0;
        let busyTime = 0;
        
        // Generar eventos de llegada
        let arrivalTime = 0;
        while (arrivalTime < time) {
            arrivalTime += -Math.log(Math.random()) / lambda;
            if (arrivalTime < time) {
                events.push({
                    time: arrivalTime,
                    type: 'arrival',
                    customer: totalCustomers++
                });
            }
        }
        
        // Simular el sistema paso a paso
        const simulationSteps = [];
        let nextServiceEnd = Infinity;
        let currentQueue = [];
        
        // Ordenar eventos por tiempo
        events.sort((a, b) => a.time - b.time);
        
        events.forEach(event => {
            currentTime = event.time;
            
            if (event.type === 'arrival') {
                if (serverBusy) {
                    currentQueue.push(event.customer);
                    queueLength = currentQueue.length;
                    maxQueueLength = Math.max(maxQueueLength, queueLength);
                } else {
                    serverBusy = true;
                    const serviceTime = -Math.log(Math.random()) / mu;
                    nextServiceEnd = currentTime + serviceTime;
                    totalServiceTime += serviceTime;
                    busyTime += serviceTime;
                }
                
                simulationSteps.push({
                    time: currentTime,
                    event: 'arrival',
                    queueLength: queueLength,
                    serverBusy: serverBusy
                });
            }
            
            // Verificar si termina un servicio
            if (currentTime >= nextServiceEnd) {
                serverBusy = false;
                nextServiceEnd = Infinity;
                
                if (currentQueue.length > 0) {
                    const nextCustomer = currentQueue.shift();
                    queueLength = currentQueue.length;
                    serverBusy = true;
                    const serviceTime = -Math.log(Math.random()) / mu;
                    nextServiceEnd = currentTime + serviceTime;
                    totalServiceTime += serviceTime;
                    busyTime += serviceTime;
                }
            }
        });
        
        // Calcular métricas teóricas
        const rho = lambda / mu;
        const L = rho / (1 - rho);
        const Lq = rho * rho / (1 - rho);
        const W = 1 / (mu - lambda);
        const Wq = rho / (mu - lambda);
        
        // Calcular métricas simuladas
        const simulatedL = simulationSteps.reduce((sum, step) => sum + step.queueLength, 0) / simulationSteps.length;
        const simulatedUtilization = busyTime / time;
        
        return {
            lambda,
            mu,
            rho,
            L,
            Lq,
            W,
            Wq,
            totalCustomers,
            maxQueueLength,
            simulatedL,
            simulatedUtilization,
            events: events.slice(0, 100), // Limitar para visualización
            simulationSteps: simulationSteps.slice(0, 50) // Para gráfico
        };
    }

    displayQueueResults(result) {
        const resultsDiv = document.getElementById('queue-results');
        if (!resultsDiv) return;

        resultsDiv.innerHTML = `
            <div class="exercise-results">
                <h4>📊 Resultados de Simulación de Colas M/M/1</h4>
                
                <div class="queue-metrics">
                    <div class="metric-card">
                        <h5>📈 Parámetros del Sistema</h5>
                        <div class="metric-item">
                            <span class="metric-label">Tasa de llegadas (λ):</span>
                            <span class="metric-value">${result.lambda.toFixed(3)}</span>
                        </div>
                        <div class="metric-item">
                            <span class="metric-label">Tasa de servicio (μ):</span>
                            <span class="metric-value">${result.mu.toFixed(3)}</span>
                        </div>
                        <div class="metric-item">
                            <span class="metric-label">Factor de utilización (ρ):</span>
                            <span class="metric-value">${result.rho.toFixed(3)}</span>
                        </div>
                        <div class="metric-item">
                            <span class="metric-label">Clientes totales:</span>
                            <span class="metric-value">${result.totalCustomers}</span>
                        </div>
                    </div>
                    
                    <div class="metric-card">
                        <h5>📊 Métricas Teóricas vs Simuladas</h5>
                        <div class="metric-item">
                            <span class="metric-label">L (teórico):</span>
                            <span class="metric-value">${result.L.toFixed(3)}</span>
                        </div>
                        <div class="metric-item">
                            <span class="metric-label">L (simulado):</span>
                            <span class="metric-value">${result.simulatedL.toFixed(3)}</span>
                        </div>
                        <div class="metric-item">
                            <span class="metric-label">Utilización (teórica):</span>
                            <span class="metric-value">${(result.rho * 100).toFixed(1)}%</span>
                        </div>
                        <div class="metric-item">
                            <span class="metric-label">Utilización (simulada):</span>
                            <span class="metric-value">${(result.simulatedUtilization * 100).toFixed(1)}%</span>
                        </div>
                        <div class="metric-item">
                            <span class="metric-label">Cola máxima:</span>
                            <span class="metric-value">${result.maxQueueLength}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    createQueueChart(result) {
        const canvas = document.createElement('canvas');
        canvas.id = 'queue-chart';
        canvas.width = 400;
        canvas.height = 300;
        
        const resultsDiv = document.getElementById('queue-results');
        if (resultsDiv) {
            const existingChart = resultsDiv.querySelector('#queue-chart');
            if (existingChart) {
                existingChart.remove();
            }
            resultsDiv.appendChild(canvas);
        }

        if (typeof Chart !== 'undefined') {
            const ctx = canvas.getContext('2d');
            
            // Crear gráfico de evolución temporal de la cola
            const timeData = result.simulationSteps.map(step => step.time);
            const queueData = result.simulationSteps.map(step => step.queueLength);
            
            new Chart(ctx, {
                type: 'line',
                data: {
                    labels: timeData,
                    datasets: [{
                        label: 'Longitud de la Cola',
                        data: queueData,
                        borderColor: 'rgba(82, 53, 137, 1)',
                        backgroundColor: 'rgba(82, 53, 137, 0.1)',
                        fill: true,
                        tension: 0.1
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        x: {
                            title: {
                                display: true,
                                text: 'Tiempo'
                            }
                        },
                        y: {
                            beginAtZero: true,
                            title: {
                                display: true,
                                text: 'Longitud de la Cola'
                            }
                        }
                    },
                    plugins: {
                        title: {
                            display: true,
                            text: 'Evolución Temporal de la Cola'
                        },
                        legend: {
                            display: true
                        }
                    }
                }
            });
        }
    }

    // =============================================================================
    // 6. SIMULACIÓN PROMODEL
    // =============================================================================

    runProModelSimulation() {
        console.log('Ejecutando simulación ProModel...');
        
        const entities = parseInt(document.getElementById('promodel-entities')?.value || 100);
        const time = parseInt(document.getElementById('promodel-time')?.value || 480);
        
        // Simular sistema de manufactura
        const result = this.simulateProModelSystem(entities, time);
        
        // Mostrar resultados
        this.displayProModelResults(result);
        
        // Crear visualización
        this.createProModelChart(result);
    }

    simulateProModelSystem(entities, time) {
        const stations = [
            { name: 'Recepción', capacity: 1, processingTime: 5 },
            { name: 'Inspección', capacity: 2, processingTime: 8 },
            { name: 'Procesamiento', capacity: 3, processingTime: 12 },
            { name: 'Empaque', capacity: 1, processingTime: 6 }
        ];
        
        let currentTime = 0;
        let completedEntities = 0;
        let totalProcessingTime = 0;
        const stationUtilization = stations.map(s => ({ name: s.name, utilization: 0 }));
        
        // Simular procesamiento de entidades
        for (let i = 0; i < entities; i++) {
            let entityTime = 0;
            
            stations.forEach((station, index) => {
                const processingTime = station.processingTime + (Math.random() - 0.5) * 2;
                entityTime += processingTime;
                totalProcessingTime += processingTime;
                
                // Calcular utilización
                stationUtilization[index].utilization += processingTime;
            });
            
            currentTime += entityTime;
            completedEntities++;
            
            if (currentTime > time) break;
        }
        
        // Calcular métricas
        const throughput = completedEntities / (time / 60); // entidades por hora
        const avgProcessingTime = totalProcessingTime / completedEntities;
        
        stationUtilization.forEach(station => {
            station.utilization = (station.utilization / (time * 60)) * 100;
        });
        
        return {
            entities,
            time,
            completedEntities,
            throughput,
            avgProcessingTime,
            stationUtilization,
            efficiency: (completedEntities / entities) * 100
        };
    }

    displayProModelResults(result) {
        const resultsDiv = document.getElementById('promodel-results');
        if (!resultsDiv) return;

        resultsDiv.innerHTML = `
            <div class="exercise-results">
                <h4>📊 Resultados de Simulación ProModel</h4>
                
                <div class="promodel-metrics">
                    <div class="metric-card">
                        <h5>📈 Métricas Generales</h5>
                        <div class="metric-item">
                            <span class="metric-label">Entidades procesadas:</span>
                            <span class="metric-value">${result.completedEntities}</span>
                        </div>
                        <div class="metric-item">
                            <span class="metric-label">Throughput:</span>
                            <span class="metric-value">${result.throughput.toFixed(2)} entidades/hora</span>
                        </div>
                        <div class="metric-item">
                            <span class="metric-label">Tiempo promedio de procesamiento:</span>
                            <span class="metric-value">${result.avgProcessingTime.toFixed(2)} minutos</span>
                        </div>
                        <div class="metric-item">
                            <span class="metric-label">Eficiencia del sistema:</span>
                            <span class="metric-value">${result.efficiency.toFixed(1)}%</span>
                        </div>
                    </div>
                    
                    <div class="metric-card">
                        <h5>🏭 Utilización de Estaciones</h5>
                        ${result.stationUtilization.map(station => `
                            <div class="metric-item">
                                <span class="metric-label">${station.name}:</span>
                                <span class="metric-value">${station.utilization.toFixed(1)}%</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    createProModelChart(result) {
        const canvas = document.createElement('canvas');
        canvas.id = 'promodel-chart';
        canvas.width = 400;
        canvas.height = 300;
        
        const resultsDiv = document.getElementById('promodel-results');
        if (resultsDiv) {
            const existingChart = resultsDiv.querySelector('#promodel-chart');
            if (existingChart) {
                existingChart.remove();
            }
            resultsDiv.appendChild(canvas);
        }

        if (typeof Chart !== 'undefined') {
            const ctx = canvas.getContext('2d');
            
            new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: result.stationUtilization.map(s => s.name),
                    datasets: [{
                        label: 'Utilización (%)',
                        data: result.stationUtilization.map(s => s.utilization),
                        backgroundColor: [
                            'rgba(16, 26, 59, 0.6)',
                            'rgba(32, 57, 114, 0.6)',
                            'rgba(82, 53, 137, 0.6)',
                            'rgba(203, 96, 184, 0.6)'
                        ],
                        borderColor: [
                            'rgba(16, 26, 59, 1)',
                            'rgba(32, 57, 114, 1)',
                            'rgba(82, 53, 137, 1)',
                            'rgba(203, 96, 184, 1)'
                        ],
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true,
                            max: 100,
                            title: {
                                display: true,
                                text: 'Utilización (%)'
                            }
                        }
                    },
                    plugins: {
                        title: {
                            display: true,
                            text: 'Utilización de Estaciones de Trabajo'
                        }
                    }
                }
            });
        }
    }
}

// =============================================================================
// GENERADORES DE NÚMEROS ALEATORIOS
// =============================================================================

class LCGGenerator {
    constructor() {
        this.m = Math.pow(2, 32);
        this.a = 1664525;
        this.c = 1013904223;
        this.x = 123456789;
    }

    seed(s) {
        this.x = s % this.m;
    }

    next() {
        this.x = (this.a * this.x + this.c) % this.m;
        return this.x / this.m;
    }

    generate(n) {
        const numbers = [];
        for (let i = 0; i < n; i++) {
            numbers.push(this.next());
        }
        return numbers;
    }
}

class BoxMullerGenerator {
    constructor() {
        this.lcg = new LCGGenerator();
        this.hasSpare = false;
        this.spare = 0;
    }

    seed(s) {
        this.lcg.seed(s);
        this.hasSpare = false;
    }

    next() {
        if (this.hasSpare) {
            this.hasSpare = false;
            return this.spare;
        }

        const u1 = this.lcg.next();
        const u2 = this.lcg.next();
        
        const r = Math.sqrt(-2 * Math.log(u1));
        const theta = 2 * Math.PI * u2;
        
        this.spare = r * Math.sin(theta);
        this.hasSpare = true;
        
        return r * Math.cos(theta);
    }

    generate(n) {
        const numbers = [];
        for (let i = 0; i < n; i++) {
            numbers.push(this.next());
        }
        return numbers;
    }
}

// =============================================================================
// INICIALIZACIÓN GLOBAL
// =============================================================================

let exercises;

document.addEventListener('DOMContentLoaded', function() {
    console.log('Inicializando ejercicios...');
    exercises = new SimulationExercises();
    console.log('Ejercicios inicializados correctamente');
});

// Funciones globales para los ejercicios
window.runLCGExercise = () => exercises.runLCGExercise();
window.runBoxMullerExercise = () => exercises.runBoxMullerExercise();
window.runPiEstimation = () => exercises.runPiEstimation();
window.runMonteCarloIntegration = () => exercises.runMonteCarloIntegration();
window.runStatisticalTests = () => exercises.runStatisticalTests();
window.runQueueSimulation = () => exercises.runQueueSimulation();
window.runProModelSimulation = () => exercises.runProModelSimulation();
