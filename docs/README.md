# Documentação técnica

Esta pasta concentra a documentação técnica geral do monorepositório.

Documentos atuais:

- `sobre o projeto.md`: visão funcional, tecnologias, estrutura, convenções do frontend, rotas e descrição de cada tela como está hoje.
- `dicionário de dados.md`: o que o site guarda, os conteúdos (lições, orações e curiosidades) e como estão organizados, as regras em constantes, as rotas e um mapa curto dos módulos.
- `decisoes.md`: debates já fechados, com o que vale hoje, o porquê e o que foi descartado. Não é um histórico de registros.
- `ideias.md`: pendências, ideias e debates ainda abertos.
- `README.md`: este guia.

O `README.md` da raiz concentra a apresentação pública do projeto, a estrutura do monorepositório e os comandos de execução local. Ele só é atualizado quando o autor pedir.

## Como manter estes documentos

- **Estado atual, não histórico:** `sobre o projeto.md` e `dicionário de dados.md` descrevem o projeto como ele está. A cada mudança, o trecho afetado é reescrito no lugar, sem `desde DD/MM`, `antes era…` ou registros de mudança. O que mudou e quando fica nos commits do git.
- **Debates:** debate aberto vai para `ideias.md`. Quando fecha, sai de lá e entra em `decisoes.md`, com o motivo e as alternativas descartadas.
- **`decisoes.md` não é histórico de registros:** cada decisão diz o que vale hoje. Quando uma decisão muda, ela é reescrita no lugar, e a versão anterior entra em `Descartado`, com o motivo da troca; não se acumulam linhas `Revista em DD/MM/AAAA`. Um `Em aberto` resolvido sai de `decisoes.md` e de `ideias.md`, e todo `Em aberto` aponta para um item que existe em `ideias.md`.
- **Novos documentos:** documentos transversais, decisões arquiteturais e guias devem ser adicionados nesta pasta.
