import { PrismaClient } from '@prisma/client';
import { StatusContacto } from '@prisma/client';

const prisma = new PrismaClient();

export interface Contacto {
    id: number;
    dataRegisto: Date;
    status: StatusContacto;
    nome: string;
    telefone: string | null;
    casoId: number;
}

export async function getContactos() {
    return await prisma.contacto.findMany({
        include: {
            caso: {
                include: {
                    bairro: true
                }
            }
        }
    });
}

export async function getContactoById(id: number) {
    return await prisma.contacto.findUnique({
        where: { id },
        include: {
            caso: {
                include: {
                    bairro: true
                }
            }
        }
    });
}

export async function getContactosByCasoId(casoId: number) {
    return await prisma.contacto.findMany({
        where: { casoId },
        include: {
            caso: {
                include: {
                    bairro: true
                }
            }
        }
    });
}

export async function createContacto(contacto: Omit<Contacto, 'id'>) {
    return await prisma.contacto.create({
        data: contacto,
        include: {
            caso: {
                include: {
                    bairro: true
                }
            }
        }
    });
}

export async function updateContacto(id: number, contacto: Partial<Contacto>) {
    return await prisma.contacto.update({
        where: { id },
        data: contacto,
        include: {
            caso: {
                include: {
                    bairro: true
                }
            }
        }
    });
}

export async function deleteContacto(id: number) {
    return await prisma.contacto.delete({
        where: { id }
    });
}

// Funções auxiliares para dashboard
export async function getContactosPorStatus(status: StatusContacto) {
    return await prisma.contacto.count({
        where: { status }
    });
}

// Função para obter contactos por caso
export async function getContactosPorCasoId(casoId: number) {
    return await prisma.contacto.findMany({
        where: { casoId },
        include: {
            caso: {
                include: {
                    bairro: true
                }
            }
        }
    });
}