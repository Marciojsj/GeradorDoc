# Guia do usuario do README Generator

Este guia explica como iniciar o app, preencher cada secao e gerar um README.md profissional.

## O que e o README Generator
Uma aplicacao PWA que transforma dados do seu projeto em um README.md pronto. Voce preenche o formulario, acompanha o preview em tempo real e exporta o arquivo final.

## Requisitos
- Node.js 18+
- npm 9+

## Instalar dependencias
```bash
npm install
```

## Rodar em desenvolvimento
```bash
npm run dev
```
Acesse http://localhost:5173

## Build de producao
```bash
npm run build
npm run preview
```

## Fluxo recomendado
1. Escolha um template ou comece do zero.
2. Preencha Informacoes do projeto e Stack de tecnologias.
3. Adicione funcionalidades e passos de instalacao.
4. Complete Como usar, Contribuindo, Autor e Licenca.
5. Verifique o preview visual ou markdown puro.
6. Exporte o README.md ou copie o Markdown.

## Templates (modelos) e quando usar
- **Projeto simples:** README direto para apps pequenos ou MVPs. Use quando voce precisa de algo rapido e objetivo. Bom para projetos pessoais ou demos.
- **Biblioteca npm:** Foca em instalacao e uso de pacote. Use quando voce publica um pacote reutilizavel e precisa mostrar importacoes e exemplos.
- **API REST:** Destaca endpoints e requisitos. Use para servicos backend com autenticacao, logs e infraestrutura.
- **App Mobile:** Enfatiza instalacao via Expo ou stores. Use para aplicativos mobile com foco em UX e modo offline.

## Acoes principais
- **Exportar README.md:** gera um arquivo .md e faz o download com o nome do projeto. Ideal para salvar no repositorio.
- **Copiar Markdown:** copia todo o Markdown para a area de transferencia. Ideal para colar direto no GitHub, GitLab ou Notion.
- **Limpar tudo:** limpa todos os campos e volta ao estado inicial. Existe confirmacao para evitar perda acidental.

## Preview visual x Markdown puro
- **Preview visual:** renderiza o Markdown como HTML para voce visualizar a formatacao final.
- **Markdown puro:** mostra o texto bruto do README.md, pronto para copiar ou revisar.
- **Atualizacao em tempo real:** ha um debounce de 300ms com skeleton loader para manter a digitacao fluida.

## O que cada secao do formulario faz
- **Informacoes do projeto:** nome, descricao curta e longa, links e badges. Define o topo do README.
- **Stack de tecnologias:** tags dinamicas com sugestoes. Gera a lista de tecnologias.
- **Funcionalidades:** lista de features. Gera a secao Features.
- **Instalacao:** requisitos e passos. Gera a secao Installation.
- **Como usar:** exemplos e bloco de codigo com linguagem. Gera a secao Usage.
- **Contribuindo:** toggle para incluir ou nao. Gera a secao Contributing.
- **Autor:** nome, GitHub, LinkedIn e email. Gera a secao Author.
- **Licenca:** define a licenca final do projeto.

## PWA e modo offline
- O app funciona offline apos o primeiro carregamento.
- Quando o navegador oferecer, use o botao "Instalar app" para adicionar na tela inicial.

## Dicas rapidas
- Use badges para destacar licenca, versao do Node e status de build.
- Preencha a descricao curta com uma frase que resume o valor do projeto.
- Revise o Markdown puro antes de exportar para evitar erros de formatacao.

## Solucao de problemas
- Se o preview nao atualizar, atualize a pagina e tente novamente.
- Se a copia falhar, verifique a permissao de area de transferencia do navegador.
