  // --- SELECCIÓN DE ELEMENTOS DEL DOM ---
        const fractionCanvas = document.getElementById('fractionCanvas');
        const ctx = fractionCanvas.getContext('2d');
        const numeratorInput = document.getElementById('numeratorInput');
        const denominatorInput = document.getElementById('denominatorInput');
        const verifyButton = document.getElementById('verifyButton');
        const resultElement = document.getElementById('result');
        const correctCountElement = document.getElementById('correctCount');
        const incorrectCountElement = document.getElementById('incorrectCount');
        const accuracyPercentageElement = document.getElementById('accuracyPercentage');

        // --- ESTADO DEL JUEGO ---
        let currentFraction = {};
        let correctCount = 0;
        let incorrectCount = 0;

        // --- LÓGICA DEL JUEGO ---

        /**
         * Genera una fracción propia aleatoria.
         */
        function generateRandomFraction() {
            const denominator = Math.floor(Math.random() * 11) + 2; // Denominador entre 2 y 12
            const numerator = Math.floor(Math.random() * (denominator - 1)) + 1;
            return { numerator, denominator };
        }

        /**
         * Dibuja la representación visual de la fracción en el canvas.
         */
        function drawFractionShape(numerator, denominator) {
            ctx.clearRect(0, 0, fractionCanvas.width, fractionCanvas.height);
            const canvasWidth = fractionCanvas.width;
            const barHeight = 60;
            const yPos = (fractionCanvas.height - barHeight) / 2;
            const segmentWidth = canvasWidth / denominator;
            ctx.fillStyle = "#34d399";
            ctx.fillRect(0, yPos, segmentWidth * numerator, barHeight);
            ctx.strokeStyle = "#94a3b8";
            ctx.lineWidth = 3;
            ctx.strokeRect(0, yPos, canvasWidth, barHeight);
            ctx.lineWidth = 2;
            for (let i = 1; i < denominator; i++) {
                const xPos = i * segmentWidth;
                ctx.beginPath();
                ctx.moveTo(xPos, yPos);
                ctx.lineTo(xPos, yPos + barHeight);
                ctx.stroke();
            }
        }

        /**
         * Actualiza el marcador de precisión.
         */
        function updateAccuracy() {
            const total = correctCount + incorrectCount;
            if (total === 0) {
                accuracyPercentageElement.textContent = '0%';
                return;
            }
            const percentage = Math.round((correctCount / total) * 100);
            accuracyPercentageElement.textContent = `${percentage}%`;
        }
        
        /**
         * Inicia una nueva ronda del juego.
         */
        function startNewRound() {
            currentFraction = generateRandomFraction();
            drawFractionShape(currentFraction.numerator, currentFraction.denominator);
            resultElement.innerHTML = '';
            numeratorInput.value = '';
            denominatorInput.value = '';
            numeratorInput.focus();
        }

        /**
         * Verifica la respuesta del usuario.
         */
        function checkAnswer() {
            const userNumerator = parseInt(numeratorInput.value, 10);
            const userDenominator = parseInt(denominatorInput.value, 10);

            if (userNumerator === currentFraction.numerator && userDenominator === currentFraction.denominator) {
                resultElement.innerHTML = `<p class="text-green-600">¡Correcto! ✨</p>`;
                correctCount++;
                correctCountElement.textContent = correctCount;
                setTimeout(startNewRound, 1200);
            } else {
                const correctFractionStr = `${currentFraction.numerator}/${currentFraction.denominator}`;
                resultElement.innerHTML = `<p class="text-red-600">Incorrecto. La respuesta era ${correctFractionStr}.</p>`;
                incorrectCount++;
                incorrectCountElement.textContent = incorrectCount;
                setTimeout(startNewRound, 2000);
            }
            updateAccuracy();
        }

        // --- EVENT LISTENERS ---
        verifyButton.addEventListener('click', checkAnswer);
        
        // Navegar del numerador al denominador con "Enter"
        numeratorInput.addEventListener('keyup', function(event) {
            if (event.key === 'Enter') {
                denominatorInput.focus();
            }
        });

        // Verificar la respuesta con "Enter" desde el denominador
        denominatorInput.addEventListener('keyup', function(event) {
            if (event.key === 'Enter') {
                checkAnswer();
            }
        });

        // --- INICIALIZACIÓN ---
        window.onload = startNewRound;