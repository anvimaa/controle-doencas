import { getCasos } from '$lib/services/casosService';
import { getBairros } from '$lib/services/bairrosService';
import { getContactos } from '$lib/services/contactosService';

export async function load() {
    try {
        const [casos, bairros, contactos] = await Promise.all([
            getCasos(),
            getBairros(),
            getContactos()
        ]);

        return {
            casos,
            bairros,
            contactos
        };
    } catch (error) {
        console.error('Error loading report data:', error);
        return {
            casos: [],
            bairros: [],
            contactos: []
        };
    }
}