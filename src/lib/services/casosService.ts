import { Genero, PrismaClient } from '@prisma/client';
import { Status } from '@prisma/client';

const prisma = new PrismaClient();

export interface Caso {
    id: number;
    dataNotificacao: Date;
    status: Status;
    genero: Genero;
    nome: string;
    telefone: string | null;
    observacoes: string | null;
    bairroId: number;
}

export async function getCasos() {
    return await prisma.caso.findMany({
        include: {
            bairro: true
        },
        orderBy: { dataNotificacao: 'desc' }
    });
}

export async function getCasoById(id: number) {
    return await prisma.caso.findUnique({
        where: { id },
        include: {
            bairro: true,
            contactos: true
        }
    });
}

export async function createCaso(caso: Omit<Caso, 'id'>) {
    return await prisma.caso.create({
        data: caso,
        include: {
            bairro: true
        }
    });
}

export async function updateCaso(id: number, caso: Partial<Caso>) {
    return await prisma.caso.update({
        where: { id },
        data: { ...caso, dataNotificacao: new Date() },
        include: {
            bairro: true
        }
    });
}

export async function deleteCaso(id: number) {
    // Primeiro deletar todos os contactos associados ao caso
    await prisma.contacto.deleteMany({
        where: { casoId: id }
    });

    // Depois deletar o caso
    return await prisma.caso.delete({
        where: { id }
    });
}

// Funções auxiliares para dashboard
export async function getTotalCasos() {
    return await prisma.caso.count();
}

export async function getCasosPorStatus(status: Status) {
    return await prisma.caso.count({
        where: { status }
    });
}

export async function getCasosPorBairro() {
    const casos = await prisma.bairro.findMany({
        include: {
            _count: {
                select: { casos: true }
            },
            casos: { select: { status: true } }
        }
    });

    const bairrosData = casos.map((b, i) => {
        return {
            id: ++i,
            nome: b.nome,
            populacao: b.populacao,
            total: b.casos.length,
            ativo: b.casos.filter((b) => b.status === 'ativo').length,
            curado: b.casos.filter((b) => b.status === 'curado').length,
            obito: b.casos.filter((b) => b.status === 'obito').length
        };
    })

    return bairrosData
}

export async function getCasosHoje() {
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    return await prisma.caso.count({
        where: {
            dataNotificacao: {
                gte: hoje
            }
        }
    });
}

// Função para obter casos por bairro
export async function getCasosPorBairroId(bairroId: number) {
    return await prisma.caso.findMany({
        where: { bairroId },
        include: { bairro: true }
    });
}