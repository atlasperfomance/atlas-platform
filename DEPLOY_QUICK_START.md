# Atlas Platform — Quick Start Deploy

Guia rápido para fazer o deploy da Atlas Platform em menos de 15 minutos.

---

## ⚡ Resumo do que você vai fazer

1. Criar um projeto no Supabase
2. Executar o SQL para criar as tabelas
3. Criar o usuário admin
4. Fazer push para GitHub
5. Fazer deploy no Vercel
6. Testar o login

---

## 1️⃣ Supabase — Criar Projeto

```
1. Acesse https://app.supabase.com
2. Clique "New Project"
3. Nome: atlas-platform
4. Escolha uma senha forte
5. Region: South America - São Paulo (ou mais próxima)
6. Aguarde criação (5-10 min)
```

**Salve essas credenciais em um arquivo seguro:**
- Project URL: `https://xxxxx.supabase.co`
- Anon Key: `eyJ...`
- Service Role Key: `eyJ...`

---

## 2️⃣ Supabase — Executar SQL

```
1. No painel Supabase, vá para SQL Editor
2. Clique "New Query"
3. Copie TODO o conteúdo do arquivo schema.sql
4. Cole no editor
5. Clique "Run"
6. Aguarde (deve completar sem erros)
```

---

## 3️⃣ Supabase — Criar Admin

```
1. Vá para Authentication → Users
2. Clique "Add user"
3. Email: atlas-admin@atlas.internal
4. Password: AtlasAdmin2026!
5. Clique "Create user"
```

**Depois, execute este SQL:**

```sql
UPDATE profiles 
SET code = 'ATLAS-ADMIN', name = 'Gestor Atlas', role = 'manager'
WHERE id = (SELECT id FROM auth.users ORDER BY created_at LIMIT 1);
```

---

## 4️⃣ GitHub — Criar Repositório

```
1. Acesse https://github.com/new
2. Nome: atlas-platform
3. Clique "Create repository"
4. Copie a URL (será algo como https://github.com/SEU_USER/atlas-platform.git)
```

**No terminal, na pasta do projeto:**

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/SEU_USER/atlas-platform.git
git push -u origin main
```

---

## 5️⃣ Vercel — Deploy

```
1. Acesse https://vercel.com/dashboard
2. Clique "Add New" → "Project"
3. Clique "Import Git Repository"
4. Selecione atlas-platform
5. Clique "Import"
```

**Adicione as variáveis de ambiente:**

| Variável | Valor |
|----------|-------|
| SUPABASE_URL | Project URL do Supabase |
| SUPABASE_ANON_KEY | Anon Key |
| SUPABASE_SERVICE_ROLE_KEY | Service Role Key |

```
6. Clique "Deploy"
7. Aguarde (2-5 min)
8. Você receberá uma URL pública
```

---

## 6️⃣ Atualizar index.html

Abra o arquivo `index.html` e procure por:

```javascript
const SUPABASE_URL = 'https://YOUR_SUPABASE_URL.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';
```

Substitua pelos valores reais do seu Supabase.

```bash
git add index.html
git commit -m "Update Supabase credentials"
git push
```

O Vercel fará o redeploy automaticamente.

---

## 7️⃣ Testar Login

Acesse a URL do seu deploy no Vercel e use:

- **Código:** `ATLAS-ADMIN`
- **Senha:** `AtlasAdmin2026!`

---

## 📋 Checklist

- [ ] Projeto Supabase criado
- [ ] SQL executado
- [ ] Usuário admin criado
- [ ] Repositório GitHub criado
- [ ] Arquivos fazem push para GitHub
- [ ] Projeto importado no Vercel
- [ ] Variáveis de ambiente adicionadas
- [ ] Deploy concluído
- [ ] index.html atualizado com credenciais
- [ ] Login funcionando

---

## 🆘 Problemas Comuns

### "Database error creating new user"
Execute o SQL do schema novamente. O trigger pode não ter sido criado corretamente.

### "Unauthorized" no login
Verifique se o usuário admin foi criado corretamente e se o SQL UPDATE foi executado.

### Variáveis de ambiente não carregadas
Faça um novo deploy no Vercel após adicionar as variáveis.

---

**Pronto! 🎉 Sua plataforma está online!**

Para mais detalhes, consulte o arquivo `README.md`.
