# OdontoSell — Marketplace de Odontologia

Marketplace para estudantes de Odontologia negociarem materiais novos e usados.

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Firebase v10** (Auth + Firestore + Storage)

## Como rodar

```bash
npm install
npm run dev
```

## Configuração do Firebase

1. Crie um projeto no [Firebase Console](https://console.firebase.google.com)
2. Ative **Authentication** (Email/Senha)
3. Ative **Firestore Database**
4. Ative **Storage**
5. Copie `.env.local.example` para `.env.local` e preencha com suas credenciais:

```bash
cp .env.local.example .env.local
```

## Regras do Firestore (cole no console)

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;
    }
    match /products/{productId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow delete: if request.auth.uid == resource.data.ownerId;
    }
  }
}
```

## Regras do Storage (cole no console)

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /products/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## Deploy na Vercel

1. Sobe o projeto no GitHub
2. Importa na Vercel
3. Adiciona as variáveis de ambiente do `.env.local` nas configurações do projeto
4. Deploy!
