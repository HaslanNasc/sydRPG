# SWYD Sydney — site da comunidade

Site estático responsivo, pronto para GitHub Pages. Não precisa de Node, banco de dados ou instalação.

## Como visualizar
Abra `index.html` no navegador ou publique a pasta no GitHub Pages.

## Como publicar no GitHub Pages
1. Crie um repositório no GitHub.
2. Envie todos os arquivos e a pasta `assets` para a raiz do repositório.
3. Acesse **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**, escolha `main` e `/ (root)` e salve.
5. Aguarde a publicação e abra o endereço indicado pelo GitHub.

## Personalização
Edite `config.js`:
- `weather.temperature` e `weather.condition`: temperatura e condição (`rain`, `snow`, `heat`, `storm`).
- `news`: título, descrição, imagem e link dos cartões de novidades.
- `platforms`: ícone, nome, descrição e link das plataformas.
- `events`: eventos iniciais do calendário.

O relógio usa `America/Sao_Paulo` (horário de Brasília). Eventos criados, editados ou removidos no calendário ficam salvos no `localStorage` do navegador e no dispositivo em que foram cadastrados. Para compartilhar os mesmos eventos entre todos os visitantes, será necessário conectar futuramente um banco de dados/serviço de backend.

A logo oficial ainda pode ser adicionada depois: coloque o arquivo em `assets` e informe o caminho em `logoImage` no `config.js` (a área central atualmente usa uma versão tipográfica provisória).
