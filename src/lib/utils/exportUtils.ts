export function downloadCSV(data: any[], filename: string) {
    if (!data.length) {
        console.warn('Nenhum dado para exportar');
        return;
    }

    // Obter cabeçalhos das colunas
    const headers = Object.keys(data[0]);

    // Criar linhas CSV
    const csvContent = [
        headers.join(','),
        ...data.map(row =>
            headers.map(header => {
                const value = row[header];
                // Tratar valores que podem conter vírgulas ou aspas
                if (typeof value === 'string') {
                    return `"${value.replace(/"/g, '""')}"`;
                }
                return value;
            }).join(',')
        )
    ].join('\n');

    // Criar e baixar o arquivo
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

export function exportBairrosToCSV(bairros: any[]) {
    const data = bairros.map(bairro => ({
        id: bairro.id,
        nome: bairro.nome,
        populacao: bairro.populacao || ''
    }));

    downloadCSV(data, 'bairros');
}

export function exportCasosToCSV(casos: any[]) {
    const data = casos.map(caso => ({
        id: caso.id,
        nome: caso.nome,
        telefone: caso.telefone || '',
        bairro: caso.bairro?.nome || '',
        dataNotificacao: new Date(caso.dataNotificacao).toLocaleDateString(),
        status: caso.status,
        observacoes: caso.observacoes || ''
    }));

    downloadCSV(data, 'casos');
}

export function exportContactosToCSV(contactos: any[]) {
    const data = contactos.map(contacto => ({
        id: contacto.id,
        nome: contacto.nome,
        telefone: contacto.telefone || '',
        caso: contacto.caso?.nome || '',
        bairro: contacto.caso?.bairro?.nome || '',
        dataRegisto: new Date(contacto.dataRegisto).toLocaleDateString(),
        status: contacto.status
    }));

    downloadCSV(data, 'contactos');
}