import { fail, redirect } from '@sveltejs/kit';
import { getBairros, deleteBairro } from '$lib/services/bairrosService';

export async function load() {
    try {
        const bairros = await getBairros();

        return {
            bairros
        };
    } catch (error) {
        console.error('Erro ao carregar bairros:', error);
        return {
            bairros: []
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
            await deleteBairro(id);
            return { success: true };
        } catch (error) {
            console.error('Erro ao excluir bairro:', error);
            return fail(500, { error: 'Erro ao excluir bairro' });
        }
    }
};