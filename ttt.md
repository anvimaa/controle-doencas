Quero que você desenvolva uma aplicação web de **vigilância epidemiológica** usando as seguintes tecnologias:


* **Frontend:** Svelte 5 + SvelteKit
* **Estilo:** TailwindCSS
* **UI Components:** shadcn/ui
* **ORM:** Prisma ORM

### Objetivo da aplicação

Gerenciar casos de doenças (ex.: cólera), permitindo registrar, atualizar e visualizar:

* Número de casos ativos
* Número de curados
* Número de óbitos
* Número de contactos diretos
 
### Estrutura de dados ..

* **Bairro**
  * id, nome, população
* **Caso**
  * id, bairroId, dataNotificacao, status (ativo, curado, obito), observacoes,nome,telefone
* **Contacto**
  * id, casoId, dataRegisto, status (monitoramento, confirmado, descartado), nome,telefone

### Funcionalidades essenciais

1. **CRUD de bairros** (criar, editar, listar, excluir).
2. **Registro de casos** vinculados a bairros.
3. **Registro de contactos** vinculados a casos.
4. **Dashboard principal** exibindo:
   * Total de casos
   * Total de cosos por genero
   * Total de casos por bairro
   * Total de casos do dia
   * Casos ativos, curados e óbitos
   * Contactos totais por status
   * Situação por bairro (tabela e gráfico de barras)
6. **Interface responsiva** com componentes do shadcn/ui.

### Extras

* Gráficos básicos (linha para evolução temporal, barras para bairros).
* Usar layouts modernos com shadcn/ui (Cards, Tables, Tabs, Navbar).
* Exportar dados (CSV/Excel).

### Entrega esperada

* Código do projeto completo (frontend + backend SvelteKit).
* Componentes prontos usando shadcn/ui
