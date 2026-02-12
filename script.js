// Imágenes para cada pantalla
const images = {
    question: './1.gif',  // Primera pregunta
    confirm1: './2.gif',  // ¿Estás segura?
    confirm2: './3.gif',  // ¿De verdad?
    confirm3: './4.gif',  // ¡No me dejes opción!
    escape: './4.gif'     // Última oportunidad (reutilizamos la 4)
};

// Variables para el modo escape
let escapeCount = 0;
let buttonSize = 100;

// Función para cambiar de pantalla
function showScreen(screenId) {
    // Ocultar todas las pantallas
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });

    // Mostrar la pantalla seleccionada
    document.getElementById(screenId).classList.add('active');
}

// Mostrar la primera pregunta
function showQuestion() {
    document.getElementById('question-image').src = images.question;
    showScreen('screen-question');
}

// Manejar el primer "No"
function handleNo() {
    document.getElementById('confirm1-image').src = images.confirm1;
    showScreen('screen-confirm1');
}

// Manejar el segundo "No"
function handleNo2() {
    document.getElementById('confirm2-image').src = images.confirm2;
    showScreen('screen-confirm2');
}

// Manejar el tercer "No"
function handleNo3() {
    document.getElementById('confirm3-image').src = images.confirm3;
    showScreen('screen-confirm3');
}

// Iniciar modo escape
function startEscapeMode() {
    document.getElementById('escape-image').src = images.escape;
    showScreen('screen-escape');
    escapeCount = 0;
    buttonSize = 100;

    // Iniciar el tracking del botón
    setTimeout(() => {
        setupEscapeButton();
    }, 100);
}

function setupEscapeButton() {
    const noButton = document.getElementById('btn-no-escape');
    let lastEscapeTime = 0;
    const escapeDelay = 300; // Mínimo 300ms entre escapes

    function tryEscape() {
        const now = Date.now();
        if (now - lastEscapeTime < escapeDelay) {
            return; // Ignorar si fue muy reciente
        }
        lastEscapeTime = now;
        escapeButton();
    }

    // Para desktop - mouseenter
    noButton.addEventListener('mouseenter', tryEscape);

    // Para móvil - solo cuando tocan directamente el botón
    noButton.addEventListener('touchstart', (e) => {
        e.preventDefault();
        tryEscape();
    });

    noButton.addEventListener('click', (e) => {
        e.preventDefault();
        tryEscape();
    });
}

// Función para hacer que el botón "No" escape
function escapeButton() {
    const noButton = document.getElementById('btn-no-escape');
    const yesButton = document.getElementById('btn-yes-big');

    escapeCount++;

    // Reducir el tamaño del botón "No" proporcionalmente usando scale
    buttonSize = Math.max(30, buttonSize - 5); // No dejar que baje de 30%, y reducir más lento
    const scaleFactor = buttonSize / 100;

    // Usar transform scale para mantener las proporciones
    noButton.style.transform = 'scale(' + scaleFactor + ')';

    // Posición aleatoria dentro de la card
    const card = document.querySelector('#screen-escape .card');
    const cardRect = card.getBoundingClientRect();
    const buttonWidth = (noButton.offsetWidth || 60) * scaleFactor;
    const buttonHeight = (noButton.offsetHeight || 30) * scaleFactor;

    const maxX = cardRect.width - buttonWidth - 40;
    const maxY = cardRect.height - buttonHeight - 40;

    const randomX = Math.max(10, Math.random() * Math.max(0, maxX));
    const randomY = Math.max(10, Math.random() * Math.max(0, maxY));

    noButton.style.left = randomX + 'px';
    noButton.style.top = randomY + 'px';

    // Después de muchos intentos, reducir opacidad gradualmente
    if (escapeCount > 15) {
        const opacity = Math.max(0.1, 1 - (escapeCount - 15) * 0.15);
        noButton.style.opacity = opacity;

        // Solo deshabilitar cuando sea casi invisible
        if (opacity <= 0.2) {
            noButton.style.pointerEvents = 'none';
        }

        // Hacer el botón "Sí" aún más grande y centrado
        yesButton.style.padding = '35px 80px';
        yesButton.style.fontSize = '2.2rem';
    }
}

// Manejar el "Sí"
function handleYes() {
    showScreen('screen-final');
    createFireworks();
}

// Crear fuegos artificiales de corazones
function createFireworks() {
    const container = document.getElementById('fireworks');
    const hearts = ['💕', '💖', '💗', '💓', '💝', '❤️', '💘'];

    // Crear múltiples fuegos artificiales
    setInterval(() => {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const firework = document.createElement('div');
                firework.className = 'firework';
                firework.textContent = hearts[Math.floor(Math.random() * hearts.length)];

                // Posición aleatoria
                firework.style.left = Math.random() * 100 + '%';
                firework.style.top = Math.random() * 100 + '%';

                container.appendChild(firework);

                // Eliminar después de la animación
                setTimeout(() => {
                    firework.remove();
                }, 1500);
            }, i * 100);
        }
    }, 800);
}

// Prevenir el clic derecho y la selección de texto (opcional)
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('selectstart', e => e.preventDefault());
