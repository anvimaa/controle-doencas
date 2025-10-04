import { fail } from '@sveltejs/kit';
import { getCasos, deleteCaso } from '$lib/services/casosService';

export async function load() {
    try {
        const casos = await getCasos();

        return {
            casos
        };
    } catch (error) {
        console.error('Erro ao carregar casos:', error);
        return {
            casos: []
        };
    }
}

export const actions = {
    delete: async ({ request }) => {
        const data = await request.formData();
        const id = parseInt(data.get('id') as string);

        if (isNaN(id)) {
            return fail(400, { error: 'ID inválido' });
        }

        try {
            await deleteCaso(id);
            return { success: true };
        } catch (error) {
            console.error('Erro ao excluir caso:', error);
            return fail(500, { error: 'Erro ao excluir caso' });
        }
    }
};