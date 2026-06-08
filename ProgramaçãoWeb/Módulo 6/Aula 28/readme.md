# Exercício Prático: Explorando o MongoDB Atlas

**Instituição:** FATEC Itapetininga  
**Curso:** Análise e Desenvolvimento de Sistemas  
**Disciplina:** Programação Web / Banco de Dados  
**Módulo:** 6 - Aula 28  

Este repositório contém a resolução do exercício prático de introdução a bancos de dados NoSQL (orientados a documentos) utilizando o **MongoDB Atlas** na nuvem e o **MongoDB Compass** como interface gráfica de gerenciamento.

---

## 1. Configuração do Ambiente
* **Cluster:** Criado um cluster permanente gratuito (M0) hospedado na AWS através do MongoDB Atlas.
* **Segurança:** Configurado usuário de banco de dados com autenticação por senha e liberação de IP de acesso (`0.0.0.0/0`).
* **Banco de Dados:** Criado o banco de dados chamado `escola`.
* **Coleção:** Criada a collection chamada `alunos`.

---

## 2. Inserção de Dados (Create)
Foram inseridos 5 documentos na collection `alunos` contendo estruturas de dados flexíveis e campos variados (incluindo subdocumentos e arrays de notas):

```json
[
  { "nome": "Ana Silva", "idade": 20, "email": "ana@email.com", "notas": [8.5, 9.0], "ativo": true },
  { "nome": "Bruno Costa", "idade": 22, "email": "bruno@email.com", "notas": [7.0, 6.5], "curso": "Sistemas de Informação" },
  { "nome": "Carlos Souza", "idade": 19, "email": "carlos@email.com", "notas": [5.5, 6.0], "cidade": "Itapetininga" },
  { "nome": "Daniela Lima", "idade": 25, "email": "daniela@email.com", "notas": [9.5, 10.0], "bolsista": true },
  { "nome": "Eduardo Ribeiro", "idade": 21, "email": "eduardo@email.com", "notas": [4.0, 5.0], "tentativas": 1 }
]