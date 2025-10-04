import { getDashboardData } from '$lib/services/dashboardService';
import { getCasosPorBairro } from '$lib/services/casosService';

export async function load() {
    try {
        const dashboardData = await getDashboardData();
        const casosPorBairro = await getCasosPorBairro();

        return {
            dashboardData,
            casosPorBairro
        };
    } catch (error) {
        console.error('Erro ao carregar dados do relatório:', error);
        return {
            dashboardData: null,
            casosPorBairro: []
        };
    }
}