# Migração para Firebase

Toda a app já está desacoplada da camada de dados. Para trocar do mock (Zustand+localStorage) para Firebase, siga **4 passos**:

## 1. Instalar SDK

```bash
bun add firebase
```

## 2. Criar `src/data/firebase.ts`

```ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

export const app = initializeApp({
  apiKey: import.meta.env.VITE_FB_API_KEY,
  authDomain: import.meta.env.VITE_FB_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FB_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FB_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FB_SENDER_ID,
  appId: import.meta.env.VITE_FB_APP_ID,
});

export const auth = getAuth(app);
export const db = getFirestore(app);
```

## 3. Implementar `src/data/adapters/firebase.adapter.ts`

O arquivo já existe com **stubs** e comentários `TODO` em cada método. Cada TODO contém a chamada Firestore/Auth equivalente. Coleções recomendadas:

| Coleção     | Documento                            |
|-------------|--------------------------------------|
| `burgers`   | id do produto                        |
| `customers` | uid do auth                          |
| `orders`    | auto-id, sub-array `items`           |
| `drivers`   | auto-id                              |
| `reviews`   | auto-id (campo `burgerId`)           |
| `settings`  | doc único `main`                     |
| `admins`    | uid do auth                          |
| `audit`     | auto-id (campo `at: serverTimestamp()`) |

O método `subscribeOrders` deve usar `onSnapshot` — todos os listeners já estão preparados para tempo real.

## 4. Ativar o adapter

No `.env`:

```bash
VITE_DATA_SOURCE=firebase
```

Pronto. **Nenhum componente precisa ser alterado** — todos consomem via `src/services/*`.

## Onde estão as chamadas

| Domínio    | Arquivo                              |
|------------|--------------------------------------|
| Auth       | `src/services/auth.service.ts`       |
| Cardápio   | `src/services/menu.service.ts`       |
| Pedidos    | `src/services/orders.service.ts`     |
| Clientes   | `src/services/customers.service.ts`  |
| Motoboys   | `src/services/drivers.service.ts`    |
| Avaliações | `src/services/reviews.service.ts`    |
| Settings   | `src/services/settings.service.ts`   |
| Frete CEP  | `src/services/shipping.service.ts`   |
| Auditoria  | `src/services/audit.service.ts`      |
| Admin/RBAC | `src/services/admin.service.ts`      |

A interface canônica está em `src/data/types.ts → DataAdapter`. Qualquer backend (Firebase, Supabase, REST próprio) basta implementar essa interface.

## Regras de Firestore sugeridas (resumo)

```
match /burgers/{id}        { allow read: if true; allow write: if isAdmin(); }
match /orders/{id}         { allow read: if isOwner() || isAdmin();
                              allow create: if request.auth != null;
                              allow update: if isAdmin() || isAssignedDriver(); }
match /customers/{uid}     { allow read, write: if request.auth.uid == uid; }
match /drivers/{id}        { allow read: if isAdmin();
                              allow update: if isSelf() || isAdmin(); }
match /settings/main       { allow read: if true; allow write: if isAdmin(); }
match /audit/{id}          { allow read: if isAdmin(); allow create: if request.auth != null; }
```
