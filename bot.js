/**
 * ExpoHogar 2026 - Backend Chat Logic
 */

// Simple In-Memory State Storage (For demo purposes only)
// In production, use Redis or a Database
const userStates = {};

const properties = [
    { title: "Residencial Altos del Prado", type: "Apartamento", price: "$120,000" },
    { title: "Torre Crystal", type: "Penthouse", price: "$250,000" },
    { title: "Villas del Bosque", type: "Casa", price: "$180,000" },
    { title: "Loft Industrial 90", type: "Apartamento", price: "$95,000" }
];

async function processMessage(from, text) {
    // Initialize state if new user
    if (!userStates[from]) {
        userStates[from] = { step: 'GREETING', data: {} };
    }

    const state = userStates[from];
    const lowerInput = text.toLowerCase().trim();
    let response = "";

    // Reset command
    if (lowerInput === 'reset' || lowerInput === 'hola') {
        state.step = 'GREETING';
    }

    switch (state.step) {
        case 'GREETING':
            response = "¡Hola! 👋 Bienvenido al Asistente Virtual de ExpoHogar 2026.\n\nSoy tu asesor digital. ¿Cómo te llamas?";
            state.step = 'NAME';
            break;

        case 'NAME':
            state.data.name = text;
            response = `Un gusto, ${text}! 😊\n\n¿Qué estás buscando hoy? (Ej: Apartamento, Casa, Inversión)`;
            state.step = 'QUALIFYING';
            break;

        case 'QUALIFYING':
            state.data.type = text;
            response = "Excelente. Tenemos buenas opciones en esa categoría.\n\n¿Cuál es tu presupuesto aproximado? (Ej: $100k - $150k)";
            state.step = 'BUDGET';
            break;

        case 'BUDGET':
            state.data.budget = text;

            // Simulation of searching
            const rec = properties[Math.floor(Math.random() * properties.length)];
            response = `Entendido. Basado en eso, te recomiendo:\n\n🏠 *${rec.title}*\n📍 ${rec.type}\n💲 ${rec.price}\n\n¿Te gustaría agendar una visita para verlo?`;

            state.step = 'CLOSING';
            break;

        case 'CLOSING':
            if (lowerInput.includes('si') || lowerInput.includes('claro') || lowerInput.includes('ok')) {
                response = "¡Perfecto! 📅\n\nUn agente humano te contactará a este mismo número para confirmar la hora. ¡Gracias por tu interés!";
                state.step = 'DONE';
            } else {
                response = "Entiendo. Si deseas ver más opciones, escribe 'reset' para empezar de nuevo.";
            }
            break;

        case 'DONE':
            response = "Tu solicitud ya fue registrada. Escribe 'reset' si quieres hacer otra consulta.";
            break;

        default:
            response = "No entendí eso. Escribe 'reset' para empezar de nuevo.";
            break;
    }

    return response;
}

module.exports = { processMessage };
