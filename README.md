# Atlas Platform — Plataforma de Relatórios de Marketing Digital

Uma plataforma web moderna para agências de marketing digital gerenciarem e apresentarem resultados de campanhas (Meta Ads, Google Ads, TikTok, LinkedIn) aos seus clientes.

---

## Estrutura do Projeto

```
atlas-platform/
├── index.html              # Frontend (single-page app)
├── api/
│   └── create-user.js      # Serverless function para criar usuários
├── schema.sql              # Schema do banco de dados Supabase
├── package.json            # Dependências Node.js
├── vercel.json             # Configuração do Vercel
├── .gitignore              # Arquivos ignorados pelo Git
└── README.md               # Este arquivo
```

---

## Pré-requisitos

Antes de começar, você precisa ter:

1. **Conta Supabase** — https://supabase.com
2. **Conta Vercel** — https://vercel.com
3. **Conta GitHub** — https://github.com
4. **Git instalado** no seu computador

---

## Passo 1: Configurar o Supabase

### 1.1 Criar um novo projeto

1. Acesse https://app.supabase.com
2. Clique em **"New Project"**
3. Preencha os dados:
   - **Project Name:** `atlas-platform`
   - **Database Password:** Gere uma senha segura e salve em um local seguro
   - **Region:** Escolha a região mais próxima (ex: `South America - São Paulo`)
4. Clique em **"Create new project"** e aguarde a criação (pode levar alguns minutos)

### 1.2 Obter as credenciais

1. Após criar o projeto, vá para **Settings → API**
2. Copie e salve em um arquivo seguro:
   - **Project URL** (será usado como `SUPABASE_URL`)
   - **anon public** (será usado como `SUPABASE_ANON_KEY`)
   - **service_role secret** (será usado como `SUPABASE_SERVICE_ROLE_KEY`)

### 1.3 Executar o Schema SQL

1. No painel do Supabase, vá para **SQL Editor**
2. Clique em **"New Query"**
3. Copie todo o conteúdo do arquivo `schema.sql` deste projeto
4. Cole no editor SQL
5. Clique em **"Run"**
6. Aguarde a execução (deve completar sem erros)

### 1.4 Criar o usuário admin inicial

1. No painel do Supabase, vá para **Authentication → Users**
2. Clique em **"Add user"**
3. Preencha:
   - **Email:** `atlas-admin@atlas.internal`
   - **Password:** `AtlasAdmin2026!`
4. Clique em **"Create user"**
5. Volte para **SQL Editor** e execute:

```sql
UPDATE profiles 
SET code = 'ATLAS-ADMIN', name = 'Gestor Atlas', role = 'manager'
WHERE id = (SELECT id FROM auth.users ORDER BY created_at LIMIT 1);
```

---

## Passo 2: Preparar o Repositório GitHub

### 2.1 Criar um novo repositório

1. Acesse https://github.com/new
2. Preencha:
   - **Repository name:** `atlas-platform`
   - **Description:** `Plataforma de Relatórios de Marketing Digital`
   - **Visibility:** `Public` (ou `Private` se preferir)
3. Clique em **"Create repository"**

### 2.2 Fazer o push dos arquivos

No seu terminal, na pasta do projeto:

```bash
git init
git add .
git commit -m "Initial commit: Atlas Platform"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/atlas-platform.git
git push -u origin main
```

---

## Passo 3: Deploy no Vercel

### 3.1 Conectar o Vercel ao GitHub

1. Acesse https://vercel.com/dashboard
2. Clique em **"Add New..."** → **"Project"**
3. Clique em **"Import Git Repository"**
4. Busque por `atlas-platform` e clique em **"Import"**

### 3.2 Configurar as variáveis de ambiente

1. Na página de configuração do projeto, vá para **Environment Variables**
2. Adicione as seguintes variáveis (use os valores que você salvou do Supabase):

| Variável | Valor |
|----------|-------|
| `SUPABASE_URL` | Project URL do Supabase |
| `SUPABASE_ANON_KEY` | anon public key |
| `SUPABASE_SERVICE_ROLE_KEY` | service_role secret key |

3. Clique em **"Save"**

### 3.3 Fazer o deploy

1. Clique em **"Deploy"**
2. Aguarde a conclusão do deploy (deve levar alguns minutos)
3. Após concluído, você receberá uma URL pública (ex: `https://atlas-platform-abc123.vercel.app`)

---

## Passo 4: Configurar o Frontend

Após o deploy no Vercel, você precisa atualizar o arquivo `index.html` com as credenciais do Supabase:

1. Abra o arquivo `index.html` no seu editor
2. Procure por estas linhas (próximo ao início do `<script>`):

```javascript
const SUPABASE_URL = 'https://YOUR_SUPABASE_URL.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';
```

3. Substitua pelos valores reais do seu Supabase
4. Salve o arquivo
5. Faça o commit e push:

```bash
git add index.html
git commit -m "Update Supabase credentials"
git push
```

6. O Vercel fará o redeploy automaticamente

---

## Testando a Plataforma

### Login como Manager (Admin)

1. Acesse a URL do seu deploy no Vercel
2. Use as credenciais:
   - **Código:** `ATLAS-ADMIN`
   - **Senha:** `AtlasAdmin2026!`

### Criar um novo cliente

1. Após fazer login, vá para a página **"Empresas"**
2. Clique em **"+ Nova Empresa"**
3. Preencha o nome e salve

### Criar um novo usuário (cliente)

1. Vá para a página **"Acessos"**
2. Clique em **"+ Gerar Acesso"**
3. Preencha:
   - **Nome do Usuário:** (ex: `João Silva`)
   - **Empresa Vinculada:** Selecione a empresa criada
   - **Expiração:** (opcional)
4. Clique em **"Gerar Código"**
5. Copie o código gerado

### Login como Cliente

1. Faça logout (clique no ícone de logout na nav)
2. Use o código gerado para fazer login
3. Você verá apenas os dados do seu cliente

---

## Funcionalidades Principais

### Para Managers (Gestores)

- **Dashboard:** Visualizar métricas consolidadas de qualquer cliente
- **Anúncios/CRM:** Cadastrar, editar e deletar anúncios
- **Importar Excel:** Importar planilhas do Meta Ads
- **Vendas:** Registrar vendas manuais por plataforma
- **Comparar Períodos:** Salvar snapshots e comparar métricas
- **Empresas:** Cadastrar e gerenciar clientes
- **Acessos:** Criar e gerenciar usuários
- **Configurações:** Definir metas e período de análise

### Para Clientes

- **Dashboard:** Visualizar apenas seus dados com resumo executivo
- **Métricas:** Investimento, conversas, custo por conversa
- **Gráficos:** Distribuição por plataforma, tendências
- **Vendas:** Registro de vendas
- **Insights:** Análise inteligente dos dados

---

## Troubleshooting

### "Database error creating new user"

Se você receber este erro ao criar um novo usuário, é porque o trigger `handle_new_user()` está falhando. Certifique-se de que:

1. O trigger foi criado com `SECURITY DEFINER`
2. O `SET search_path = public` está configurado
3. A tabela `profiles` existe e tem as colunas corretas

Execute novamente o SQL do schema para corrigir.

### "Unauthorized" ao fazer login

Se receber erro de autenticação:

1. Verifique se o email/código e senha estão corretos
2. Verifique se o usuário está ativo na tabela `profiles`
3. Verifique se a data de expiração não passou

### Variáveis de ambiente não carregadas

Se as variáveis de ambiente não estão sendo lidas:

1. Verifique se foram adicionadas corretamente no Vercel
2. Faça um novo deploy (às vezes é necessário)
3. Verifique os logs do Vercel para erros

---

## Segurança

- **RLS (Row Level Security):** Ativado em todas as tabelas — clientes só veem seus próprios dados
- **Service Role Key:** Nunca compartilhe a `SUPABASE_SERVICE_ROLE_KEY` publicamente
- **Senhas:** Use senhas fortes para todos os usuários
- **HTTPS:** O Vercel fornece HTTPS automaticamente

---

## Suporte

Para dúvidas ou problemas, consulte:

- **Documentação Supabase:** https://supabase.com/docs
- **Documentação Vercel:** https://vercel.com/docs
- **Comunidade Supabase:** https://discord.supabase.io

---

## Licença

MIT

---

**Desenvolvido com ❤️ para agências de marketing digital**
