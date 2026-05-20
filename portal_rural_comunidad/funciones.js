// ========================
// CONFIGURACIÓN GENERAL
// ========================

const GENAI_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

// ========================
// FUNCIONES DE LOGIN
// ========================

function initLogin() {
    const loginBtn = document.getElementById('login-btn');
    if (loginBtn) {
        loginBtn.addEventListener('click', handleLogin);
    }

    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    
    if (emailInput && passwordInput) {
        [emailInput, passwordInput].forEach(input => {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') handleLogin();
            });
        });
    }
}

function handleLogin() {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const errorMessage = document.querySelector('.error-message');

    if (!email || !password) {
        showError('Por favor completa todos los campos.');
        return;
    }

    if (!validateEmail(email)) {
        showError('Por favor ingresa un email válido.');
        return;
    }

    if (password.length < 4) {
        showError('La contraseña debe tener al menos 4 caracteres.');
        return;
    }

    // Simulación de login exitoso
    hideLoginSection();
    showMainContent();
}

function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function showError(message) {
    const errorMessage = document.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.textContent = message;
        errorMessage.style.display = 'block';
        setTimeout(() => {
            errorMessage.style.display = 'none';
        }, 4000);
    }
}

function hideLoginSection() {
    const loginSection = document.getElementById('login-section');
    if (loginSection) {
        loginSection.style.display = 'none';
    }
}

function showMainContent() {
    const mainContent = document.getElementById('main-content');
    if (mainContent) {
        mainContent.classList.add('visible');
    }
}

// ========================
// FUNCIONES DE NAVEGACIÓN
// ========================

function initNavigation() {
    // Botón de WhatsApp
    const whatsappBtn = document.getElementById('whatsapp-btn');
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', () => {
            window.open('https://wa.me/1234567890?text=Hola%20Portal%20Agrícola%20La%20Esperanza', '_blank');
        });
    }

    // Botón de IA
    const iaBtn = document.getElementById('ia-btn');
    if (iaBtn) {
        iaBtn.addEventListener('click', () => {
            window.location.href = 'chat-ia.html';
        });
    }

    // Botones de productos
    const productButtons = document.querySelectorAll('.btn-producto');
    productButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const href = button.getAttribute('href');
            if (href) {
                window.location.href = href;
            }
        });
    });
}

// ========================
// FUNCIONES DE CHAT IA
// ========================

let chatHistory = [];
let lastRequestTime = 0;
const REQUEST_DELAY = 1000; // 1 segundo entre solicitudes
const MAX_RETRIES = 3;
const responseCache = new Map(); // Caché para respuestas

// Contexto de productos del portal
const PRODUCTS_CONTEXT = `Eres un asistente agrícola del Portal Agrícola La Esperanza. Tienes el siguiente conocimiento sobre nuestros productos:

🌾 PORTAL AGRÍCOLA LA ESPERANZA
Conectando comunidades rurales con oportunidades

NUESTROS PRODUCTOS:

☕ CAFÉ ORGÁNICO DE MONTAÑA
- 100% Orgánico certificado
- Altitud de cultivo: 1200-1800 msnm
- Cosecha manual seleccionada
- Secado natural al sol
- Ausencia de químicos sintéticos
- Sabor intenso con notas florales
- Cultivado con técnicas ancestrales combinadas con conocimientos modernos

🌽 MAÍZ PREMIUM DE PRIMERA CALIDAD
- Variedades: Blanco y Amarillo
- Rendimiento: 90+ sacos/hectárea
- Grano uniforme y de buen tamaño
- Bajo contenido de plagas y enfermedades
- Humedad controlada para almacenamiento
- Certificado fitosanitario
- Disponible en sacos de 50 kg, granel y costales personalizados
- Mínimo de pedido: 1000 kg

🐄 GANADO BOVINO PREMIUM
- Razas seleccionadas: Brahman, Cebu, Angus
- Alimentación 100% pastos naturales
- Cuidados veterinarios completos
- Libre de antibióticos promotores de crecimiento
- Excelente índice de ganancia de peso
- Certificaciones de sanidad animal
- Disponibles: terneros, novillas y machos para reproducción y engorde

🥛 LECHE FRESCA DE ALTA CALIDAD
- Ordeño higiénico con estándares internacionales
- Contenido graso: 3.5-4.0%
- Proteína: 3.2-3.4%
- Lactosa: 4.6-4.8%
- Entrega fresca diariamente
- Análisis bacteriológico certificado
- Ideal para consumo directo, quesos, yogur, mantequilla y derivados lácteos

🍌 PLÁTANO FRESCO Y DELICIOSO
- Variedad criolla mejorada
- Calibre uniforme: 4-5 dedos por racimo
- Recolección manual en punto óptimo
- Alto contenido de potasio y vitaminas
- Ciclo de maduración controlado
- Empaque higiénico con bolsas de polietileno
- Variedades: Verde (para freír), Maduro (consumo fresco), Pintón (punto intermedio)
- Disponible en cajas de 20-25 kg

🥔 YUCA SELECTA Y NUTRITIVA
- Variedades: Yuca amarilla y blanca
- Contenido de almidón: 28-32%
- Raíces grandes y uniformes
- Bajo contenido de ácido cianhídrico
- Ciclo de cultivo: 10-12 meses
- Rendimiento: 20-25 toneladas/hectárea
- Usos: Consumo fresco, almidón, harina, productos derivados
- Disponible en cajas de 40-50 kg, almacenamiento 3 meses

Responde siempre en español, de manera amable y profesional. Si el usuario pregunta sobre nuestros productos, proporciona detalles específicos. Si tiene preguntas sobre otros temas agrícolas, ofrece asesoramiento técnico. Para pedidos, sugiere contactar por WhatsApp.`;

async function initChat() {
    const sendBtn = document.getElementById('send-btn');
    const chatInput = document.getElementById('chat-input');

    if (sendBtn) {
        sendBtn.addEventListener('click', handleSendMessage);
    }

    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
            }
        });
    }

    // Mensaje de bienvenida
    displayMessage('Hola, soy tu asistente agrícola. Estoy aquí para ayudarte con consejos técnicos sobre cultivos y ganadería. ¿En qué puedo ayudarte?', 'ia');
}

async function handleSendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();

    if (!message) return;

    // Mostrar mensaje del usuario
    displayMessage(message, 'user');
    input.value = '';

    // Mostrar indicador de escritura
    const sendBtn = document.getElementById('send-btn');
    const originalText = sendBtn.textContent;
    sendBtn.disabled = true;
    sendBtn.innerHTML = '<span class="loading-spinner"></span>';

    try {
        const response = await getAIResponse(message);
        displayMessage(response, 'ia');
    } catch (error) {
        console.error('Error:', error);
        let errorMessage = 'Lo siento, hubo un error al procesar tu solicitud.';
        
        if (error.message === 'API_KEY_NOT_SET') {
            errorMessage = '🔑 API Key no configurada.\n\n' +
                          'Pasos para obtenerla gratis:\n' +
                          '1️⃣ Ve a: https://console.groq.com\n' +
                          '2️⃣ Crea una cuenta (es gratis)\n' +
                          '3️⃣ Copia tu API Key\n' +
                          '4️⃣ Reemplaza "tu_api_key_groq_aqui" en funciones.js\n\n' +
                          '⚡ Groq es COMPLETAMENTE GRATIS y muy rápido!';
        } else if (error.message === '429_RATE_LIMIT') {
            errorMessage = '⏱️ Límite de velocidad alcanzado.\n\n' +
                          'Espera 30 segundos e intenta de nuevo. Groq ofrece cuota generosa para uso gratuito.';
        }
        
        displayMessage(errorMessage, 'ia');
    } finally {
        sendBtn.disabled = false;
        sendBtn.textContent = originalText;
        input.focus();
    }
}

// Controlar velocidad de solicitudes
async function waitForRateLimit() {
    const now = Date.now();
    const timeSinceLastRequest = now - lastRequestTime;
    if (timeSinceLastRequest < REQUEST_DELAY) {
        await new Promise(resolve => setTimeout(resolve, REQUEST_DELAY - timeSinceLastRequest));
    }
    lastRequestTime = Date.now();
}

// Reintentar con backoff exponencial
async function getAIResponseWithRetry(userMessage, attempt = 1) {
    if (API_KEY === 'tu_api_key_groq_aqui') {
        throw new Error('API_KEY_NOT_SET');
    }

    // Esperar entre solicitudes para evitar límite de velocidad
    await waitForRateLimit();

    const cacheKey = userMessage.toLowerCase().trim();
    if (responseCache.has(cacheKey)) {
        console.log('Usando respuesta en caché');
        return responseCache.get(cacheKey);
    }

    // Convertir historial de Gemini a formato OpenAI/Groq
    const messages = [];
    
    // Agregar contexto del sistema con información de productos
    messages.push({
        role: 'system',
        content: PRODUCTS_CONTEXT
    });
    
    // Agregar historial previo
    for (const item of chatHistory) {
        if (item.role === 'user') {
            messages.push({
                role: 'user',
                content: item.parts[0].text
            });
        } else if (item.role === 'model') {
            messages.push({
                role: 'assistant',
                content: item.parts[0].text
            });
        }
    }
    
    // Agregar nuevo mensaje
    messages.push({
        role: 'user',
        content: userMessage
    });

    const requestBody = {
        model: 'llama-3.3-70b-versatile',
        messages: messages,
        temperature: 0.7,
        max_tokens: 1024,
        top_p: 0.95
    };

    try {
      const response = await fetch('/api/chat', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        message: userMessage,
        history: chatHistory
    })
});

        // Manejo específico del error 429
        if (response.status === 429) {
            if (attempt < MAX_RETRIES) {
                const waitTime = Math.pow(2, attempt) * 1000;
                console.log(`Límite de velocidad (429). Reintentando en ${waitTime / 1000}s (intento ${attempt}/${MAX_RETRIES})...`);
                await new Promise(resolve => setTimeout(resolve, waitTime));
                return getAIResponseWithRetry(userMessage, attempt + 1);
            } else {
                throw new Error('429_RATE_LIMIT');
            }
        }

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(`API Error: ${response.status} - ${errorData.error?.message || 'Unknown error'}`);
        }

        const data = await response.json();
        const aiMessage = data.choices[0].message.content;

        // Guardar en historial
        chatHistory.push({
            role: 'user',
            parts: [{ text: userMessage }]
        });

        chatHistory.push({
            role: 'model',
            parts: [{ text: aiMessage }]
        });

        // Guardar en caché
        responseCache.set(cacheKey, aiMessage);

        return aiMessage;
    } catch (error) {
        throw error;
    }
}

async function getAIResponse(userMessage) {
    return getAIResponseWithRetry(userMessage, 1);
}

function displayMessage(text, sender) {
    const messagesArea = document.getElementById('messages-area');
    if (!messagesArea) return;

    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    messageDiv.textContent = text;
    messageDiv.style.wordWrap = 'break-word';
    messageDiv.style.whiteSpace = 'pre-wrap';

    messagesArea.appendChild(messageDiv);
    messagesArea.scrollTop = messagesArea.scrollHeight;
}

// ========================
// VALIDACIONES DE FORMULARIOS
// ========================

function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return true;

    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#d32f2f';
            isValid = false;
        } else {
            input.style.borderColor = '#d4edda';
        }
    });

    return isValid;
}

// ========================
// INICIALIZACIÓN
// ========================

document.addEventListener('DOMContentLoaded', () => {
    initLogin();
    initNavigation();

    // Inicializar chat si estamos en la página de chat
    if (document.getElementById('messages-area')) {
        initChat();
    }
});

// Función para cerrar sesión (opcional)
function logout() {
    localStorage.removeItem('userEmail');
    location.reload();
}
