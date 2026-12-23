# Sistema de Chamados

Aplicação web para registrar, acompanhar e gerenciar chamados de suporte, com autenticação e banco de dados reais.

**URL da aplicação:** https://sistema-chamados-vue.vercel.app

## Objetivo
Projeto de portfólio para demonstrar desenvolvimento com Vue 3, TypeScript e Supabase.

## Tecnologias
Vue 3 (`<script setup>`), TypeScript, Vite, Vue Router, Supabase (Auth + PostgreSQL com RLS), HTML5 e CSS3.

## Captura de tela

![Dashboard do Sistema de Chamados com dados de exemplo](screenshots/dashboard.png)

*Tela com dados de exemplo.*

## Arquitetura

A aplicação utiliza o Vue 3 como camada de interface e o Supabase como serviço de autenticação e persistência. O cliente Supabase é centralizado em `src/lib/`; as operações de chamados ficam em `src/services/`, enquanto `src/composables/` concentra os recursos reutilizáveis de autenticação e feedback.

```mermaid
flowchart LR
  U[Usuário] --> V[Vue 3 + TypeScript]
  V --> R[Vue Router / rotas protegidas]
  V --> AUTH[Supabase Auth]
  V --> S[chamadosService]
  S --> DB[(PostgreSQL)]
  DB --> RLS[Políticas RLS]
```

As políticas de Row Level Security no PostgreSQL restringem os registros de chamados ao usuário autenticado. A proteção não depende apenas de esconder telas no frontend.

## Funcionalidades
- Cadastro público de conta com nome, e-mail e senha pelo Supabase Auth
- Login e logout com Supabase Auth; rotas privadas protegidas
- Confirmação de e-mail quando habilitada no projeto Supabase
- Dashboard com totais reais (total, abertos, em andamento, resolvidos) e chamados recentes
- CRUD de chamados: criar, listar, visualizar, editar, alterar status e excluir (com confirmação)
- Busca por título e filtros por status, prioridade e categoria (combináveis)
- Validações de formulário, estados de carregamento, erro, sucesso e lista vazia
- Layout responsivo (desktop, tablet e celular)
- RLS: cada usuário acessa apenas os próprios chamados

## Estrutura
```
src/
  assets/       estilos globais
  components/   AppLayout, ChamadoForm, ConfirmDialog, StatusBadge, EstadoVazio, ToastHost
  composables/  useAuth, useToast
  lib/          cliente Supabase
  router/       rotas e guarda de autenticação
  services/     chamadosService (acesso ao banco)
  types/        tipos e constantes de chamado
  utils/        formatação e mensagens de erro de autenticação
  views/        Login, Cadastro, Recuperar e Redefinir senha, Dashboard, Lista, Formulário, Detalhe
supabase/schema.sql   tabela, trigger, índice e policies
```

## Configuração do Supabase
1. Crie um projeto em [supabase.com](https://supabase.com).
2. Em **SQL Editor**, execute o conteúdo de `supabase/schema.sql`.
3. Em **Authentication > URL Configuration**, configure a Site URL e inclua `https://sistema-chamados-vue.vercel.app/login` e `https://sistema-chamados-vue.vercel.app/redefinir-senha` nas Redirect URLs.
4. Em **Authentication > Providers > Email**, defina se a confirmação de e-mail será obrigatória.
5. Em **Project Settings > API**, copie a *Project URL* e a chave *anon public*.

## Variáveis de ambiente
Copie `.env.example` para `.env` e preencha:
```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```
Nunca publique o arquivo `.env`.

## Instalação e execução local
```bash
npm install
npm run dev
```

## Build
```bash
npm run build     # verifica tipos e gera a pasta dist
npm run preview
```

## Deploy na Vercel
1. Envie o projeto ao GitHub.
2. Na Vercel, importe o repositório (preset Vite, detectado automaticamente).
3. Em **Environment Variables**, adicione `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`.
4. Faça o deploy. O `vercel.json` já redireciona todas as rotas para `index.html`.
5. No Supabase, mantenha a URL da aplicação e as rotas `/login` e `/redefinir-senha` na lista de redirecionamentos autorizados.
