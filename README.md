# Sistema de Gestão de Oficinas Mecânicas

Aplicação web desenvolvida para apoiar a organização e o gerenciamento de oficinas mecânicas, utilizando Laravel, React, TypeScript e Inertia.js.

O projeto está em desenvolvimento e tem como objetivo centralizar informações de clientes, veículos, serviços e ordens de serviço em uma única plataforma.

## Telas do sistema

### Tela de login

![Tela de login](docs/images/login.png)

### Painel principal

![Painel principal](docs/images/dashboard.png)

### Gerenciamento de clientes

![Gerenciamento de clientes](docs/images/clientes.png)

## Tecnologias utilizadas

### Backend

- PHP 8.3+
- Laravel 13
- Eloquent ORM
- SQLite / MySQL

### Frontend

- React 19
- TypeScript
- Inertia.js
- Tailwind CSS 4
- Vite Plus

### Ferramentas de desenvolvimento e qualidade

- Composer
- Node.js e npm
- PHPStan
- Laravel Pint
- Pest PHP

## Funcionalidades

### Implementadas

- Cadastro e autenticação de usuários.
- Login e logout.
- Recuperação e redefinição de senha.
- Verificação de e-mail.
- Autenticação em dois fatores.
- Gerenciamento de perfil.
- Configurações de segurança.
- Cadastro de clientes.
- Listagem e consulta de clientes.
- Edição dos dados cadastrais.
- Exclusão de clientes com validações de relacionamento.

### Em desenvolvimento

- Cadastro e gerenciamento de veículos.
- Cadastro e gerenciamento de serviços.
- Gerenciamento de ordens de serviço.
- Relacionamento entre clientes, veículos e ordens de serviço.
- Ampliação do painel administrativo.

## Estrutura do projeto

```text
sistema-oficina/
├── app/
│   ├── Actions/
│   ├── Http/
│   │   └── Controllers/
│   ├── Models/
│   └── Providers/
├── database/
│   ├── factories/
│   ├── migrations/
│   └── seeders/
├── resources/
│   ├── css/
│   └── js/
│       ├── components/
│       ├── layouts/
│       └── pages/
├── routes/
├── tests/
├── public/
├── composer.json
└── package.json
```

## Requisitos

- PHP 8.3 ou superior.
- Composer.
- Node.js 22 ou superior.
- npm.
- SQLite ou MySQL.

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/josefranciscosilvacampos-droid/sistema-oficina.git
cd sistema-oficina
```

### 2. Instalar as dependências do backend

```bash
composer install
```

### 3. Configurar o ambiente

Crie o arquivo `.env` a partir do exemplo:

No Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

No Linux/macOS:

```bash
cp .env.example .env
```

### 4. Gerar a chave da aplicação

```bash
php artisan key:generate
```

### 5. Configurar o banco de dados

Configure a conexão com SQLite ou MySQL no arquivo `.env`.

Em seguida, execute as migrations:

```bash
php artisan migrate
```

### 6. Instalar as dependências do frontend

```bash
npm install
```

### 7. Executar a aplicação

```bash
composer run dev
```

Acesse o endereço local informado pelo servidor de desenvolvimento.

## Testes e qualidade de código

O projeto possui testes automatizados e ferramentas de análise estática, formatação e verificação de tipos.

Para executar as verificações:

```bash
composer ci:check
```

## Status do projeto

**Em desenvolvimento.**

O módulo de clientes possui operações de cadastro, consulta, atualização e exclusão implementadas. Os demais módulos estão em fase de desenvolvimento e evolução.

## Objetivos de desenvolvimento

Este projeto também tem como objetivo aplicar conhecimentos de desenvolvimento Full Stack, incluindo:

- Desenvolvimento de aplicações web.
- Construção de interfaces com React e TypeScript.
- Desenvolvimento backend com Laravel e PHP.
- Modelagem e integração com banco de dados.
- Validação de dados e regras de negócio.
- Testes automatizados e boas práticas de programação.

## Autor

**José Francisco Silva Campos**

- GitHub: https://github.com/josefranciscosilvacampos-droid
- LinkedIn: https://www.linkedin.com/in/franciscocampos-desenvolvedorweb
