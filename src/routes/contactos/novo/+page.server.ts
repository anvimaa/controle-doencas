import { fail, redirect } from '@sveltejs/kit';
import { getCasos } from '$lib/services/casosService';
import { createContacto } from '$lib/services/contactosService';
import { StatusContacto } from '@prisma/client';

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
    default: async ({ request }) => {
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
                status: status || StatusContacto.monitoramento,
                dataRegisto: new Date()
            };

            await createContacto(contactoData);

            // Redirecionar para a lista de contactos após criação
            throw redirect(303, '/contactos');
        } catch (error) {
            console.error('Erro ao criar contacto:', error);
            return fail(500, { error: 'Erro ao criar contacto' });
        }
    }
};