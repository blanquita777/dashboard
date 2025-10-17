// =============================================================================
// CONTENIDO DE TEMAS - NOTEBOOK DE ESTADÍSTICA COMPUTACIONAL
// Cada tema contiene: contexto, teoría, ejercicios, código y recursos
// =============================================================================

const topics = {
    'introduccion': {
        title: 'Introducción a la Simulación',
        icon: 'fas fa-play-circle',
        description: 'Fundamentos de la simulación computacional y su aplicación en estadística',
        
        content: {
            context: {
                title: '🎯 Contexto y Objetivos',
                content: `
                    <div class="context-section">
                        <h4>¿Qué es la Simulación Computacional?</h4>
                        <p>La simulación computacional es una técnica que permite modelar y analizar sistemas complejos mediante la generación de datos sintéticos que representan el comportamiento de fenómenos reales.</p>
                        
                        <div class="key-concepts">
                            <h5>Conceptos Clave:</h5>
                            <ul>
                                <li><strong>Modelo:</strong> Representación simplificada de un sistema real</li>
                                <li><strong>Simulación:</strong> Ejecución del modelo para obtener resultados</li>
                                <li><strong>Validación:</strong> Verificación de que el modelo representa correctamente el sistema</li>
                                <li><strong>Análisis:</strong> Interpretación de los resultados obtenidos</li>
                            </ul>
                        </div>
                        
                        <div class="applications">
                            <h5>Aplicaciones en Estadística:</h5>
                            <ul>
                                <li>Generación de números aleatorios</li>
                                <li>Métodos Monte Carlo</li>
                                <li>Bootstrap y remuestreo</li>
                                <li>Simulación de distribuciones</li>
                                <li>Análisis de sistemas de colas</li>
                            </ul>
                        </div>
                    </div>
                `
            },
            
            theory: {
                title: '📚 Fundamentos Teóricos',
                content: `
                    <div class="theory-section">
                        <h4>Tipos de Simulación</h4>
                        
                        <div class="simulation-types">
                            <div class="type-card">
                                <h5><i class="fas fa-dice"></i> Simulación Monte Carlo</h5>
                                <p>Utiliza muestreo aleatorio para resolver problemas matemáticos. Se basa en la ley de los grandes números.</p>
                                <div class="formula">
                                    <code>π ≈ 4 × (puntos_dentro_círculo / total_puntos)</code>
                                </div>
                            </div>
                            
                            <div class="type-card">
                                <h5><i class="fas fa-clock"></i> Simulación de Eventos Discretos</h5>
                                <p>Modela sistemas donde los eventos ocurren en momentos específicos en el tiempo.</p>
                                <div class="example">
                                    <strong>Ejemplo:</strong> Sistema de colas, líneas de producción
                                </div>
                            </div>
                            
                            <div class="type-card">
                                <h5><i class="fas fa-chart-line"></i> Simulación Continua</h5>
                                <p>Modela sistemas donde las variables cambian continuamente en el tiempo.</p>
                                <div class="example">
                                    <strong>Ejemplo:</strong> Modelos de difusión, flujos de fluidos
                                </div>
                            </div>
                        </div>
                        
                        <h4>Ventajas de la Simulación</h4>
                        <div class="advantages">
                            <div class="advantage-item">
                                <i class="fas fa-check-circle"></i>
                                <span>Permite experimentar sin afectar sistemas reales</span>
                            </div>
                            <div class="advantage-item">
                                <i class="fas fa-check-circle"></i>
                                <span>Control total sobre las condiciones experimentales</span>
                            </div>
                            <div class="advantage-item">
                                <i class="fas fa-check-circle"></i>
                                <span>Reproducibilidad de resultados</span>
                            </div>
                            <div class="advantage-item">
                                <i class="fas fa-check-circle"></i>
                                <span>Análisis de escenarios "qué pasaría si"</span>
                            </div>
                        </div>
                    </div>
                `
            },
            
            exercise: {
                title: '💻 Ejercicio Práctico: Estimación de π',
                content: `
                    <div class="exercise-section">
                        <h4>Problema</h4>
                        <p>Estima el valor de π usando el método Monte Carlo. Lanza puntos aleatorios en un cuadrado unitario y cuenta cuántos caen dentro del círculo unitario.</p>
                        
                        <div class="exercise-theory">
                            <h5>📐 Fundamentos Matemáticos</h5>
                            <p>El área de un círculo de radio 1 es π, y el área del cuadrado que lo contiene es 4. Por tanto:</p>
                            <div class="formula">
                                <code>π/4 = (puntos dentro del círculo) / (total de puntos)</code>
                            </div>
                            <p>Despejando: <code>π = 4 × (puntos dentro del círculo) / (total de puntos)</code></p>
                        </div>
                        
                        <div class="exercise-controls">
                            <div class="input-group">
                                <label for="pi-points">Número de puntos:</label>
                                <input type="number" id="pi-points" value="10000" min="1000" max="1000000">
                            </div>
                            <div class="input-group">
                                <label for="pi-seed">Semilla (opcional):</label>
                                <input type="number" id="pi-seed" value="12345" min="1">
                            </div>
                            <button onclick="runPiEstimation()" class="btn btn-primary">
                                <i class="fas fa-play"></i> Ejecutar Simulación
                            </button>
                            <button onclick="runMultiplePiSimulations()" class="btn btn-secondary">
                                <i class="fas fa-chart-line"></i> Análisis de Convergencia
                            </button>
                        </div>
                        
                        <div class="exercise-results" id="pi-results">
                            <div class="result-card">
                                <h5>📊 Resultados de la Simulación</h5>
                                <div id="pi-stats"></div>
                            </div>
                            <div class="convergence-analysis" id="convergence-analysis" style="display: none;">
                                <h5>📈 Análisis de Convergencia</h5>
                                <div id="convergence-stats"></div>
                                <canvas id="convergence-chart" width="400" height="200"></canvas>
                            </div>
                            <canvas id="pi-chart" width="400" height="400"></canvas>
                        </div>
                        
                        <div class="code-explanation">
                            <h5>💻 Explicación del Código</h5>
                            <div class="code-block">
                                <pre><code>function estimatePi(n, seed = null) {
    let insideCircle = 0;
    const points = [];
    
    // Usar semilla si se proporciona
    if (seed) {
        Math.seedrandom(seed);
    }
    
    for (let i = 0; i < n; i++) {
        // Generar punto aleatorio en [-1, 1] x [-1, 1]
        const x = Math.random() * 2 - 1;
        const y = Math.random() * 2 - 1;
        
        // Verificar si está dentro del círculo
        const inside = (x*x + y*y <= 1);
        if (inside) insideCircle++;
        
        points.push({x, y, inside});
    }
    
    // Estimar π
    const piEstimate = 4 * insideCircle / n;
    const error = Math.abs(piEstimate - Math.PI);
    
    return {
        piEstimate,
        error,
        points,
        insideCircle,
        totalPoints: n
    };
}</code></pre>
                            </div>
                            <div class="algorithm-steps">
                                <h6>Pasos del Algoritmo:</h6>
                                <ol>
                                    <li>Generar n puntos aleatorios en el cuadrado [-1,1] × [-1,1]</li>
                                    <li>Para cada punto, verificar si x² + y² ≤ 1</li>
                                    <li>Contar cuántos puntos están dentro del círculo</li>
                                    <li>Calcular π ≈ 4 × (puntos dentro) / (total puntos)</li>
                                    <li>Calcular el error absoluto |π_estimado - π_real|</li>
                                </ol>
                            </div>
                        </div>
                        
                        <div class="exercise-insights">
                            <h5>🔍 Análisis e Interpretación</h5>
                            <div class="insights-grid">
                                <div class="insight-card">
                                    <h6>Precisión</h6>
                                    <p>La precisión mejora con √n. Para 10,000 puntos, esperamos ~2-3 dígitos correctos.</p>
                                </div>
                                <div class="insight-card">
                                    <h6>Convergencia</h6>
                                    <p>El método converge a π con probabilidad 1 según la ley de los grandes números.</p>
                                </div>
                                <div class="insight-card">
                                    <h6>Aplicaciones</h6>
                                    <p>Este método se extiende a integración multidimensional y estimación de áreas complejas.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                `
            },
            
            resources: {
                title: '📖 Recursos Adicionales',
                content: `
                    <div class="resources-section">
                        <div class="resource-cards">
                            <div class="resource-card">
                                <h5><i class="fas fa-file-pdf"></i> Introducción a la Simulación</h5>
                                <p>Documento base con conceptos fundamentales</p>
                                <button onclick="viewPDF('temas/Introduccion.pdf')" class="btn btn-secondary">
                                    <i class="fas fa-eye"></i> Ver PDF
                                </button>
                                <button onclick="downloadPDF('temas/Introduccion.pdf')" class="btn btn-primary">
                                    <i class="fas fa-download"></i> Descargar
                                </button>
                            </div>
                            
                            <div class="resource-card">
                                <h5><i class="fas fa-book"></i> Investigación de Operaciones</h5>
                                <p>Libro de referencia para métodos de simulación</p>
                                <button onclick="viewPDF('temas/investigacic3b3n-de-operaciones-9na-edicic3b3n-hamdy-a-taha-fl.pdf')" class="btn btn-secondary">
                                    <i class="fas fa-eye"></i> Ver PDF
                                </button>
                                <button onclick="downloadPDF('temas/investigacic3b3n-de-operaciones-9na-edicic3b3n-hamdy-a-taha-fl.pdf')" class="btn btn-primary">
                                    <i class="fas fa-download"></i> Descargar
                                </button>
                            </div>
                        </div>
                    </div>
                `
            }
        }
    },
    
    'lcg': {
        title: 'Generador Lineal Congruencial (LCG)',
        icon: 'fas fa-dice',
        description: 'Implementación y análisis del generador lineal congruencial con validación estadística',
        
        content: {
            context: {
                title: '🎯 Contexto y Objetivos',
                content: `
                    <div class="context-section">
                        <h4>¿Qué es el Generador Lineal Congruencial (LCG)?</h4>
                        <p>El LCG es uno de los algoritmos más antiguos y ampliamente utilizados para generar números pseudoaleatorios. Fue propuesto por Lehmer en 1951 y sigue siendo relevante hoy en día.</p>
                        
                        <div class="lcg-advantages">
                            <h5>✅ Ventajas del LCG:</h5>
                            <ul>
                                <li><strong>Simplicidad:</strong> Fácil de implementar y entender</li>
                                <li><strong>Eficiencia:</strong> Muy rápido computacionalmente</li>
                                <li><strong>Reproducibilidad:</strong> Misma semilla produce misma secuencia</li>
                                <li><strong>Período conocido:</strong> Se puede calcular el período máximo</li>
                                <li><strong>Estadísticas buenas:</strong> Pasa muchas pruebas estadísticas</li>
                            </ul>
                        </div>
                        
                        <div class="lcg-applications">
                            <h5>🎯 Aplicaciones del LCG:</h5>
                            <ul>
                                <li>Simulaciones Monte Carlo</li>
                                <li>Generación de muestras aleatorias</li>
                                <li>Algoritmos de optimización estocástica</li>
                                <li>Juegos y entretenimiento</li>
                                <li>Base para otros generadores más complejos</li>
                            </ul>
                        </div>
                    </div>
                `
            },
            
            theory: {
                title: '📚 Algoritmos de Generación',
                content: `
                    <div class="theory-section">
                        <h4>Linear Congruential Generator (LCG)</h4>
                        <p>El LCG es uno de los generadores más antiguos y ampliamente utilizados:</p>
                        
                        <div class="formula-box">
                            <h5>Fórmula del LCG:</h5>
                            <code>X<sub>n+1</sub> = (a × X<sub>n</sub> + c) mod m</code>
                            <p>Donde:</p>
                            <ul>
                                <li><strong>X<sub>n</sub>:</strong> Estado actual</li>
                                <li><strong>a:</strong> Multiplicador</li>
                                <li><strong>c:</strong> Incremento</li>
                                <li><strong>m:</strong> Módulo</li>
                            </ul>
                        </div>
                        
                        <div class="lcg-example">
                            <h5>Ejemplo de Implementación:</h5>
                            <pre><code>class LCG {
    constructor(seed, a, c, m) {
        this.x = seed;
        this.a = a;
        this.c = c;
        this.m = m;
    }
    
    next() {
        this.x = (this.a * this.x + this.c) % this.m;
        return this.x / this.m;
    }
}</code></pre>
                        </div>
                        
                        <h4>Generadores Cuánticos</h4>
                        <p>Utilizan fenómenos cuánticos para generar números verdaderamente aleatorios:</p>
                        <ul>
                            <li>Ruido térmico</li>
                            <li>Decaimiento radioactivo</li>
                            <li>Fotones en divisores de haz</li>
                        </ul>
                    </div>
                `
            },
            
            exercise: {
                title: '💻 Ejercicio: Análisis Comparativo de Generadores',
                content: `
                    <div class="exercise-section">
                        <h4>Problema</h4>
                        <p>Compara diferentes generadores de números aleatorios y analiza sus propiedades estadísticas, uniformidad e independencia.</p>
                        
                        <div class="exercise-theory">
                            <h5>📊 Métricas de Evaluación</h5>
                            <div class="metrics-grid">
                                <div class="metric-card">
                                    <h6>Uniformidad</h6>
                                    <p>Los números deben distribuirse uniformemente en [0,1]</p>
                                </div>
                                <div class="metric-card">
                                    <h6>Independencia</h6>
                                    <p>No debe haber correlación entre números consecutivos</p>
                                </div>
                                <div class="metric-card">
                                    <h6>Período</h6>
                                    <p>La secuencia debe repetirse después de un período largo</p>
                                </div>
                                <div class="metric-card">
                                    <h6>Eficiencia</h6>
                                    <p>Debe generar números rápidamente</p>
                                </div>
                            </div>
                        </div>
                        
                        <div class="exercise-controls">
                            <div class="control-group">
                                <label for="seed-input">🌱 Semilla (Seed):</label>
                                <input type="number" id="seed-input" value="12345" min="1" max="999999999">
                                <small>Valor inicial para el generador</small>
                            </div>
                            
                            <div class="control-group">
                                <label for="n-input">🔢 Cantidad de números:</label>
                                <input type="number" id="n-input" value="1000" min="100" max="10000">
                                <small>Número de valores a generar</small>
                            </div>
                            
                            <div class="control-group">
                                <label for="bins-input">📊 Número de intervalos:</label>
                                <input type="number" id="bins-input" value="20" min="5" max="50">
                                <small>Para el histograma de análisis</small>
                            </div>
                            
                            <button onclick="runLCGExercise()" class="btn btn-primary">
                                <i class="fas fa-play"></i> Generar y Analizar
                            </button>
                        </div>
                        
                        <div id="lcg-results" class="exercise-results">
                            <div class="comparison-grid">
                                <div class="generator-card">
                                    <h5>LCG Estándar</h5>
                                    <div id="lcg-stats"></div>
                                    <canvas id="lcg-chart" width="300" height="200"></canvas>
                                </div>
                                
                                <div class="generator-card">
                                    <h5>Generador Cuántico</h5>
                                    <div id="quantum-stats"></div>
                                    <canvas id="quantum-chart" width="300" height="200"></canvas>
                                </div>
                            </div>
                        </div>
                        
                        <div class="analysis-section">
                            <h5>Análisis de Resultados</h5>
                            <div id="generator-analysis"></div>
                        </div>
                    </div>
                `
            },
            
            resources: {
                title: '📖 Recursos Adicionales',
                content: `
                    <div class="resources-section">
                        <div class="resource-cards">
                            <div class="resource-card">
                                <h5><i class="fas fa-file-pdf"></i> Quantum Random</h5>
                                <p>Documento sobre generadores cuánticos</p>
                                <button onclick="viewPDF('temas/Quantum Random.pdf')" class="btn btn-secondary">
                                    <i class="fas fa-eye"></i> Ver PDF
                                </button>
                                <button onclick="downloadPDF('temas/Quantum Random.pdf')" class="btn btn-primary">
                                    <i class="fas fa-download"></i> Descargar
                                </button>
                            </div>
                            
                            <div class="resource-card">
                                <h5><i class="fas fa-code"></i> Código Python</h5>
                                <p>Implementación del generador normal con GUI</p>
                                <button onclick="viewCode('temas/prueba de huecos-boxmuller + lcg/generador_normal_gui.py')" class="btn btn-secondary">
                                    <i class="fas fa-code"></i> Ver Código
                                </button>
                            </div>
                        </div>
                    </div>
                `
            }
        }
    },
    
    'boxmuller': {
        title: 'Transformación Box-Muller',
        icon: 'fas fa-exchange-alt',
        description: 'Generación de números normales usando la transformación Box-Muller',
        
        content: {
            context: {
                title: '🎯 Contexto y Objetivos',
                content: `
                    <div class="context-section">
                        <h4>El Problema de la Transformación</h4>
                        <p>Los generadores de números aleatorios producen números uniformes en [0,1]. Para simular sistemas reales, necesitamos números con otras distribuciones.</p>
                        
                        <div class="transformation-methods">
                            <h5>Métodos de Transformación:</h5>
                            <ul>
                                <li><strong>Método de Transformación Inversa:</strong> Usa la función de distribución acumulada inversa</li>
                                <li><strong>Método de Aceptación-Rechazo:</strong> Genera candidatos y los acepta con cierta probabilidad</li>
                                <li><strong>Transformaciones Especiales:</strong> Box-Muller, polar, etc.</li>
                            </ul>
                        </div>
                    </div>
                `
            },
            
            theory: {
                title: '📚 Transformación Box-Muller',
                content: `
                    <div class="theory-section">
                        <h4>Algoritmo Box-Muller</h4>
                        <p>Transforma dos números uniformes independientes en dos números normales independientes:</p>
                        
                        <div class="formula-box">
                            <h5>Fórmulas de Box-Muller:</h5>
                            <code>Z₀ = √(-2 ln U₁) cos(2π U₂)</code><br>
                            <code>Z₁ = √(-2 ln U₁) sin(2π U₂)</code>
                            <p>Donde U₁ y U₂ son números uniformes independientes en [0,1]</p>
                        </div>
                        
                        <div class="boxmuller-steps">
                            <h5>Pasos del Algoritmo:</h5>
                            <ol>
                                <li>Generar U₁, U₂ ~ Uniforme(0,1)</li>
                                <li>Calcular R = √(-2 ln U₁)</li>
                                <li>Calcular θ = 2π U₂</li>
                                <li>Obtener Z₀ = R cos(θ) y Z₁ = R sin(θ)</li>
                            </ol>
                        </div>
                    </div>
                `
            },
            
            exercise: {
                title: '💻 Ejercicio: Generación de Distribuciones',
                content: `
                    <div class="exercise-section">
                        <h4>Problema</h4>
                        <p>Genera números con diferentes distribuciones usando métodos de transformación.</p>
                        
                        <div class="exercise-controls">
                            <div class="control-group">
                                <label for="bm-seed-input">🌱 Semilla (Seed):</label>
                                <input type="number" id="bm-seed-input" value="12345" min="1" max="999999999">
                                <small>Valor inicial para el generador</small>
                            </div>
                            
                            <div class="control-group">
                                <label for="bm-n-input">🔢 Cantidad de números:</label>
                                <input type="number" id="bm-n-input" value="1000" min="100" max="10000">
                                <small>Número de valores normales a generar</small>
                            </div>
                            
                            <div class="control-group">
                                <label for="bm-bins-input">📊 Número de intervalos:</label>
                                <input type="number" id="bm-bins-input" value="30" min="10" max="50">
                                <small>Para el histograma de análisis</small>
                            </div>
                            
                            <button onclick="runBoxMullerExercise()" class="btn btn-primary">
                                <i class="fas fa-play"></i> Generar y Analizar
                            </button>
                        </div>
                        
                        <div id="bm-results" class="exercise-results"></div>
                    </div>
                `
            },
            
            resources: {
                title: '📖 Recursos Adicionales',
                content: `
                    <div class="resources-section">
                        <div class="resource-cards">
                            <div class="resource-card">
                                <h5><i class="fas fa-file-pdf"></i> Entropía y Aleatoriedad</h5>
                                <p>Documento sobre medidas de entropía en generadores</p>
                                <button onclick="viewPDF('temas/entropy-21-00960.pdf')" class="btn btn-secondary">
                                    <i class="fas fa-eye"></i> Ver PDF
                                </button>
                                <button onclick="downloadPDF('temas/entropy-21-00960.pdf')" class="btn btn-primary">
                                    <i class="fas fa-download"></i> Descargar
                                </button>
                            </div>
                        </div>
                    </div>
                `
            }
        }
    },
    
    'montecarlo': {
        title: 'Métodos Monte Carlo',
        icon: 'fas fa-calculator',
        description: 'Estimación de π y otros problemas usando métodos Monte Carlo',
        
        content: {
            context: {
                title: '🎯 Contexto y Objetivos',
                content: `
                    <div class="context-section">
                        <h4>¿Qué son los métodos Monte Carlo?</h4>
                        <p>Los métodos Monte Carlo son técnicas computacionales que utilizan muestreo aleatorio para obtener resultados numéricos. Son especialmente útiles para problemas que son difíciles o imposibles de resolver analíticamente.</p>
                        
                        <div class="montecarlo-applications">
                            <h5>🎯 Aplicaciones Principales:</h5>
                            <ul>
                                <li><strong>Estimación de π:</strong> Usando puntos aleatorios en un círculo</li>
                                <li><strong>Integración numérica:</strong> Para funciones complejas</li>
                                <li><strong>Optimización:</strong> Algoritmos genéticos y simulated annealing</li>
                                <li><strong>Física:</strong> Simulación de sistemas complejos</li>
                                <li><strong>Finanzas:</strong> Valoración de opciones y riesgo</li>
                            </ul>
                        </div>
                        
                        <div class="montecarlo-advantages">
                            <h5>✅ Ventajas de Monte Carlo:</h5>
                            <ul>
                                <li><strong>Simplicidad:</strong> Fácil de implementar</li>
                                <li><strong>Flexibilidad:</strong> Se adapta a problemas complejos</li>
                                <li><strong>Paralelización:</strong> Fácil de ejecutar en paralelo</li>
                                <li><strong>Convergencia:</strong> Mejora con más muestras</li>
                            </ul>
                        </div>
                    </div>
                `
            },
            
            theory: {
                title: '📚 Fundamentos Teóricos',
                content: `
                    <div class="theory-section">
                        <h4>Estimación de π usando Monte Carlo</h4>
                        <p>El método más famoso de Monte Carlo es la estimación de π usando puntos aleatorios:</p>
                        
                        <div class="formula-box">
                            <h5>Algoritmo:</h5>
                            <ol>
                                <li>Generar N puntos aleatorios (x, y) en el cuadrado [-1, 1] × [-1, 1]</li>
                                <li>Contar cuántos puntos caen dentro del círculo unitario (x² + y² ≤ 1)</li>
                                <li>Estimar π ≈ 4 × (puntos_dentro / puntos_totales)</li>
                            </ol>
                        </div>
                        
                        <div class="convergence-analysis">
                            <h5>Análisis de Convergencia:</h5>
                            <p>El error de la estimación disminuye como 1/√N, donde N es el número de puntos.</p>
                            <p>Esto significa que para reducir el error a la mitad, necesitamos 4 veces más puntos.</p>
                        </div>
                    </div>
                `
            },
            
            exercise: {
                title: '🚀 Laboratorio Virtual: Estimación de π',
                content: `
                    <div class="exercise-section">
                        <h4>🎯 Objetivo del Ejercicio</h4>
                        <p>Implementa el método Monte Carlo para estimar el valor de π y analiza la convergencia del algoritmo.</p>
                        
                        <div class="exercise-theory">
                            <h5>📖 Fundamentos del Método</h5>
                            <div class="formula-box">
                                <h6>Fórmula de Estimación:</h6>
                                <code><strong>π ≈ 4 × (puntos_dentro_del_círculo / puntos_totales)</strong></code>
                                <p>Donde los puntos se generan aleatoriamente en el cuadrado [-1,1] × [-1,1]</p>
                            </div>
                            
                            <div class="metrics-grid">
                                <div class="metric-card">
                                    <h6>🎯 Precisión</h6>
                                    <p>Error absoluto y relativo de la estimación</p>
                                </div>
                                <div class="metric-card">
                                    <h6>📈 Convergencia</h6>
                                    <p>Análisis de cómo mejora la estimación con más puntos</p>
                                </div>
                                <div class="metric-card">
                                    <h6>🎲 Visualización</h6>
                                    <p>Gráfico de dispersión de los puntos generados</p>
                                </div>
                                <div class="metric-card">
                                    <h6>📊 Estadísticas</h6>
                                    <p>Análisis estadístico de la simulación</p>
                                </div>
                            </div>
                        </div>
                        
                        <div class="exercise-controls">
                            <div class="control-group">
                                <label for="pi-n-input">🔢 Número de puntos:</label>
                                <input type="number" id="pi-n-input" value="10000" min="1000" max="100000">
                                <small>Cantidad de puntos aleatorios a generar</small>
                            </div>
                            
                            <div class="control-group">
                                <label for="pi-animation">🎬 Mostrar animación:</label>
                                <input type="checkbox" id="pi-animation" checked>
                                <small>Visualizar el proceso de generación de puntos</small>
                            </div>
                            
                            <button onclick="runPiEstimation()" class="btn btn-primary">
                                <i class="fas fa-play"></i> Estimar π
                            </button>
                        </div>
                        
                        <div id="pi-results" class="exercise-results"></div>
                        
                        <h4>🎯 Ejercicio 2: Integración Monte Carlo</h4>
                        <p>Calcula integrales usando el método Monte Carlo. Ingresa tu función matemática.</p>
                        
                        <div class="exercise-controls">
                            <div class="control-group">
                                <label for="integral-function">📝 Función a integrar:</label>
                                <input type="text" id="integral-function" value="x^2" placeholder="x^2, sin(x), exp(x), etc.">
                                <small>Usa sintaxis matemática: x^2, sin(x), exp(x), log(x)</small>
                            </div>
                            
                            <div class="control-group">
                                <label for="integral-a">📊 Límite inferior (a):</label>
                                <input type="number" id="integral-a" value="0" step="0.1">
                                <small>Punto de inicio de la integral</small>
                            </div>
                            
                            <div class="control-group">
                                <label for="integral-b">📊 Límite superior (b):</label>
                                <input type="number" id="integral-b" value="1" step="0.1">
                                <small>Punto final de la integral</small>
                            </div>
                            
                            <div class="control-group">
                                <label for="integral-n">🔢 Número de muestras:</label>
                                <input type="number" id="integral-n" value="10000" min="1000" max="1000000">
                                <small>Más muestras = mayor precisión</small>
                            </div>
                            
                            <button onclick="runMonteCarloIntegration()" class="btn btn-primary">
                                <i class="fas fa-calculator"></i> Calcular Integral
                            </button>
                        </div>
                        
                        <div id="integration-results" class="exercise-results"></div>
                        
                        <div class="code-explanation">
                            <h5>💻 Implementación del Algoritmo</h5>
                            <div class="code-block">
                                <pre><code>function monteCarloPi(n) {
    let insideCircle = 0;
    const points = [];
    
    for (let i = 0; i < n; i++) {
        // Generar punto aleatorio en [-1, 1] × [-1, 1]
        const x = Math.random() * 2 - 1;
        const y = Math.random() * 2 - 1;
        
        // Verificar si está dentro del círculo
        const distance = Math.sqrt(x * x + y * y);
        const isInside = distance <= 1;
        
        if (isInside) insideCircle++;
        points.push({ x, y, isInside });
    }
    
    // Estimar π
    const piEstimate = 4 * (insideCircle / n);
    return { piEstimate, insideCircle, points };
}</code></pre>
                            </div>
                        </div>
                        
                        <div class="exercise-insights">
                            <h5>🔍 Análisis e Interpretación</h5>
                            <div class="insights-grid">
                                <div class="insight-card">
                                    <h6>📈 Convergencia</h6>
                                    <p>La estimación mejora con más puntos: error ∝ 1/√N</p>
                                </div>
                                <div class="insight-card">
                                    <h6>🎯 Precisión</h6>
                                    <p>Para 10,000 puntos, error típico ≈ ±0.01</p>
                                </div>
                                <div class="insight-card">
                                    <h6>🎲 Aleatoriedad</h6>
                                    <p>La calidad del generador afecta la precisión</p>
                                </div>
                                <div class="insight-card">
                                    <h6>📊 Aplicaciones</h6>
                                    <p>Mismo principio se usa para integración multidimensional</p>
                                </div>
                            </div>
                        </div>
                    </div>
                `
            },
            
            resources: {
                title: '📖 Recursos Adicionales',
                content: `
                    <div class="resources-section">
                        <div class="resource-cards">
                            <div class="resource-card">
                                <h5><i class="fas fa-file-pdf"></i> Trabajo de Unidad I</h5>
                                <p>Documento con ejercicios de Monte Carlo</p>
                                <button onclick="viewPDF('temas/Trabajo de unidad I.pdf')" class="btn btn-secondary">
                                    <i class="fas fa-eye"></i> Ver PDF
                                </button>
                                <button onclick="downloadPDF('temas/Trabajo de unidad I.pdf')" class="btn btn-primary">
                                    <i class="fas fa-download"></i> Descargar
                                </button>
                            </div>
                        </div>
                    </div>
                `
            }
        }
    },
    
    'pruebas': {
        title: 'Pruebas de Bondad de Ajuste',
        icon: 'fas fa-check-circle',
        description: 'Métodos estadísticos para validar la calidad de generadores de números aleatorios',
        
        content: {
            context: {
                title: '🎯 Contexto y Objetivos',
                content: `
                    <div class="context-section">
                        <h4>¿Por qué validar generadores?</h4>
                        <p>Es crucial verificar que los generadores de números aleatorios cumplan con las propiedades estadísticas esperadas.</p>
                        
                        <div class="test-types">
                            <h5>Tipos de Pruebas:</h5>
                            <ul>
                                <li><strong>Pruebas de Uniformidad:</strong> Verifican que los números sigan distribución uniforme</li>
                                <li><strong>Pruebas de Independencia:</strong> Verifican que no haya correlación entre números consecutivos</li>
                                <li><strong>Pruebas de Período:</strong> Verifican la longitud del ciclo del generador</li>
                            </ul>
                        </div>
                        
                        <div class="test-methods">
                            <h5>Métodos de Validación:</h5>
                            <ul>
                                <li><strong>Chi-cuadrado:</strong> Prueba de uniformidad</li>
                                <li><strong>Kolmogorov-Smirnov:</strong> Prueba de bondad de ajuste</li>
                                <li><strong>Gap Test:</strong> Prueba de independencia</li>
                                <li><strong>Runs Test:</strong> Prueba de aleatoriedad</li>
                            </ul>
                        </div>
                    </div>
                `
            },
            
            theory: {
                title: '📚 Fundamentos Teóricos',
                content: `
                    <div class="theory-section">
                        <h4>Prueba Chi-cuadrado</h4>
                        <p>La prueba más común para verificar uniformidad:</p>
                        
                        <div class="formula-box">
                            <h5>Estadística Chi-cuadrado:</h5>
                            <code>χ² = Σ(Oi - Ei)² / Ei</code>
                            <p>Donde Oi es la frecuencia observada y Ei es la frecuencia esperada</p>
                        </div>
                        
                        <h4>Prueba Kolmogorov-Smirnov</h4>
                        <p>Compara la distribución empírica con la distribución teórica:</p>
                        
                        <div class="formula-box">
                            <h5>Estadística KS:</h5>
                            <code>D = max|F(x) - S(x)|</code>
                            <p>Donde F(x) es la distribución teórica y S(x) es la distribución empírica</p>
                        </div>
                    </div>
                `
            },
            
            exercise: {
                title: '🚀 Laboratorio Virtual: Pruebas Estadísticas',
                content: `
                    <div class="exercise-section">
                        <h4>🎯 Objetivo del Ejercicio</h4>
                        <p>Implementa y ejecuta pruebas estadísticas para validar la calidad de generadores de números aleatorios.</p>
                        
                        <div class="exercise-controls">
                            <div class="control-group">
                                <label for="test-seed-input">🌱 Semilla (Seed):</label>
                                <input type="number" id="test-seed-input" value="12345" min="1" max="999999999">
                                <small>Valor inicial para el generador</small>
                            </div>
                            
                            <div class="control-group">
                                <label for="test-n-input">🔢 Cantidad de números:</label>
                                <input type="number" id="test-n-input" value="1000" min="100" max="10000">
                                <small>Número de valores a generar</small>
                            </div>
                            
                            <div class="control-group">
                                <label for="test-bins-input">📊 Número de intervalos:</label>
                                <input type="number" id="test-bins-input" value="20" min="5" max="50">
                                <small>Para las pruebas estadísticas</small>
                            </div>
                            
                            <button onclick="runStatisticalTests()" class="btn btn-primary">
                                <i class="fas fa-play"></i> Ejecutar Pruebas
                            </button>
                        </div>
                        
                        <div id="test-results" class="exercise-results"></div>
                    </div>
                `
            },
            
            resources: {
                title: '📖 Recursos Adicionales',
                content: `
                    <div class="resources-section">
                        <div class="resource-cards">
                            <div class="resource-card">
                                <h5><i class="fas fa-file-pdf"></i> Entropía y Aleatoriedad</h5>
                                <p>Documento sobre medidas de entropía en generadores</p>
                                <button onclick="viewPDF('temas/entropy-21-00960.pdf')" class="btn btn-secondary">
                                    <i class="fas fa-eye"></i> Ver PDF
                                </button>
                                <button onclick="downloadPDF('temas/entropy-21-00960.pdf')" class="btn btn-primary">
                                    <i class="fas fa-download"></i> Descargar
                                </button>
                            </div>
                        </div>
                    </div>
                `
            }
        }
    },
    
    'colas': {
        title: 'Teoría de Colas',
        icon: 'fas fa-users',
        description: 'Modelado y simulación de sistemas de colas M/M/1',
        
        content: {
            context: {
                title: '🎯 Contexto y Objetivos',
                content: `
                    <div class="context-section">
                        <h4>¿Qué es la Teoría de Colas?</h4>
                        <p>La teoría de colas estudia el comportamiento de sistemas donde los clientes esperan en fila para recibir un servicio.</p>
                        
                        <div class="queue-elements">
                            <h5>Elementos de un Sistema de Colas:</h5>
                            <ul>
                                <li><strong>Llegadas:</strong> Proceso de entrada de clientes</li>
                                <li><strong>Cola:</strong> Línea de espera</li>
                                <li><strong>Servidor:</strong> Quien proporciona el servicio</li>
                                <li><strong>Salidas:</strong> Proceso de salida de clientes</li>
                            </ul>
                        </div>
                        
                        <div class="queue-models">
                            <h5>Modelos de Colas:</h5>
                            <ul>
                                <li><strong>M/M/1:</strong> Llegadas Poisson, servicio exponencial, un servidor</li>
                                <li><strong>M/M/c:</strong> Múltiples servidores</li>
                                <li><strong>M/G/1:</strong> Servicio con distribución general</li>
                            </ul>
                        </div>
                    </div>
                `
            },
            
            theory: {
                title: '📚 Modelo M/M/1',
                content: `
                    <div class="theory-section">
                        <h4>Parámetros del Modelo M/M/1</h4>
                        <p>El modelo M/M/1 asume llegadas Poisson y servicio exponencial:</p>
                        
                        <div class="formula-box">
                            <h5>Parámetros:</h5>
                            <ul>
                                <li><strong>λ (lambda):</strong> Tasa de llegadas (clientes/tiempo)</li>
                                <li><strong>μ (mu):</strong> Tasa de servicio (clientes/tiempo)</li>
                                <li><strong>ρ (rho):</strong> Factor de utilización = λ/μ</li>
                            </ul>
                        </div>
                        
                        <div class="formula-box">
                            <h5>Métricas de Rendimiento:</h5>
                            <ul>
                                <li><strong>L:</strong> Número promedio de clientes en el sistema</li>
                                <li><strong>Lq:</strong> Número promedio de clientes en la cola</li>
                                <li><strong>W:</strong> Tiempo promedio en el sistema</li>
                                <li><strong>Wq:</strong> Tiempo promedio en la cola</li>
                            </ul>
                        </div>
                    </div>
                `
            },
            
            exercise: {
                title: '🚀 Laboratorio Virtual: Simulación de Colas',
                content: `
                    <div class="exercise-section">
                        <h4>🎯 Objetivo del Ejercicio</h4>
                        <p>Simula un sistema de colas M/M/1 y analiza sus métricas de rendimiento.</p>
                        
                        <div class="exercise-controls">
                            <div class="control-group">
                                <label for="queue-lambda">📈 Tasa de llegadas (λ):</label>
                                <input type="number" id="queue-lambda" value="0.5" min="0.1" max="2.0" step="0.1">
                                <small>Clientes por unidad de tiempo</small>
                            </div>
                            
                            <div class="control-group">
                                <label for="queue-mu">⚡ Tasa de servicio (μ):</label>
                                <input type="number" id="queue-mu" value="1.0" min="0.1" max="5.0" step="0.1">
                                <small>Clientes por unidad de tiempo</small>
                            </div>
                            
                            <div class="control-group">
                                <label for="queue-time">⏱️ Tiempo de simulación:</label>
                                <input type="number" id="queue-time" value="100" min="10" max="1000">
                                <small>Unidades de tiempo</small>
                            </div>
                            
                            <button onclick="runQueueSimulation()" class="btn btn-primary">
                                <i class="fas fa-play"></i> Simular Sistema
                            </button>
                        </div>
                        
                        <div id="queue-results" class="exercise-results"></div>
                    </div>
                `
            },
            
            resources: {
                title: '📖 Recursos Adicionales',
                content: `
                    <div class="resources-section">
                        <div class="resource-cards">
                            <div class="resource-card">
                                <h5><i class="fas fa-file-pdf"></i> Investigación de Operaciones</h5>
                                <p>Libro de referencia para teoría de colas</p>
                                <button onclick="viewPDF('temas/investigacic3b3n-de-operaciones-9na-edicic3b3n-hamdy-a-taha-fl.pdf')" class="btn btn-secondary">
                                    <i class="fas fa-eye"></i> Ver PDF
                                </button>
                                <button onclick="downloadPDF('temas/investigacic3b3n-de-operaciones-9na-edicic3b3n-hamdy-a-taha-fl.pdf')" class="btn btn-primary">
                                    <i class="fas fa-download"></i> Descargar
                                </button>
                            </div>
                        </div>
                    </div>
                `
            }
        }
    },
    
    'promodel': {
        title: 'Simulación con ProModel',
        icon: 'fas fa-cogs',
        description: 'Herramientas profesionales para simulación de sistemas',
        
        content: {
            context: {
                title: '🎯 Contexto y Objetivos',
                content: `
                    <div class="context-section">
                        <h4>¿Qué es ProModel?</h4>
                        <p>ProModel es una herramienta profesional para simulación de sistemas que permite modelar procesos complejos de manera visual.</p>
                        
                        <div class="promodel-features">
                            <h5>Características de ProModel:</h5>
                            <ul>
                                <li><strong>Modelado Visual:</strong> Interfaz gráfica intuitiva</li>
                                <li><strong>Simulación Discreta:</strong> Eventos discretos en el tiempo</li>
                                <li><strong>Análisis Estadístico:</strong> Métricas automáticas</li>
                                <li><strong>Optimización:</strong> Herramientas de mejora</li>
                            </ul>
                        </div>
                        
                        <div class="promodel-applications">
                            <h5>Aplicaciones:</h5>
                            <ul>
                                <li>Manufactura y producción</li>
                                <li>Sistemas de salud</li>
                                <li>Logística y transporte</li>
                                <li>Servicios financieros</li>
                            </ul>
                        </div>
                    </div>
                `
            },
            
            theory: {
                title: '📚 Fundamentos de ProModel',
                content: `
                    <div class="theory-section">
                        <h4>Elementos Básicos de ProModel</h4>
                        <p>Los componentes fundamentales para construir modelos:</p>
                        
                        <div class="promodel-elements">
                            <h5>Elementos del Modelo:</h5>
                            <ul>
                                <li><strong>Locations:</strong> Puntos donde ocurren actividades</li>
                                <li><strong>Entities:</strong> Objetos que se mueven por el sistema</li>
                                <li><strong>Resources:</strong> Recursos que procesan entidades</li>
                                <li><strong>Arrivals:</strong> Puntos de entrada al sistema</li>
                            </ul>
                        </div>
                        
                        <div class="promodel-processes">
                            <h5>Procesos de Simulación:</h5>
                            <ul>
                                <li><strong>Routing:</strong> Definir rutas de movimiento</li>
                                <li><strong>Processing:</strong> Tiempos de procesamiento</li>
                                <li><strong>Queuing:</strong> Lógica de colas</li>
                                <li><strong>Scheduling:</strong> Programación de recursos</li>
                            </ul>
                        </div>
                    </div>
                `
            },
            
            exercise: {
                title: '🚀 Laboratorio Virtual: ProModel',
                content: `
                    <div class="exercise-section">
                        <h4>🎯 Objetivo del Ejercicio</h4>
                        <p>Simula un sistema de manufactura usando conceptos de ProModel.</p>
                        
                        <div class="exercise-controls">
                            <div class="control-group">
                                <label for="promodel-entities">📦 Número de entidades:</label>
                                <input type="number" id="promodel-entities" value="100" min="10" max="1000">
                                <small>Productos a procesar</small>
                            </div>
                            
                            <div class="control-group">
                                <label for="promodel-time">⏱️ Tiempo de simulación:</label>
                                <input type="number" id="promodel-time" value="480" min="60" max="1440">
                                <small>Minutos de operación</small>
                            </div>
                            
                            <button onclick="runProModelSimulation()" class="btn btn-primary">
                                <i class="fas fa-play"></i> Simular Sistema
                            </button>
                        </div>
                        
                        <div id="promodel-results" class="exercise-results"></div>
                    </div>
                `
            },
            
            resources: {
                title: '📖 Recursos Adicionales',
                content: `
                    <div class="resources-section">
                        <div class="resource-cards">
                            <div class="resource-card">
                                <h5><i class="fas fa-file-pdf"></i> Simulación ProModel</h5>
                                <p>Documento sobre simulación con ProModel</p>
                                <button onclick="viewPDF('temas/Simulación-ProModel.pdf')" class="btn btn-secondary">
                                    <i class="fas fa-eye"></i> Ver PDF
                                </button>
                                <button onclick="downloadPDF('temas/Simulación-ProModel.pdf')" class="btn btn-primary">
                                    <i class="fas fa-download"></i> Descargar
                                </button>
                            </div>
                        </div>
                    </div>
                `
            }
        }
    },
    
    'pruebas': {
        title: 'Pruebas de Bondad de Ajuste',
        icon: 'fas fa-check-circle',
        description: 'Métodos estadísticos para validar la calidad de generadores de números aleatorios',
        
        content: {
            context: {
                title: '🎯 Contexto y Objetivos',
                content: `
                    <div class="context-section">
                        <h4>¿Por qué validar generadores?</h4>
                        <p>Es crucial verificar que los generadores de números aleatorios cumplan con las propiedades estadísticas esperadas.</p>
                        
                        <div class="test-types">
                            <h5>Tipos de Pruebas:</h5>
                            <ul>
                                <li><strong>Pruebas de Uniformidad:</strong> Verifican que los números sigan distribución uniforme</li>
                                <li><strong>Pruebas de Independencia:</strong> Verifican que no haya correlación entre números consecutivos</li>
                                <li><strong>Pruebas de Período:</strong> Verifican la longitud del ciclo del generador</li>
                            </ul>
                        </div>
                    </div>
                `
            },
            
            theory: {
                title: '📚 Pruebas Estadísticas',
                content: `
                    <div class="theory-section">
                        <h4>Prueba Chi-Cuadrado</h4>
                        <p>Evalúa si los números siguen una distribución uniforme:</p>
                        
                        <div class="formula-box">
                            <h5>Estadística Chi-Cuadrado:</h5>
                            <code>χ² = Σ (Oᵢ - Eᵢ)² / Eᵢ</code>
                            <p>Donde Oᵢ es la frecuencia observada y Eᵢ es la frecuencia esperada</p>
                        </div>
                        
                        <h4>Prueba de Huecos (Gap Test)</h4>
                        <p>Evalúa la independencia analizando los espacios entre valores en un intervalo:</p>
                        
                        <div class="gap-test-steps">
                            <h5>Pasos de la Prueba:</h5>
                            <ol>
                                <li>Definir intervalo [α, β]</li>
                                <li>Contar huecos entre valores en el intervalo</li>
                                <li>Comparar con distribución esperada</li>
                                <li>Calcular estadística chi-cuadrado</li>
                            </ol>
                        </div>
                    </div>
                `
            },
            
            exercise: {
                title: '💻 Ejercicio: Validación de Generadores',
                content: `
                    <div class="exercise-section">
                        <h4>Problema</h4>
                        <p>Aplica pruebas estadísticas para validar la calidad de diferentes generadores.</p>
                        
                        <div class="exercise-controls">
                            <div class="input-group">
                                <label for="test-type">Tipo de prueba:</label>
                                <select id="test-type">
                                    <option value="chi-square">Chi-Cuadrado</option>
                                    <option value="gap">Prueba de Huecos</option>
                                    <option value="both">Ambas</option>
                                </select>
                            </div>
                            <div class="input-group">
                                <label for="test-intervals">Número de intervalos:</label>
                                <input type="number" id="test-intervals" value="10" min="5" max="20">
                            </div>
                            <div class="input-group">
                                <label for="test-count">Cantidad de números:</label>
                                <input type="number" id="test-count" value="10000" min="1000">
                            </div>
                            <button onclick="runStatisticalTests()" class="btn btn-primary">
                                <i class="fas fa-play"></i> Ejecutar Pruebas
                            </button>
                        </div>
                        
                        <div class="exercise-results" id="test-results">
                            <div class="test-results-grid">
                                <div class="test-card">
                                    <h5>Prueba Chi-Cuadrado</h5>
                                    <div id="chi-square-results"></div>
                                </div>
                                
                                <div class="test-card">
                                    <h5>Prueba de Huecos</h5>
                                    <div id="gap-test-results"></div>
                                </div>
                            </div>
                            
                            <canvas id="test-chart" width="400" height="300"></canvas>
                        </div>
                    </div>
                `
            },
            
            resources: {
                title: '📖 Recursos Adicionales',
                content: `
                    <div class="resources-section">
                        <div class="resource-cards">
                            <div class="resource-card">
                                <h5><i class="fas fa-file-pdf"></i> Trabajo de Unidad I</h5>
                                <p>Documento con ejercicios de pruebas estadísticas</p>
                                <button onclick="viewPDF('temas/Trabajo de unidad I.pdf')" class="btn btn-secondary">
                                    <i class="fas fa-eye"></i> Ver PDF
                                </button>
                                <button onclick="downloadPDF('temas/Trabajo de unidad I.pdf')" class="btn btn-primary">
                                    <i class="fas fa-download"></i> Descargar
                                </button>
                            </div>
                        </div>
                    </div>
                `
            }
        }
    },
    
    'montecarlo': {
        title: 'Métodos Monte Carlo',
        icon: 'fas fa-dice-d20',
        description: 'Técnicas de simulación para resolver problemas complejos mediante muestreo aleatorio',
        
        content: {
            context: {
                title: '🎯 Contexto y Objetivos',
                content: `
                    <div class="context-section">
                        <h4>¿Qué es Monte Carlo?</h4>
                        <p>Los métodos Monte Carlo son algoritmos computacionales que utilizan muestreo aleatorio repetido para obtener resultados numéricos.</p>
                        
                        <div class="montecarlo-applications">
                            <h5>Aplicaciones:</h5>
                            <ul>
                                <li>Integración numérica</li>
                                <li>Optimización</li>
                                <li>Física computacional</li>
                                <li>Finanzas cuantitativas</li>
                                <li>Machine Learning</li>
                            </ul>
                        </div>
                    </div>
                `
            },
            
            theory: {
                title: '📚 Fundamentos Teóricos',
                content: `
                    <div class="theory-section">
                        <h4>Ley de los Grandes Números</h4>
                        <p>La base teórica de Monte Carlo:</p>
                        
                        <div class="formula-box">
                            <h5>Teorema:</h5>
                            <code>lim(n→∞) (1/n) Σᵢ₌₁ⁿ f(Xᵢ) = E[f(X)]</code>
                            <p>Donde Xᵢ son variables aleatorias independientes</p>
                        </div>
                        
                        <h4>Integración Monte Carlo</h4>
                        <p>Para estimar ∫ₐᵇ f(x) dx:</p>
                        <code>I ≈ (b-a) × (1/n) Σᵢ₌₁ⁿ f(Xᵢ)</code>
                    </div>
                `
            },
            
            exercise: {
                title: '💻 Ejercicio: Integración Monte Carlo',
                content: `
                    <div class="exercise-section">
                        <h4>Problema</h4>
                        <p>Estima el valor de integrales usando el método Monte Carlo.</p>
                        
                        <div class="exercise-controls">
                            <div class="input-group">
                                <label for="integral-function">Función:</label>
                                <select id="integral-function">
                                    <option value="x2">f(x) = x²</option>
                                    <option value="sin">f(x) = sin(x)</option>
                                    <option value="exp">f(x) = eˣ</option>
                                </select>
                            </div>
                            <div class="input-group">
                                <label for="integral-samples">Número de muestras:</label>
                                <input type="number" id="integral-samples" value="100000" min="10000">
                            </div>
                            <button onclick="runMonteCarloIntegration()" class="btn btn-primary">
                                <i class="fas fa-play"></i> Calcular Integral
                            </button>
                        </div>
                        
                        <div class="exercise-results" id="integration-results">
                            <div class="integration-stats" id="integral-stats"></div>
                            <canvas id="integration-chart" width="400" height="300"></canvas>
                        </div>
                    </div>
                `
            },
            
            resources: {
                title: '📖 Recursos Adicionales',
                content: `
                    <div class="resources-section">
                        <div class="resource-cards">
                            <div class="resource-card">
                                <h5><i class="fas fa-file-pdf"></i> Simulación ProModel</h5>
                                <p>Documento sobre simulación con ProModel</p>
                                <button onclick="viewPDF('temas/(OK) Simulación-ProModel.pdf')" class="btn btn-secondary">
                                    <i class="fas fa-eye"></i> Ver PDF
                                </button>
                                <button onclick="downloadPDF('temas/(OK) Simulación-ProModel.pdf')" class="btn btn-primary">
                                    <i class="fas fa-download"></i> Descargar
                                </button>
                            </div>
                        </div>
                    </div>
                `
            }
        }
    },
    
    'colas': {
        title: 'Teoría de Colas',
        icon: 'fas fa-users',
        description: 'Modelado y simulación de sistemas de colas para análisis de rendimiento',
        
        content: {
            context: {
                title: '🎯 Contexto y Objetivos',
                content: `
                    <div class="context-section">
                        <h4>¿Qué es la Teoría de Colas?</h4>
                        <p>Estudia el comportamiento de sistemas donde los clientes esperan en fila para recibir servicio.</p>
                        
                        <div class="queue-examples">
                            <h5>Ejemplos de Sistemas de Colas:</h5>
                            <ul>
                                <li>Cajeros bancarios</li>
                                <li>Servidores web</li>
                                <li>Líneas de producción</li>
                                <li>Sistemas de telecomunicaciones</li>
                                <li>Atención médica</li>
                            </ul>
                        </div>
                    </div>
                `
            },
            
            theory: {
                title: '📚 Modelos de Colas',
                content: `
                    <div class="theory-section">
                        <h4>Notación de Kendall</h4>
                        <p>A/B/c/K/N/D donde:</p>
                        <ul>
                            <li><strong>A:</strong> Distribución de llegadas</li>
                            <li><strong>B:</strong> Distribución de servicio</li>
                            <li><strong>c:</strong> Número de servidores</li>
                            <li><strong>K:</strong> Capacidad del sistema</li>
                            <li><strong>N:</strong> Población</li>
                            <li><strong>D:</strong> Disciplina de cola</li>
                        </ul>
                        
                        <h4>Modelo M/M/1</h4>
                        <p>Llegadas Poisson, servicio exponencial, un servidor:</p>
                        <div class="formula-box">
                            <code>ρ = λ/μ</code> (factor de utilización)<br>
                            <code>L = λ/(μ-λ)</code> (número promedio en el sistema)<br>
                            <code>W = 1/(μ-λ)</code> (tiempo promedio en el sistema)
                        </div>
                    </div>
                `
            },
            
            exercise: {
                title: '💻 Ejercicio: Simulación de Colas M/M/1',
                content: `
                    <div class="exercise-section">
                        <h4>Problema</h4>
                        <p>Simula un sistema de colas M/M/1 y compara con las fórmulas teóricas.</p>
                        
                        <div class="exercise-controls">
                            <div class="input-group">
                                <label for="queue-lambda">Tasa de llegada (λ):</label>
                                <input type="number" id="queue-lambda" value="0.5" step="0.1" min="0.1" max="2.0">
                            </div>
                            <div class="input-group">
                                <label for="queue-mu">Tasa de servicio (μ):</label>
                                <input type="number" id="queue-mu" value="1.0" step="0.1" min="0.1" max="5.0">
                            </div>
                            <div class="input-group">
                                <label for="queue-time">Tiempo de simulación:</label>
                                <input type="number" id="queue-time" value="1000" min="100" max="10000">
                            </div>
                            <button onclick="simulateQueueSystem()" class="btn btn-primary">
                                <i class="fas fa-play"></i> Simular Sistema
                            </button>
                        </div>
                        
                        <div class="exercise-results" id="queue-results">
                            <div class="queue-comparison">
                                <div class="theoretical-results">
                                    <h5>Resultados Teóricos</h5>
                                    <div id="theoretical-stats"></div>
                                </div>
                                
                                <div class="simulation-results">
                                    <h5>Resultados de Simulación</h5>
                                    <div id="simulation-stats"></div>
                                </div>
                            </div>
                            
                            <canvas id="queue-chart" width="400" height="300"></canvas>
                        </div>
                    </div>
                `
            },
            
            resources: {
                title: '📖 Recursos Adicionales',
                content: `
                    <div class="resources-section">
                        <div class="resource-cards">
                            <div class="resource-card">
                                <h5><i class="fas fa-file-pdf"></i> Investigación de Operaciones</h5>
                                <p>Capítulos sobre teoría de colas</p>
                                <button onclick="viewPDF('temas/investigacic3b3n-de-operaciones-9na-edicic3b3n-hamdy-a-taha-fl.pdf')" class="btn btn-secondary">
                                    <i class="fas fa-eye"></i> Ver PDF
                                </button>
                                <button onclick="downloadPDF('temas/investigacic3b3n-de-operaciones-9na-edicic3b3n-hamdy-a-taha-fl.pdf')" class="btn btn-primary">
                                    <i class="fas fa-download"></i> Descargar
                                </button>
                            </div>
                        </div>
                    </div>
                `
            }
        }
    },
    
    'promodel': {
        title: 'Simulación con ProModel',
        icon: 'fas fa-cogs',
        description: 'Introducción al software ProModel para simulación de sistemas discretos',
        
        content: {
            context: {
                title: '🎯 Contexto y Objetivos',
                content: `
                    <div class="context-section">
                        <h4>¿Qué es ProModel?</h4>
                        <p>ProModel es un software de simulación de eventos discretos que permite modelar sistemas complejos de manera visual.</p>
                        
                        <div class="promodel-features">
                            <h5>Características de ProModel:</h5>
                            <ul>
                                <li>Interfaz gráfica intuitiva</li>
                                <li>Modelado visual de procesos</li>
                                <li>Análisis estadístico integrado</li>
                                <li>Optimización automática</li>
                                <li>Reportes detallados</li>
                            </ul>
                        </div>
                    </div>
                `
            },
            
            theory: {
                title: '📚 Conceptos de ProModel',
                content: `
                    <div class="theory-section">
                        <h4>Elementos Básicos</h4>
                        <ul>
                            <li><strong>Locations:</strong> Lugares donde ocurren actividades</li>
                            <li><strong>Entities:</strong> Elementos que se mueven por el sistema</li>
                            <li><strong>Resources:</strong> Recursos que procesan entidades</li>
                            <li><strong>Arrivals:</strong> Puntos de entrada al sistema</li>
                            <li><strong>Processing:</strong> Operaciones realizadas</li>
                        </ul>
                        
                        <h4>Flujo de Trabajo</h4>
                        <ol>
                            <li>Definir el layout del sistema</li>
                            <li>Configurar llegadas de entidades</li>
                            <li>Establecer procesos y recursos</li>
                            <li>Definir rutas y lógica</li>
                            <li>Ejecutar simulación</li>
                            <li>Analizar resultados</li>
                        </ol>
                    </div>
                `
            },
            
            exercise: {
                title: '💻 Ejercicio: Modelo Básico en ProModel',
                content: `
                    <div class="exercise-section">
                        <h4>Problema</h4>
                        <p>Diseña un modelo básico de sistema de colas usando conceptos de ProModel.</p>
                        
                        <div class="promodel-exercise">
                            <h5>Descripción del Sistema:</h5>
                            <p>Un banco con 3 cajeros. Los clientes llegan cada 2-5 minutos y el servicio toma 3-8 minutos.</p>
                            
                            <div class="model-elements">
                                <h5>Elementos del Modelo:</h5>
                                <ul>
                                    <li><strong>Location:</strong> Fila de espera</li>
                                    <li><strong>Resources:</strong> 3 cajeros</li>
                                    <li><strong>Entities:</strong> Clientes</li>
                                    <li><strong>Arrivals:</strong> Uniforme(2,5) minutos</li>
                                    <li><strong>Processing:</strong> Uniforme(3,8) minutos</li>
                                </ul>
                            </div>
                            
                            <div class="simulation-controls">
                                <div class="input-group">
                                    <label for="promodel-time">Tiempo de simulación (horas):</label>
                                    <input type="number" id="promodel-time" value="8" min="1" max="24">
                                </div>
                                <button onclick="runProModelSimulation()" class="btn btn-primary">
                                    <i class="fas fa-play"></i> Ejecutar Simulación
                                </button>
                            </div>
                            
                            <div class="exercise-results" id="promodel-results">
                                <div class="promodel-stats" id="promodel-stats"></div>
                                <canvas id="promodel-chart" width="400" height="300"></canvas>
                            </div>
                        </div>
                    </div>
                `
            },
            
            resources: {
                title: '📖 Recursos Adicionales',
                content: `
                    <div class="resources-section">
                        <div class="resource-cards">
                            <div class="resource-card">
                                <h5><i class="fas fa-file-pdf"></i> Simulación ProModel</h5>
                                <p>Manual completo de ProModel</p>
                                <button onclick="viewPDF('temas/(OK) Simulación-ProModel.pdf')" class="btn btn-secondary">
                                    <i class="fas fa-eye"></i> Ver PDF
                                </button>
                                <button onclick="downloadPDF('temas/(OK) Simulación-ProModel.pdf')" class="btn btn-primary">
                                    <i class="fas fa-download"></i> Descargar
                                </button>
                            </div>
                        </div>
                    </div>
                `
            }
        }
    }
};

// Función para cargar contenido de un tema
function loadTopicContent(topicId) {
    const topic = courseTopics[topicId];
    if (!topic) return;
    
    const contentContainer = document.querySelector('.topic-content');
    contentContainer.innerHTML = `
        <div class="topic-header">
            <h2><i class="${topic.icon}"></i> ${topic.title}</h2>
            <p>${topic.description}</p>
        </div>
        
        <div class="topic-sections">
            ${Object.values(topic.content).map(section => `
                <div class="topic-section">
                    <h3>${section.title}</h3>
                    <div class="section-content">
                        ${section.content}
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    // Actualizar navegación de temas
    document.querySelectorAll('.topic-link').forEach(link => {
        link.classList.remove('active');
    });
    document.querySelector(`[data-topic="${topicId}"]`).classList.add('active');
}

// Las funciones loadCourse y showSection están definidas en app.js

// Event listeners para navegación de temas
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.topic-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const topicId = this.getAttribute('data-topic');
            loadTopicContent(topicId);
        });
    });
});
