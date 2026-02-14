# SPEC.md — AI Company Management System

## Panoramica Prodotto

**Nome:** (da definire)  
**Tipo:** Web App Locale (Next.js + Node.js)  
**Scopo:** Simulazione d'azienda con agenti AI autonomi — gestione progetti, task, e workflow automatico  
**Utenti:** CEO (Francesco), Manager (Undi), Sub-Agenti

---

## 1. Stack Tecnologico

### Frontend
- **Framework:** Next.js 14+ (App Router)
- **Styling:** Tailwind CSS (dark mode)
- **State:** Zustand o React Query
- **Real-time:** Socket.io client

### Backend
- **Runtime:** Node.js (Next.js API Routes)
- **Real-time:** Socket.io
- **Database:** Prisma ORM + SQLite (gratuito, migrabile)

### Struttura Cartelle (Clean Architecture)
```
src/
├── domain/                 # Entità pure - regole di business
│   ├── entities/          # Agente, Progetto, Task, Company
│   └── repositories/      # Interfacce (contratti)
├── application/           # Use cases - orchestrazione
│   └── usecases/          # CreaAgente, AssegnaTask, ecc.
├── infrastructure/        # Implementazioni esterne
│   ├── database/          # Prisma client
│   └── websocket/         # Socket.io handler
└── presentation/          # Next.js UI
    ├── components/       # UI components
    ├── pages/             # Pagine
    └── hooks/             # Custom hooks
```

---

## 2. Domain Layer — Entità

### Agente
```typescript
type RuoloAgente = 'dev' | 'ricercatore' | 'scrittore' | 'design' | 'pm' | 'generico';
type StatoAgente = 'online' | 'offline' | 'busy' | 'idle';

interface Agente {
  id: string;
  nome: string;
  ruolo: RuoloAgente;
  personalita: string;      // Descrizione carattere
  skills: string[];
  stato: StatoAgente;
  taskCorrente?: string;    // Task ID
  metrics: {                // Statistiche
    taskCompletati: number;
    errori: number;
  };
  createdAt: Date;
  updatedAt: Date;
}
```

### Progetto
```typescript
type StatoProgetto = 'attivo' | 'pausato' | 'completato';

interface Progetto {
  id: string;
  nome: string;
  descrizione: string;
  stato: StatoProgetto;
  agentiIds: string[];
  taskIds: string[];
  createdAt: Date;
  updatedAt: Date;
}
```

### Task
```typescript
type PrioritaTask = 'bassa' | 'media' | 'alta' | 'critica';
type StatoTask = 'todo' | 'in_progress' | 'review' | 'done';

interface Task {
  id: string;
  titolo: string;
  descrizione: string;
  stato: StatoTask;
  priorita: PrioritaTask;
  assegnatoA?: string;      // Agente ID
  progettoId: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}
```

### Company (Stato Globale)
```typescript
interface Company {
  id: string;
  nome: string;
  isOnline: boolean;       // ON/OFF azienda
  undiId: string;           // Reference al manager (non eliminabile)
}
```

---

## 3. Application Layer — Use Cases

Ogni use case è una classe/funzione indipendente che:
1. Prende input
2. Chiama repository
3. Restituisce output
4. Non sa nulla di DB o UI

### Use Cases Principali

| Use Case | Input | Output |
|----------|-------|--------|
| CreaAgente | nome, ruolo, personalità, skills | Agente |
| ModificaAgente | id, campi da aggiornare | Agente |
| EliminaAgente | id | void |
| CreaProgetto | nome, descrizione | Progetto |
| CreaTask | titolo, descrizione, progettoId, priorità | Task |
| AssegnaTask | taskId, agenteId | Task |
| CompletaTask | taskId | Task |
| ToggleCompanyOnline | - | Company |
| GetDashboard | - | DashboardData |

---

## 4. Infrastructure Layer

### Database (Prisma + SQLite)
- Schema definito in `schema.prisma`
- Migration system per versioni
- Seed per dati iniziali

### WebSocket (Socket.io)
```
Eventi:
- 'agente:update'     # Stato agente cambiato
- 'task:update'       # Task aggiornato
- 'company:toggle'    # ON/OFF azienda
- 'notifica:nuova'    # Message per CEO
```

---

## 5. Presentation Layer — UI

### Pagine
1. `/` — Dashboard
2. `/agenti` — Lista + gestione agenti
3. `/progetti` — Lista + gestione progetti
4. `/task` — Board/list task
5. `/impostazioni` — Toggle ON/OFF, config

### Design System
- **Font:** Inter
- **Colors:** 
  - Background: `#0f0f0f`
  - Surface: `#1a1a1a`
  - Primary: `#3b82f6` (blu)
  - Success: `#22c55e`
  - Warning: `#f59e0b`
  - Error: `#ef4444`
  - Text: `#ffffff` / `#a1a1aa`
- **Componenti:** Card, Badge, Button, Modal, Table
- **Animazioni:** Framer Motion

### Componenti Core
```
components/
├── ui/                  # Base components
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Badge.tsx
│   └── Modal.tsx
├── agenti/
│   ├── AgenteCard.tsx
│   └── AgenteForm.tsx
├── progetti/
│   └── ProgettoCard.tsx
├── task/
│   ├── TaskCard.tsx
│   └── TaskBoard.tsx
└── layout/
    ├── Sidebar.tsx
    └── Header.tsx
```

---

## 6. Flusso Operativo

### Azienda OFFLINE
- Tutti gli agenti: stato = offline
- Nessun task elaborato
- Solo lettura e configurazione

### Azienda ONLINE
```
1. Francesco → Undi: "Costruisci feature X"
2. Undi analizza → distribuisce task ai sub-agent
3. Sub-agent lavorano autonomamente
4. Se cambiamenti importanti → Undi notifica Francesco
5. Se task completato → Undi aggiorna stato → notifica
```

### Catena Decisionale
```
Francesco → Undi → Sub-Agenti
                ↑
         (notifiche cambiamenti)
                ↑
Sub-Agenti → Undi → Francesco (approvazione)
```

---

## 7. API Endpoints

### Agenti
```
GET    /api/agenti           # Lista
POST   /api/agenti           # Crea
GET    /api/agenti/:id       # Dettaglio
PUT    /api/agenti/:id       # Modifica
DELETE /api/agenti/:id       # Elimina
```

### Progetti
```
GET    /api/progetti
POST   /api/progetti
GET    /api/progetti/:id
PUT    /api/progetti/:id
DELETE /api/progetti/:id
```

### Task
```
GET    /api/task
POST   /api/task
GET    /api/task/:id
PUT    /api/task/:id
DELETE /api/task/:id
```

### Company
```
GET    /api/company          # Stato attuale
POST   /api/company/toggle   # Toggle ON/OFF
```

---

## 8. Estensibilità

L'architettura è progettata per aggiungere:

- **Nuovi agenti:** Aggiungi enum ruolo + usa same flow
- **Nuove pagine:** Crea componente in presentation
- **Nuovi use cases:** Aggiungi in application
- **Nuovi database:** Cambia solo infrastructure
- **Nuovi canali:** WebSocket, webhook, cron

**Regola:** Ogni cambiamento tocca SOLO il layer necessario.

---

## 9. Todo Iniziale

### Fase 1 — Setup
- [ ] Inizializza Next.js + Tailwind
- [ ] Setup Prisma + SQLite
- [ ] Configura Socket.io

### Fase 2 — Domain + Application
- [ ] Definisci entità
- [ ] Implementa use cases base

### Fase 3 — API
- [ ] Crea endpoints CRUD

### Fase 4 — UI Core
- [ ] Layout + Sidebar
- [ ] Dashboard
- [ ] Toggle ON/OFF

### Fase 5 — Funzionalità
- [ ] Gestione agenti
- [ ] Gestione progetti
- [ ] Gestione task

---

## 10. Note

- **Undi** è hardcoded come manager — non eliminabile
- Dati persistono in SQLite locale
- Backup: copia file `prisma/dev.db`
- WebSocket richiede server Node.js separato o custom server Next.js

---

**Stato:** Specifica tecnica — APPROVATA?
**Ultimo aggiornamento:** 2026-02-14
