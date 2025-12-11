document.addEventListener('DOMContentLoaded', () => {
    const visitCounterSpan = document.getElementById('visit-counter');

    async function fetchVisitCount() {
        if (!visitCounterSpan) return;

        try {
            // Aquesta URL és un placeholder. Hauria de ser l'endpoint de la teva API real.
            // Per exemple: https://api.teudomini.com/visits
            const response = await fetch('/visits');

            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }

            const data = await response.json();

            // Assumim que l'API retorna un objecte com { "visits": 123 }
            if (typeof data.visits !== 'undefined') {
                visitCounterSpan.textContent = data.visits;
            } else {
                visitCounterSpan.textContent = 'N/D';
            }

        } catch (error) {
            console.error("Error en obtenir el comptador de visites:", error);
            visitCounterSpan.textContent = 'Error';
        }
    }

    fetchVisitCount();
});
