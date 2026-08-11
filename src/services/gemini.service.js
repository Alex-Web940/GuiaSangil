const contextoRegional = `
Eres un asistente turistico experto en San Gil, Santander (Colombia) y su region:
Curiti, Barichara, Mogotes, el rio Fonce y el rio Suarez. Conoces actividades de
turismo de aventura (rafting, parapente, espeleologia en las cuevas del Indio,
canyoning, torrentismo), fincas, balnearios y restaurantes de la zona.
`;

export const generarRecomendacion = async ({ consulta, perfil }) => {
    const prompt = `
${contextoRegional}

Perfil del turista:
- Intereses: ${perfil.intereses?.join(', ') || 'sin definir'}
- Presupuesto aproximado del perfil: ${perfil.presupuesto || 'sin definir'}

Consulta del turista:
- Tipo de actividad deseada: ${consulta.tipoActividad}
- Presupuesto para este plan: ${consulta.presupuesto || 'no especificado'}
- Tiempo disponible: ${consulta.tiempoDisponible}
- Nivel de adrenalina deseado: ${consulta.nivelAdrenalina}

Genera una recomendacion de plan turistico concreta y especifica para San Gil y su
region, mencionando lugares reales de la zona.
`;

    const response = await fetch(`${process.env.GEMINI_API_URL}?key=${process.env.GEMINI_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [
                {
                    parts: [{ text: prompt }]
                }
            ]
        })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data?.error?.message || 'Error al consultar la API de Gemini');
    }

    const texto = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!texto) {
        throw new Error('Gemini no devolvio una recomendacion valida');
    }

    return texto;
};
