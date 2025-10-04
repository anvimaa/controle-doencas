import { getDashboardData } from '$lib/services/dashboardService';

export async function load() {
    try {
        const dashboardData = await getDashboardData();

        return {
            dashboardData
        };
    } catch (error) {
        console.error('Erro ao carregar dados do dashboard:', error);
        return {
            dashboardData: null
        };
    }
}