import { fail, redirect } from '@sveltejs/kit';
import { createBairro } from '$lib/services/bairrosService';

export const actions = {
    default: async ({ request }) => {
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

            await createBairro(bairroData);

            // Redirecionar para a lista de bairros após criação
            throw redirect(303, '/bairros');
        } catch (error) {
            console.error('Erro ao criar bairro:', error);
            return fail(500, { error: 'Erro ao criar bairro' });
        }
    }
};