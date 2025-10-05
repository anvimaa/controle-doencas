import { error, fail, redirect } from '@sveltejs/kit';
import { getCasoById, updateCaso } from '$lib/services/casosService';
import { getBairros } from '$lib/services/bairrosService';
import { Genero, Status } from '@prisma/client';

export async function load({ params }) {
    try {
        const id = parseInt(params.id);
        if (isNaN(id)) {
            throw error(400, 'ID inválido');
        }

        const caso = await getCasoById(id);
        if (!caso) {
            throw error(404, 'Caso não encontrado');
        }

        const bairros = await getBairros();

        return {
            caso,
            bairros
        };
    } catch (err) {
        console.error('Erro ao carregar caso:', err);
        throw error(500, 'Erro ao carregar caso');
    }
}

export const actions = {
    default: async ({ request, params }) => {
        const id = parseInt(params.id);

        const data = await request.formData();
        const nome = data.get('nome') as string;
        const telefone = data.get('telefone') as string;
        const bairroId = parseInt(data.get('bairro') as string);
        const observacoes = data.get('observacoes') as string;
        const status = data.get('status') as Status;
        const genero = data.get('genero') as Genero;

        // Validação
        if (!nome) {
            return fail(400, { error: 'Nome do paciente é obrigatório' });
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
                genero
            };

            await updateCaso(id, casoData);

            // Redirecionar para a lista de casos após atualização
            return { success: true }
        } catch (error) {
            console.error('Erro ao atualizar caso:', error);
            return fail(500, { error: 'Erro ao atualizar caso' });
        }
    }
};