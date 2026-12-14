# GoDev Finance

- Economize tokens: não ler `package-lock.json`, `node_modules/`, `.next/` ou builds; usar `rg` antes de abrir arquivos; editar cirurgicamente; agrupar comandos; usar flags silenciosas; respostas diretas.
- Toda alteração deve passar por `npm run lint` e `npm run build`.
- Após build: `git add`, commit Conventional Commits, `git push origin main` e deploy Vercel atualizado.
- Manter Repository Pattern desacoplado e UI mobile-first sem overflow.
- Após `npm run build`, limpar `.next` e reiniciar `npm run dev` para evitar corrupção do preview local.
