import { PrismaClient } from '@prisma/client';
import { Status, StatusContacto } from '@prisma/client';

const prisma = new PrismaClient();

export interface DashboardData {
    totalCasos: number;
    casosAtivos: number;
    casosCurados: number;
    casosObitos: number;
    totalContacto: number;
    contactosMonitoramento: number;
    contactosConfirmados: number;
    contactosDescartados: number;
    casosPorBairro: {
        bairro: string;
        ativo: number;
        curado: number;
        obito: number;
        total: number;
    }[];
    hoje: {
        ativo: number;
        curado: number;
        obito: number;
        total: number;
    }
}

export async function getDashboardData(): Promise<DashboardData> {
    // Contagens de casos
    const totalCasos = await prisma.caso.count();
    const totalContacto = await prisma.contacto.count();
    const casosAtivos = await prisma.caso.count({ where: { status: Status.ativo } });
    const casosCurados = await prisma.caso.count({ where: { status: Status.curado } });
    const casosObitos = await prisma.caso.count({ where: { status: Status.obito } });

    // Casos de hoje
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    const hojeTotal = await prisma.caso.count({
        where: {
            dataNotificacao: {
                gte: hoje
            }
        }
    });

    const hojeAtivo = await prisma.caso.count({
        where: {
            dataNotificacao: {
                gte: hoje
            },
            status: Status.ativo
        }
    });

    const hojeCurado = await prisma.caso.count({
        where: {
            dataNotificacao: {
                gte: hoje
            },
            status: Status.curado
        }
    });

    const hojeObito = await prisma.caso.count({
        where: {
            dataNotificacao: {
                gte: hoje
            },
            status: Status.obito
        }
    });

    // Contagens de contactos
    const contactosMonitoramento = await prisma.contacto.count({
        where: { status: StatusContacto.monitoramento }
    });
    const contactosConfirmados = await prisma.contacto.count({
        where: { status: StatusContacto.confirmado }
    });
    const contactosDescartados = await prisma.contacto.count({
        where: { status: StatusContacto.descartado }
    });

    // Casos por bairro - corrigido para contar corretamente por status
    const bairros = await prisma.bairro.findMany({
        include: {
            casos: {
                select: {
                    status: true
                }
            }
        }
    });

    const casosPorBairro = bairros.map(bairro => {
        const casos = bairro.casos;
        const ativo = casos.filter(caso => caso.status === Status.ativo).length;
        const curado = casos.filter(caso => caso.status === Status.curado).length;
        const obito = casos.filter(caso => caso.status === Status.obito).length;
        const total = casos.length;

        return {
            bairro: bairro.nome,
            ativo,
            curado,
            obito,
            total
        };
    });

    return {
        totalCasos,
        totalContacto,
        casosAtivos,
        casosCurados,
        casosObitos,
        hoje: {
            total: hojeTotal,
            ativo: hojeAtivo,
            curado: hojeCurado,
            obito: hojeObito
        },
        contactosMonitoramento,
        contactosConfirmados,
        contactosDescartados,
        casosPorBairro
    };
}