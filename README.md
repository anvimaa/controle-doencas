# Sistema de Vigilância Epidemiológica

Este é um sistema de vigilância epidemiológica desenvolvido com as seguintes tecnologias:

- **Frontend:** Svelte 5 + SvelteKit
- **Estilo:** TailwindCSS
- **UI Components:** shadcn/ui
- **ORM:** Prisma ORM
- **Banco de Dados:** SQLite

## Funcionalidades

### Gerenciamento de Bairros
- CRUD completo de bairros (criar, editar, listar, excluir)
- Registro de nome e população dos bairros

### Registro de Casos
- Registro de casos vinculados a bairros
- Informações: nome do paciente, telefone, data de notificação, status e observações
- Status: ativo, curado, óbito

### Registro de Contactos
- Registro de contactos vinculados a casos
- Informações: nome, telefone, data de registo e status
- Status: monitoramento, confirmado, descartado

### Dashboard
- Visão geral dos casos registrados
- Estatísticas de casos ativos, curados e óbitos
- Distribuição de casos por bairro
- Contagem de contactos por status
- Exportação de dados em CSV

## Estrutura de Dados

### Bairro
- id (int, autoincrement)
- nome (string)
- populacao (int, opcional)

### Caso
- id (int, autoincrement)
- bairroId (int, foreign key)
- dataNotificacao (datetime)
- status (enum: ativo, curado, obito)
- nome (string)
- telefone (string, opcional)
- observacoes (string, opcional)

### Contacto
- id (int, autoincrement)
- casoId (int, foreign key)
- dataRegisto (datetime)
- status (enum: monitoramento, confirmado, descartado)
- nome (string)
- telefone (string, opcional)

## Instalação

1. Clone o repositório:
   ```
   git clone <url-do-repositorio>
   ```

2. Instale as dependências:
   ```
   npm install
   ```

3. Configure o banco de dados:
   ```
   npx prisma generate
   npx prisma db push
   ```

4. Inicie o servidor de desenvolvimento:
   ```
   npm run dev
   ```

## Uso

Após iniciar o servidor, acesse `http://localhost:5173` no seu navegador.

### Navegação

- **Relatório:** Dashboard com visão geral dos casos
- **Bairros:** Gerenciamento de bairros
- **Casos:** Registro e gerenciamento de casos
- **Contactos:** Registro e gerenciamento de contactos

### Exportação de Dados

Todas as listagens possuem a opção de exportar os dados em formato CSV.

## Desenvolvimento

### Estrutura do Projeto

```
src/
├── lib/
│   ├── components/     # Componentes reutilizáveis
│   ├── services/       # Serviços para acesso aos dados
│   └── utils/          # Funções utilitárias
├── routes/             # Rotas da aplicação
└── app.css             # Estilos globais
```

### Tecnologias Utilizadas

- **Svelte 5:** Framework reativo para interfaces de usuário
- **SvelteKit:** Framework para aplicações web com Svelte
- **TailwindCSS:** Framework CSS utilitário
- **shadcn/ui:** Componentes UI baseados em TailwindCSS
- **Prisma ORM:** ORM para acesso ao banco de dados
- **SQLite:** Banco de dados relacional leve

## Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## Licença

Este projeto está licenciado sob a licença MIT.