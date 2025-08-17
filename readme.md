# Sistema de Gerenciamento de Vídeos e Lives (Vimeo & YouTube)

## Objetivo Principal

Este projeto tem como objetivo centralizar o controle e gerenciamento de vídeos e lives publicadas nas plataformas Vimeo e YouTube. O sistema permite o cadastro, edição e consulta de informações relevantes para a gestão dessas mídias, além de gerar relatórios personalizados por usuário, detalhando todas as gravações e lives em que o usuário participou ou foi responsável.

---

## Funcionalidades

### 1. Cadastro de Usuário
- Permite o registro de usuários autorizados.
- Garante acesso restrito às funcionalidades do sistema.

### 2. Cadastro de Permissões
- Atribuição de níveis de acesso para usuários:
  - Editar ou excluir cadastros de vídeos/lives.
  - Apenas visualizar listagens.

### 3. Cadastro de Vídeos/Lives
- Cadastro de vídeos e lives com os seguintes campos:
  - Nome do responsável
  - Nome dos participantes
  - Linha do sistema
  - Sistema associado
  - Link do vídeo/live
  - Plataforma de publicação (Vimeo ou YouTube)
  - Data de publicação

### 4. Edição e Exclusão
- Permite editar e excluir vídeos/lives cadastrados.

### 5. Listagem de Vídeos/Lives
- Exibe todas as gravações cadastradas de forma organizada.
- Interface amigável para consulta rápida.

### 6. Edição/Exclusão Direta na Listagem
- Permite ações diretamente na tela de listagem.

### 7. Filtros de Busca
- Filtros disponíveis na listagem:
  - Nome do responsável
  - Data do vídeo/live
  - Plataforma de publicação

### 8. Relatórios Personalizados
- Geração de relatórios detalhados por usuário, indicando todas as gravações/lives em que participou ou foi responsável.

---

## Requisitos Não Funcionais

- **Usabilidade:** Interface intuitiva e de fácil navegação.
- **Escalabilidade:** Desenvolvido para suportar aumento de dados e usuários sem perda de performance.
- **Segurança:** Sistema de login robusto e controle de acesso restrito.
- **Manutenibilidade:** Código bem estruturado e documentado.

---

## Modelo de Dados

| Coluna         | Tipo        | Descrição                                       |
| -------------- | ----------- | ----------------------------------------------- |
| ID             | NUMBER      | Identificador único da gravação/live            |
| Nome           | VARCHAR     | Nome do responsável pelo vídeo/live             |
| E-mail         | VARCHAR     | E-mail do responsável                           |
| Participantes  | VARCHAR[]   | Lista de nomes dos participantes                |
| Sistema        | VARCHAR     | Nome do sistema associado                       |
| Linha_sistema  | VARCHAR     | Linha do sistema relacionada                    |
| Data           | DATE        | Data de publicação do vídeo/live                |
| Link           | VARCHAR     | URL direto do vídeo ou da live                  |
| Plataforma     | VARCHAR     | Plataforma de publicação (Vimeo ou YouTube)     |

---

## Como Utilizar

1. Clone o repositório:
   ```bash
   git clone https://github.com/whoisnathaliamelo/Projeto-uca.git
   ```

2. Instale as dependências na api, execute o comando: npm i dentro da pasta da api.

3. Vá na pasta rais do repositório, rode o comando: npm run start:all se você estiver em linux, senão, rode: npm run start:api e npm run start:web.
Link web: http://127.0.0.1:5500/web/pagina-inicial.html
