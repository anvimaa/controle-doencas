import { error, fail, redirect } from '@sveltejs/kit';
import { getContactoById, updateContacto } from '$lib/services/contactosService';
import { getCasos } from '$lib/services/casosService';
import { StatusContacto } from '@prisma/client';

export async function load({ params }) {
    try {
        const id = parseInt(params.id);
        if (isNaN(id)) {
            throw error(400, 'ID inválido');
        }

        const contacto = await getContactoById(id);
        if (!contacto) {
            throw error(404, 'Contacto não encontrado');
        }

        const casos = await getCasos();

        return {
            contacto,
            casos
        };
    } catch (err) {
        console.error('Erro ao carregar contacto:', err);
        throw error(500, 'Erro ao carregar contacto');
    }
}

export const actions = {
    default: async ({ request, params }) => {
        const id = parseInt(params.id);

        const data = await request.formData();
        const nome = data.get('nome') as string;
        const telefone = data.get('telefone') as string;
        const casoId = parseInt(data.get('caso') as string);
        const status = data.get('status') as StatusContacto;

        // Validação
        if (!nome) {
            return fail(400, { error: 'Nome do contacto é obrigatório' });
        }

        if (isNaN(casoId)) {
            return fail(400, { error: 'Caso é obrigatório' });
        }

        try {
            const contactoData = {
                nome,
                telefone: telefone || null,
                casoId,
                status: status || StatusContacto.monitoramento
            };

            await updateContacto(id, contactoData);

            // Redirecionar para a lista de contactos após atualização
            throw redirect(303, '/contactos');
        } catch (error) {
            console.error('Erro ao atualizar contacto:', error);
            return fail(500, { error: 'Erro ao atualizar contacto' });
        }
    }
};