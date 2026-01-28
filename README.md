# Todo Frontend - Interface Web para API de Tarefas

Interface web moderna e responsiva para gerenciamento de tarefas, construída com React, TypeScript e Vite.

## Stack Tecnológica

- **React 18** - Biblioteca UI
- **TypeScript** - Type safety
- **Vite** - Build tool e dev server
- **CSS puro** - Estilização (sem bibliotecas externas)

## Funcionalidades

- ✅ Listar todas as tarefas
- ✅ Criar nova tarefa (título obrigatório, descrição opcional)
- ✅ Marcar/desmarcar como concluída (toggle)
- ✅ Deletar tarefa
- ✅ Filtrar por: Todas / Abertas / Concluídas
- ✅ Estatísticas em tempo real
- ✅ Estados de loading e erro
- ✅ Interface responsiva
- ✅ Animações suaves

## Pré-requisitos

- Node.js 18+ instalado
- Backend rodando em `http://localhost:3000` (API de tarefas)

## Instalação e Execução

### 1. Instalar dependências

```bash
cd todo-frontend
npm install
```

### 2. Iniciar servidor de desenvolvimento

```bash
npm run dev
```

O frontend estará disponível em: **http://localhost:5173**

### 3. Build para produção (opcional)

```bash
npm run build
npm run preview
```

## Estrutura do Projeto

```
todo-frontend/
├── src/
│   ├── lib/
│   │   └── api.ts              # Cliente HTTP (fetch) para API
│   ├── types/
│   │   └── task.ts             # Tipagens TypeScript
│   ├── App.tsx                 # Componente principal
│   ├── App.css                 # Estilos da aplicação
│   ├── main.tsx                # Entry point do React
│   ├── index.css               # Reset CSS global
│   └── vite-env.d.ts           # Tipos do Vite
├── index.html                  # HTML template
├── vite.config.ts              # Configuração Vite + proxy
├── tsconfig.json               # Configuração TypeScript
├── package.json
└── README.md
```

## Configuração do Proxy (CORS)

O projeto está configurado para fazer proxy de todas as requisições `/api` para `http://localhost:3000`, evitando problemas de CORS.

Configuração em [vite.config.ts](vite.config.ts):

```typescript
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:3000',
      changeOrigin: true,
    },
  },
}
```

**IMPORTANTE**: Certifique-se de que o backend está rodando na porta 3000 antes de iniciar o frontend.

## Estrutura do Código

### Cliente API ([src/lib/api.ts](src/lib/api.ts))

Cliente HTTP com fetch que se comunica com o backend:

```typescript
taskApi.getTasks()          // GET /api/tasks
taskApi.createTask(data)    // POST /api/tasks
taskApi.toggleTask(id)      // PATCH /api/tasks/:id/toggle
taskApi.deleteTask(id)      // DELETE /api/tasks/:id
taskApi.healthCheck()       // GET /api/health
```

### Tipagens ([src/types/task.ts](src/types/task.ts))

Interfaces TypeScript compatíveis com o backend:

```typescript
interface Task {
  id: string;
  title: string;
  description: string | null;
  isCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}
```

### Componente Principal ([src/App.tsx](src/App.tsx))

Componente React único que gerencia:
- Estado das tarefas
- Formulário de criação
- Filtros (todas/abertas/concluídas)
- Loading e tratamento de erros
- Interações (toggle, delete)

## Fluxo de Dados

1. **Carregamento inicial**: `useEffect` chama `loadTasks()` ao montar
2. **Criação**: Form submit → `createTask()` → atualiza estado local
3. **Toggle**: Click checkbox → `toggleTask()` → atualiza tarefa específica
4. **Delete**: Click botão → confirmação → `deleteTask()` → remove do estado
5. **Filtros**: Filtragem client-side baseada em `isCompleted`

## Scripts Disponíveis

```bash
npm run dev      # Inicia dev server (http://localhost:5173)
npm run build    # Build de produção
npm run preview  # Preview do build de produção
```

## Tratamento de Erros

- Erros de API são capturados e exibidos em banner vermelho
- Loading states durante operações assíncronas
- Confirmação antes de deletar tarefas
- Validação de título obrigatório no front

## Design Responsivo

A interface adapta-se automaticamente para:
- Desktop (> 640px)
- Mobile (≤ 640px)

## Cores e Tema

```css
--primary-color: #6366f1    /* Indigo */
--primary-hover: #4f46e5
--danger-color: #ef4444
--success-color: #10b981
```

## Melhorias Futuras

- Edição inline de tarefas
- Reordenação por drag & drop
- Busca por título/descrição
- Temas (dark mode)
- Paginação para muitas tarefas
- Persistência de filtros no localStorage
- Testes (Vitest + Testing Library)
- PWA (offline support)

## Troubleshooting

### Erro de CORS

Se ainda encontrar problemas de CORS:
1. Verifique se o backend está rodando em `http://localhost:3000`
2. Confirme que o proxy está configurado no `vite.config.ts`
3. Reinicie o servidor de desenvolvimento

### Backend não responde

```bash
# Verifique se o backend está rodando
curl http://localhost:3000/api/health
```

### Erro "Cannot GET /api/..."

Certifique-se de:
1. Backend rodando na porta 3000
2. Proxy configurado corretamente no Vite
3. Dev server do Vite reiniciado após mudanças no config

## Compatibilidade de Tipos

O frontend assume que `id` é do tipo `string` (UUID). Se o backend usar `number`, altere em:

- [src/types/task.ts](src/types/task.ts):
  ```typescript
  id: number; // ao invés de string
  ```

- [src/lib/api.ts](src/lib/api.ts):
  ```typescript
  async toggleTask(id: number) // ...
  async deleteTask(id: number) // ...
  ```

## Licença

MIT
