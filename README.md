# Portfólio de Leonardo Soares Medeiros

Atividade prática de Fundamentos da Programação Web. Site pessoal com apresentação, formação, relatos de implantação de soluções de TI e formulário de contato demonstrativo.

## Links

- Site: https://lsm-noux.github.io/portfolio-leonardo-medeiros/
- Repositório: https://github.com/lsm-noux/portfolio-leonardo-medeiros

## Tecnologias

HTML5 semântico, CSS3 e JavaScript puro, sem frameworks, bibliotecas externas ou etapa de compilação.

## Estrutura

- `index.html`: apresentação, hobbies e trajetória profissional.
- `formacao.html`: graduações, cursos e conhecimentos.
- `portfolio.html`: projetos de implantação com links para três relatos detalhados.
- `projeto-infraestrutura.html`, `projeto-backups.html`, `projeto-sistemas.html`: escopo dos trabalhos e atuação profissional.
- `contato.html`: formulário com nome, e-mail e mensagem.
- `style.css`: apresentação visual, responsividade e temas.
- `script.js`: menu, alternância de tema e validação do formulário.
- `favicon.svg`: identidade visual vetorial.

## Como abrir

Abra `index.html` no navegador. Para publicar, mantenha todos os arquivos na raiz do repositório e habilite GitHub Pages em **Settings > Pages > Deploy from a branch > main > /(root)**.

## Interações

O formulário valida campos obrigatórios após remover espaços nas extremidades, verifica o formato do e-mail, apresenta erros junto aos campos e leva o foco ao primeiro erro. Quando os dados são válidos, limpa os campos e exibe a confirmação. O envio é simulado: não há servidor, transmissão ou armazenamento das mensagens.

O menu permanece visível no topo em todas as páginas, inclusive em telas pequenas e sem JavaScript. O tema claro/escuro é guardado no armazenamento local quando disponível. Há link para pular ao conteúdo, foco visível e rótulos de formulário.

## Conteúdo

Os relatos descrevem implantação e administração de soluções existentes, com base na experiência profissional de Leonardo. Não são apresentados como softwares desenvolvidos por ele. Não incluem dados internos, credenciais ou configurações operacionais das organizações.

## Verificação manual

1. Percorrer os quatro itens do menu e abrir os três relatos de projetos.
2. Enviar o formulário vazio e verificar os erros.
3. Preencher um e-mail inválido e verificar o aviso.
4. Preencher todos os campos corretamente e conferir a limpeza e a confirmação.
5. Alternar o tema e navegar para outra página.
6. Conferir o menu em uma tela pequena e a navegação por teclado.
