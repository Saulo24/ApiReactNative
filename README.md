# Consulta CADUNICO - App React Native

Aplicativo React Native com Expo para consulta de dados do CADUNICO (Cadastro Único para Programas Sociais) através da API da Dataprev.

## 📱 Funcionalidades

- Consulta por **CPF** ou **NIS**
- Exibição de informações cadastrais:
  - Situação cadastral (cadastrado/atualizado)
  - Dados pessoais (idade, sexo, raça/cor)
  - Dados familiares (quantidade de pessoas, faixa de renda)
  - Localização (município, UF, tipo de domicílio)
  - Benefício Bolsa Família
  - Grupos Populacionais Tradicionais e Específicos (GPTE)

## 🚀 Tecnologias

- **React Native** com TypeScript
- **Expo SDK 52** (versão mais recente)
- **Expo Router** para navegação
- **expo-linear-gradient** para gradientes
- **@expo/vector-icons** para ícones

## 📋 Pré-requisitos

- Node.js 18+
- npm ou yarn
- Expo Go app no celular (Android/iOS) ou emulador

## 🛠️ Instalação

1. Clone o repositório ou navegue até a pasta do projeto:

```bash
cd ConsulmoApiReact1
```

2. Instale as dependências:

```bash
npm install
```

3. Inicie o projeto:

```bash
npx expo start
```

4. Escaneie o QR Code com o app **Expo Go** no seu celular ou pressione:
   - `a` para abrir no emulador Android
   - `i` para abrir no simulador iOS
   - `w` para abrir no navegador

## 🔐 Autenticação da API

A API do CADUNICO requer autenticação OAuth2 e headers específicos:

- `X-Consumer-Id`: Identificação do consumidor (ex: sigla do órgão)
- `X-Consumer-Id-Type`: Tipo da identificação
- `X-Authorization-Id`: Chave de autorização (ex: processo judicial)
- `X-Authorization-Id-Type`: Tipo da autorização

Para uso em produção, configure as credenciais no arquivo `services/api.ts`.

## 📁 Estrutura do Projeto

```
ConsulmoApiReact1/
├── app/                    # Telas do aplicativo (Expo Router)
│   ├── _layout.tsx        # Layout principal
│   └── index.tsx          # Tela de consulta
├── components/            # Componentes reutilizáveis
│   ├── InfoCard.tsx       # Card de informação
│   ├── ResultadoConsulta.tsx  # Exibição dos resultados
│   ├── SectionHeader.tsx  # Cabeçalho de seção
│   └── StatusBadge.tsx    # Badge de status
├── constants/
│   └── theme.ts           # Cores, espaçamentos, etc.
├── services/
│   └── api.ts             # Serviço de consumo da API
├── types/
│   └── api.ts             # Tipos TypeScript
└── assets/                # Ícones e imagens
```

## 🎨 Design

O aplicativo possui uma interface moderna com:
- Tema escuro elegante
- Gradientes suaves
- Ícones expressivos
- Cards informativos
- Badges de status coloridos

## ⚠️ Modo Demonstração

Como a API do CADUNICO requer autenticação autorizada, o aplicativo possui um modo de demonstração que exibe dados de exemplo quando a API não está disponível.

## 📄 API de Referência

A API consumida é a **CADUNICOServicosDados** da Dataprev, com os seguintes endpoints:

- `GET /v1/dp/dadosFamiliar/{cpf}` - Consulta por CPF
- `GET /v1/dp/dadosFamiliar/nis/{nis}` - Consulta por NIS

## 📜 Licença

Este projeto é apenas para fins educacionais e de demonstração.

