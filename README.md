# Nogueira & Vargas — app instalável (GitHub Pages)

Casca PWA que abre a plataforma (Apps Script) em tela cheia, com ícone, splash e convite de instalação — mesmo formato do app da obra e do amigo secreto.

## Publicar

1. No GitHub (denisjuunior), crie um repositório, ex.: `nogueira-vargas` (pode ser público: aqui não há dado nenhum, só a casca).
2. Envie **o conteúdo desta pasta** (`index.html`, `manifest.webmanifest`, `sw.js`, `offline.html`, `icons/`) para a raiz do repositório.
3. Em **Settings → Pages**: Source = *Deploy from a branch*, Branch = `main` / `(root)` → Save.
4. Abra `index.html` e troque `COLE_AQUI_A_URL_EXEC` pela URL `/exec` da implantação do Apps Script. Commit.
5. Acesse `https://denisjuunior.github.io/nogueira-vargas/`.
   - Android/Chrome/Edge: aparece "Instalar o app na tela inicial?" → **Instalar**.
   - iPhone/iPad (Safari): Compartilhar → **Adicionar à Tela de Início**.

## Observações

- A implantação do Apps Script precisa estar como **Executar como: eu** e **Quem pode acessar: qualquer pessoa** (o acesso é controlado pelo login do próprio sistema).
- Dentro do app o login é por e-mail e senha. Marque **Manter conectado neste aparelho** para não digitar toda vez (30 dias).
- Ao criar nova versão da implantação **mantendo a mesma implantação** (Gerenciar implantações → editar → Nova versão), a URL `/exec` não muda e não é preciso mexer aqui.
- Se mudar os ícones, altere `VERSAO` em `sw.js` para forçar atualização do cache.
