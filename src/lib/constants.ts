import { Genero, Status } from "@prisma/client";

export const statusMap = [
    { value: Status.ativo, label: 'Activo' },
    { value: Status.curado, label: 'Curado' },
    { value: Status.obito, label: 'Obito' }
];

export const generosMap = [
    { value: 'masculino', label: 'Masculino' },
    { value: 'femenino', label: 'Femenino' },
];
