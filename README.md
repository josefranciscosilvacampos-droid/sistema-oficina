# Sistema de Gestão de Oficinas Mecânicas

Aplicação web para gerenciamento de oficinas mecânicas, desenvolvida com Laravel, React, TypeScript e Inertia.js.

O projeto tem como objetivo organizar informações de clientes e, futuramente, centralizar o gerenciamento de veículos, serviços e ordens de serviço em uma única plataforma.

## Tecnologias utilizadas

### Backend
- PHP 8.3+
- Laravel 13
- MySQL ou SQLite (conforme configuração)

### Frontend
- React 19
- TypeScript
- Inertia.js
- Tailwind CSS 4
- Vite Plus

### Ferramentas e qualidade de código
- Composer
- Node.js
- PHPStan
- Laravel Pint
- Pest PHP
- TypeScript

## Funcionalidades

### Implementadas
- Cadastro de usuários e autenticação.
- Login e logout.
- Recuperação e redefinição de senha.
- Verificação de e-mail.
- Autenticação em dois fatores.
- Gerenciamento de perfil.
- Configurações de segurança.
- Cadastro de clientes.
- Listagem de clientes.
- Edição de dados dos clientes.
- Exclusão de clientes com validações de relacionamento.

### Em desenvolvimento
- Cadastro e gerenciamento de veículos.
- Cadastro e gerenciamento de serviços.
- Gerenciamento de ordens de serviço.
- Integração entre clientes, veículos e ordens de serviço.
- Ampliação do painel administrativo.

## Estrutura do projeto

```text
sistema_oficina/
├── app/
│   ├── Http/
│   │   └── Controllers/
│   └── Models/
├── database/
│   ├── migrations/
│   ├── factories/
│   └── seeders/
├── resources/
│   ├── css/
│   └── js/
│       ├── components/
│       ├── pages/
│       └── layouts/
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
- Banco de dados SQLite ou MySQL, conforme configuração.

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
cd sistema_oficina
```

### 2. Instalar as dependências e configurar o ambiente

```bash
composer install
```

Copie o arquivo de ambiente:

```bash
cp .env.example .env
```

No Windows PowerShell, também é possível utilizar:

```powershell
Copy-Item .env.example .env
```

### 3. Gerar a chave da aplicação

```bash
php artisan key:generate
```

### 4. Configurar o banco de dados

Configure as variáveis de conexão no arquivo `.env`.

Para SQLite, crie o arquivo do banco, caso ainda não exista:

```bash
php artisan migrate
```

### 5. Instalar as dependências do frontend

```bash
npm install
```

### 6. Executar a aplicação

Em um terminal:

```bash
composer run dev
```

A aplicação poderá ser acessada no endereço local informado pelo servidor.

## Testes e qualidade de código

O projeto utiliza ferramentas para verificar padrões de código, tipagem e funcionamento da aplicação.

Para executar as verificações automatizadas:

```bash
composer ci:check
```

## Status do projeto

**Em desenvolvimento.**

O módulo de clientes possui operações de cadastro, consulta, atualização e exclusão implementadas. Os módulos de