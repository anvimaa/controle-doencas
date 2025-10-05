import { fail, redirect } from '@sveltejs/kit';
import { getBairros } from '$lib/services/bairrosService';
import { createCaso } from '$lib/services/casosService';
import { Genero, Status } from '@prisma/client';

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
    default: async ({ request }) => {
        const data = await request.formData();
        const nome = data.get('nome') as string;
        const telefone = data.get('telefone') as string;
        const bairroId = parseInt(data.get('bairro') as string);
        const observacoes = data.get('observacoes') as string;
        const status = data.get('status') as Status;
        const genero = data.get('genero') as Genero;

        // Validação
        if (!nome || !genero) {
            return fail(400, { error: 'Nome e Genero do paciente são obrigatórios' });
        }

        if (isNaN(bairroId)) {
            return fail(400, { error: 'Bairro é obrigatório' });
        }

        try {
            const casoData = {
                nome,
                telefone: telefone || null,
                bairroId,
                observacoes: observacoes || null,
                status: status || Status.ativo,
                dataNotificacao: new Date(),
                genero: genero || Genero.masculino
            };

            await createCaso(casoData);

            // Redirecionar para a lista de casos após criação
            return { success: true }
        } catch (error) {
            console.error('Erro ao criar caso:', error);
            return fail(500, { error: 'Erro ao criar caso' });
        }
    }
};