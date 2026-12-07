# Minha Pokédex

## Sobre o projeto

Este projeto foi desenvolvido como atividade do curso Técnico em Desenvolvimento de Sistemas do SENAI.

A aplicação permite pesquisar Pokémon pelo nome utilizando a PokéAPI. As informações são exibidas em um cartão com nome, imagem, número, tipo, altura e peso.

## Tecnologias utilizadas

- React
- JavaScript
- Vite
- PokéAPI

## Perguntas

**1. Por que usamos dois estados para o campo e a busca?**

Usamos dois estados porque um guarda o texto que está sendo digitado e o outro guarda o nome que será pesquisado quando clicamos no botão.

**2. Para que serve o array [busca] no useEffect?**

Ele faz com que o useEffect seja executado quando o estado busca muda, iniciando uma nova consulta à API.

**3. O que resposta.ok evita?**

Ele permite verificar se a requisição foi bem-sucedida antes de transformar a resposta em JSON, ajudando a identificar erros, como quando um Pokémon não existe.

## Parte 2 — Melhorias na Pokédex

Nesta segunda etapa, foram adicionadas novas funcionalidades ao projeto:

- Busca de Pokémon pelo nome ou número, utilizando o botão ou a tecla Enter.
- Exibição dos seis atributos base de cada Pokémon.
- Sistema de favoritos, permitindo adicionar e remover Pokémon.
- Prevenção de Pokémon duplicados na lista de favoritos.
- Armazenamento dos favoritos utilizando localStorage, mantendo os dados mesmo após atualizar a página.

### Perguntas

**1. Por que reaproveitar a mesma lógica de busca para o botão e a tecla Enter?**

Para evitar repetir código e fazer com que os dois utilizem a mesma função de busca.

**2. Como você impediu a duplicação de favoritos e por que utilizou o ID do Pokémon?**

Utilizei o método some() para verificar se o Pokémon já estava na lista. O ID foi utilizado porque cada Pokémon possui um número único.

**3. Qual é a função do novo useEffect e por que a escolha da dependência importa?**

O novo useEffect salva os favoritos no localStorage sempre que a lista é alterada. A dependência [favoritos] faz com que o efeito seja executado quando essa lista mudar.