import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export interface Bairro {
    id: number;
    nome: string;
    populacao: number | null;
}

export async function getBairros() {
    return await prisma.bairro.findMany({
        include: {
            casos: {
                select: {
                    status: true
                }
            }
        }
    });
}

export async function getBairroById(id: number) {
    return await prisma.bairro.findUnique({
        where: { id }
    });
}

export async function createBairro(bairro: Omit<Bairro, 'id'>) {
    return await prisma.bairro.create({
        data: bairro
    });
}

export async function updateBairro(id: number, bairro: Partial<Bairro>) {
    return await prisma.bairro.update({
        where: { id },
        data: bairro
    });
}

export async function deleteBairro(id: number) {
    // Primeiro deletar todos os casos associados ao bairro
    await prisma.caso.deleteMany({
        where: { bairroId: id }
    });

    // Depois deletar o bairro
    return await prisma.bairro.delete({
        where: { id }
    });
}