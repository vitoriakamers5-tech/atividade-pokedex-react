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