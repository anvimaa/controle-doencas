import { PrismaClient } from '@prisma/client';
import { Status, StatusContacto } from '@prisma/client';

const prisma = new PrismaClient();

export interface DashboardData {
    totalCasos: number;
    casosAtivos: number;
    casosCurados: number;
    casosObitos: number;
    casosHoje: number;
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
}

export async function getDashboardData(): Promise<DashboardData> {
    // Contagens de casos
    const totalCasos = await prisma.caso.count();
    const casosAtivos = await prisma.caso.count({ where: { status: Status.ativo } });
    const casosCurados = await prisma.caso.count({ where: { status: Status.curado } });
    const casosObitos = await prisma.caso.count({ where: { status: Status.obito } });

    // Casos de hoje
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    const casosHoje = await prisma.caso.count({
        where: {
            dataNotificacao: {
                gte: hoje
            }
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

    // Casos por bairro
    const bairrosComCasos = await prisma.bairro.findMany({
        include: {
            _count: {
                select: { casos: true }
            }
        }
    });

    const casosPorBairro = bairrosComCasos.map(bairro => ({
        bairro: bairro.nome,
        ativo: bairro._count.casos,
        curado: bairro._count.casos,
        obito: bairro._count.casos,
        total: bairro._count.casos
    }));

    return {
        totalCasos,
        casosAtivos,
        casosCurados,
        casosObitos,
        casosHoje,
        contactosMonitoramento,
        contactosConfirmados,
        contactosDescartados,
        casosPorBairro
    };
}