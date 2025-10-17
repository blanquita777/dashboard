// =============================================================================
// DASHBOARD DE ALGORITMOS DE SIMULACIÓN
// Implementación de todos los algoritmos de simulación estudiados
// =============================================================================

class SimulationAlgorithms {
    constructor() {
        this.charts = {};
        this.data = {};
    }

    // =============================================================================
    // GENERADORES DE NÚMEROS ALEATORIOS
    // =============================================================================

    /**
     * Linear Congruential Generator (LCG)
     * Genera números pseudoaleatorios usando la fórmula: X_{n+1} = (a * X_n + c) mod m
     */
    generateLCG(seed, a, c, m, n) {
        const numbers = [];
        let x = seed % m;
        
        for (let i = 0; i < n; i++) {
            x = (a * x + c) % m;
            numbers.push((x + 0.5) / m);
        }
        
        this.data.lcg = numbers;
        return numbers;
    }

    /**
     * Generador de números cuánticos (simulado)
     * En un entorno real, esto usaría fenómenos cuánticos
     */
    generateQuantum(n) {
        const numbers = [];
        for (let i = 0; i < n; i++) {
            // Simulación de números cuánticos usando múltiples fuentes de entropía
            const timestamp = Date.now() + i;
            const random1 = Math.random();
            const random2 = Math.random();
            const combined = (timestamp * random1 * random2) % 1;
            numbers.push(combined);
        }
        
        this.data.quantum = numbers;
        return numbers;
    }

    // =============================================================================
    // TRANSFORMACIONES DE DISTRIBUCIÓN
    // =============================================================================

    /**
     * Transformación Box-Muller
     * Convierte números uniformes en distribución normal estándar
     */
    generateBoxMuller(n, seed = 123456789) {
        const numbers = [];
        const lcg = this.generateLCG(seed, 1664525, 1013904223, 2**32, n * 2);
        
        for (let i = 0; i < n; i++) {
            const u1 = lcg[i * 2];
            const u2 = lcg[i * 2 + 1];
            
            // Evitar log(0)
            const u1_safe = Math.max(u1, 1e-10);
            
            const z0 = Math.sqrt(-2 * Math.log(u1_safe)) * Math.cos(2 * Math.PI * u2);
            const z1 = Math.sqrt(-2 * Math.log(u1_safe)) * Math.sin(2 * Math.PI * u2);
            
            numbers.push(z0);
            if (i < n - 1) numbers.push(z1);
        }
        
        this.data.boxMuller = numbers.slice(0, n);
        return this.data.boxMuller;
    }

    /**
     * Método de Transformación Inversa para distribución exponencial
     * X = -ln(1-U)/λ donde U es uniforme y λ es el parámetro
     */
    generateInverseTransform(lambda, n) {
        const numbers = [];
        const uniform = this.generateLCG(123456789, 1664525, 1013904223, 2**32, n);
        
        for (let i = 0; i < n; i++) {
            const u = uniform[i];
            const x = -Math.log(1 - u) / lambda;
            numbers.push(x);
        }
        
        this.data.inverseTransform = numbers;
        return numbers;
    }

    // =============================================================================
    // PRUEBAS DE BONDAD DE AJUSTE
    // =============================================================================

    /**
     * Prueba de Huecos (Gap Test)
     * Evalúa la independencia de números aleatorios
     */
    performGapTest(alpha, beta, n) {
        const numbers = this.generateLCG(123456789, 1664525, 1013904223, 2**32, n);
        const gaps = [];
        let currentGap = 0;
        
        // Encontrar huecos entre alpha y beta
        for (let i = 0; i < numbers.length; i++) {
            if (numbers[i] >= alpha && numbers[i] <= beta) {
                if (currentGap > 0) {
                    gaps.push(currentGap);
                }
                currentGap = 0;
            } else {
                currentGap++;
            }
        }
        
        // Calcular frecuencias observadas
        const maxGap = Math.max(...gaps);
        const observedFreq = new Array(maxGap + 1).fill(0);
        
        gaps.forEach(gap => {
            observedFreq[gap]++;
        });
        
        // Calcular frecuencias esperadas
        const p = beta - alpha; // Probabilidad de estar en el intervalo
        const expectedFreq = [];
        let chiSquare = 0;
        
        for (let i = 0; i < observedFreq.length; i++) {
            const expected = gaps.length * p * Math.pow(1 - p, i);
            expectedFreq.push(expected);
            
            if (expected > 0) {
                chiSquare += Math.pow(observedFreq[i] - expected, 2) / expected;
            }
        }
        
        const degreesOfFreedom = observedFreq.length - 1;
        const pValue = this.chiSquarePValue(chiSquare, degreesOfFreedom);
        
        this.data.gapTest = {
            chiSquare,
            degreesOfFreedom,
            pValue,
            gaps,
            observedFreq,
            expectedFreq
        };
        
        return this.data.gapTest;
    }

    /**
     * Prueba Chi-Cuadrado para uniformidad
     */
    performChiSquareTest(intervals, n) {
        const numbers = this.generateLCG(123456789, 1664525, 1013904223, 2**32, n);
        const observedFreq = new Array(intervals).fill(0);
        
        // Contar frecuencias observadas
        numbers.forEach(num => {
            const interval = Math.floor(num * intervals);
            if (interval < intervals) {
                observedFreq[interval]++;
            }
        });
        
        // Calcular frecuencias esperadas
        const expectedFreq = n / intervals;
        let chiSquare = 0;
        
        for (let i = 0; i < intervals; i++) {
            chiSquare += Math.pow(observedFreq[i] - expectedFreq, 2) / expectedFreq;
        }
        
        const degreesOfFreedom = intervals - 1;
        const pValue = this.chiSquarePValue(chiSquare, degreesOfFreedom);
        
        this.data.chiSquareTest = {
            chiSquare,
            degreesOfFreedom,
            pValue,
            observedFreq,
            expectedFreq: expectedFreq
        };
        
        return this.data.chiSquareTest;
    }

    // =============================================================================
    // SIMULACIÓN DE SISTEMAS
    // =============================================================================

    /**
     * Simulación Monte Carlo para estimar π
     */
    simulateMonteCarlo(n) {
        const points = [];
        let insideCircle = 0;
        
        for (let i = 0; i < n; i++) {
            const x = Math.random() * 2 - 1; // [-1, 1]
            const y = Math.random() * 2 - 1; // [-1, 1]
            const distance = Math.sqrt(x * x + y * y);
            
            points.push({ x, y, inside: distance <= 1 });
            if (distance <= 1) insideCircle++;
        }
        
        const piEstimate = (4 * insideCircle) / n;
        const error = Math.abs(piEstimate - Math.PI);
        
        this.data.monteCarlo = {
            piEstimate,
            error,
            points,
            insideCircle,
            totalPoints: n
        };
        
        return this.data.monteCarlo;
    }

    /**
     * Simulación de sistema de colas M/M/1
     */
    simulateQueue(arrivalRate, serviceRate, simulationTime) {
        const events = [];
        let currentTime = 0;
        let queueLength = 0;
        let serverBusy = false;
        let totalCustomers = 0;
        let totalWaitTime = 0;
        let totalServiceTime = 0;
        
        // Generar eventos de llegada
        let nextArrival = -Math.log(Math.random()) / arrivalRate;
        
        while (currentTime < simulationTime) {
            if (!serverBusy && queueLength > 0) {
                // Iniciar servicio
                serverBusy = true;
                const serviceTime = -Math.log(Math.random()) / serviceRate;
                totalServiceTime += serviceTime;
                events.push({
                    time: currentTime,
                    type: 'service_start',
                    queueLength: queueLength,
                    serviceTime: serviceTime
                });
                
                currentTime += serviceTime;
                queueLength--;
                serverBusy = false;
                
                events.push({
                    time: currentTime,
                    type: 'service_end',
                    queueLength: queueLength
                });
            } else if (nextArrival <= simulationTime) {
                // Llegada de cliente
                currentTime = nextArrival;
                totalCustomers++;
                queueLength++;
                totalWaitTime += queueLength * (nextArrival - (events.length > 0 ? events[events.length - 1].time : 0));
                
                events.push({
                    time: currentTime,
                    type: 'arrival',
                    queueLength: queueLength
                });
                
                nextArrival = currentTime + (-Math.log(Math.random()) / arrivalRate);
            } else {
                break;
            }
        }
        
        const avgQueueLength = totalWaitTime / simulationTime;
        const avgWaitTime = totalWaitTime / totalCustomers;
        const utilization = totalServiceTime / simulationTime;
        
        this.data.queueSimulation = {
            events,
            avgQueueLength,
            avgWaitTime,
            utilization,
            totalCustomers,
            simulationTime
        };
        
        return this.data.queueSimulation;
    }

    // =============================================================================
    // FUNCIONES AUXILIARES
    // =============================================================================

    /**
     * Calcula estadísticas básicas de un conjunto de números
     */
    calculateStats(numbers) {
        const n = numbers.length;
        const mean = numbers.reduce((sum, x) => sum + x, 0) / n;
        const variance = numbers.reduce((sum, x) => sum + Math.pow(x - mean, 2), 0) / (n - 1);
        const stdDev = Math.sqrt(variance);
        const min = Math.min(...numbers);
        const max = Math.max(...numbers);
        
        return { n, mean, variance, stdDev, min, max };
    }

    /**
     * Aproximación del p-valor para chi-cuadrado
     */
    chiSquarePValue(chiSquare, df) {
        // Aproximación simple usando la función gamma incompleta
        if (df <= 0) return 0;
        if (chiSquare <= 0) return 1;
        
        // Aproximación usando la distribución normal para df grandes
        if (df > 30) {
            const z = Math.sqrt(2 * chiSquare) - Math.sqrt(2 * df - 1);
            return 1 - this.normalCDF(z);
        }
        
        // Para df pequeños, usar aproximación
        const x = chiSquare / 2;
        let sum = 0;
        let term = 1;
        
        for (let i = 0; i < 100; i++) {
            sum += term;
            term *= x / (df / 2 + i);
            if (term < 1e-10) break;
        }
        
        return 1 - sum * Math.exp(-x) / this.gamma(df / 2);
    }

    /**
     * Función gamma aproximada
     */
    gamma(z) {
        if (z < 0.5) {
            return Math.PI / (Math.sin(Math.PI * z) * this.gamma(1 - z));
        }
        
        z -= 1;
        let x = 0.99999999999980993;
        const coefficients = [
            676.5203681218851, -1259.1392167224028, 771.32342877765313,
            -176.61502916214059, 12.507343278686905, -0.13857109526572012,
            9.9843695780195716e-6, 1.5056327351493116e-7
        ];
        
        for (let i = 0; i < coefficients.length; i++) {
            x += coefficients[i] / (z + i + 1);
        }
        
        const t = z + coefficients.length - 0.5;
        return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
    }

    /**
     * Función de distribución acumulativa normal estándar
     */
    normalCDF(x) {
        return 0.5 * (1 + this.erf(x / Math.sqrt(2)));
    }

    /**
     * Función error aproximada
     */
    erf(x) {
        const a1 = 0.254829592;
        const a2 = -0.284496736;
        const a3 = 1.421413741;
        const a4 = -1.453152027;
        const a5 = 1.061405429;
        const p = 0.3275911;
        
        const sign = x >= 0 ? 1 : -1;
        x = Math.abs(x);
        
        const t = 1.0 / (1.0 + p * x);
        const y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
        
        return sign * y;
    }

    /**
     * Crea histograma para visualización
     */
    createHistogram(numbers, bins = 30) {
        const min = Math.min(...numbers);
        const max = Math.max(...numbers);
        const binWidth = (max - min) / bins;
        const histogram = new Array(bins).fill(0);
        const binLabels = [];
        
        for (let i = 0; i < bins; i++) {
            binLabels.push((min + i * binWidth).toFixed(2));
        }
        
        numbers.forEach(num => {
            const binIndex = Math.min(Math.floor((num - min) / binWidth), bins - 1);
            histogram[binIndex]++;
        });
        
        return { histogram, binLabels, binWidth };
    }
}

// Instancia global
const algorithms = new SimulationAlgorithms();
