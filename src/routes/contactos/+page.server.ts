import { fail } from '@sveltejs/kit';
import { getContactos, deleteContacto } from '$lib/services/contactosService';

export async function load() {
    try {
        const contactos = await getContactos();

        return {
            contactos
        };
    } catch (error) {
        console.error('Erro ao carregar contactos:', error);
        return {
            contactos: []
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
            await deleteContacto(id);
            return { success: true };
        } catch (error) {
            console.error('Erro ao excluir contacto:', error);
            return fail(500, { error: 'Erro ao excluir contacto' });
        }
    }
};