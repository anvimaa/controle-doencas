import { error, fail, redirect } from '@sveltejs/kit';
import { getBairroById, updateBairro } from '$lib/services/bairrosService';

export async function load({ params }) {
    try {
        const id = parseInt(params.id);
        if (isNaN(id)) {
            throw error(400, 'ID inválido');
        }

        const bairro = await getBairroById(id);
        if (!bairro) {
            throw error(404, 'Bairro não encontrado');
        }

        return {
            bairro
        };
    } catch (err) {
        console.error('Erro ao carregar bairro:', err);
        throw error(500, 'Erro ao carregar bairro');
    }
}

export const actions = {
    default: async ({ request, params }) => {
        const id = parseInt(params.id);

        const data = await request.formData();
        const nome = data.get('nome') as string;
        const populacao = data.get('populacao') as string;

        // Validação
        if (!nome) {
            return fail(400, { error: 'Nome do bairro é obrigatório' });
        }

        try {
            const bairroData = {
                nome,
                populacao: populacao ? parseInt(populacao) : null
            };

            await updateBairro(id, bairroData);

            // Redirecionar para a lista de bairros após atualização
            throw redirect(303, '/bairros');
        } catch (error) {
            console.error('Erro ao atualizar bairro:', error);
            return fail(500, { error: 'Erro ao atualizar bairro' });
        }
    }
};