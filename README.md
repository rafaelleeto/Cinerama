# Cinerama

Plataforma web para explorar filmes: buscar, visualizar detalhes, elenco, gêneros e avaliações. Os dados vêm da API pública do TMDb (The Movie Database).

Projeto pessoal em desenvolvimento, construído como estudo prático de arquitetura full stack com React, Node e Prisma.

## Status

Em desenvolvimento inicial. Ainda não há versão funcional publicada.

## Stack

**Frontend**
- React
- TypeScript

**Backend**
- Node.js
- Express
- TypeScript

**Banco de dados**
- SQLite
- Prisma (ORM)

**API externa**
- [TMDb API](https://www.themoviedb.org/documentation/api)

## Arquitetura

O frontend nunca acessa a API externa diretamente. Toda comunicação passa pelo backend, que é responsável por buscar os dados na TMDb, tratar erros e expor uma API REST própria.

```
React (frontend)
   ↓ HTTP
Express (backend)
   ↓ Prisma
SQLite

Express (backend)
   ↓ HTTP
TMDb API
```

A chave da API TMDb fica apenas no backend, em variável de ambiente, e nunca é exposta ao cliente.

## Funcionalidades planejadas

**MVP**
- [ ] Listar filmes populares
- [ ] Buscar filmes por nome
- [ ] Ver detalhes de um filme (sinopse, elenco, gêneros, avaliação)

**Próximas etapas**
- [ ] Favoritar filmes
- [ ] Autenticação de usuário
- [ ] Histórico de filmes visualizados

## Como rodar o projeto

Instruções de instalação serão adicionadas conforme o backend e o frontend forem implementados.

## Autor

Rafael Borges Marchetti
