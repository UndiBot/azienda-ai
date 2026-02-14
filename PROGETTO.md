# PROGETTO.md — Stato Corrente

> Leggi questo file ad ogni sessione per capire dove siamo.

---

## Nome Progetto
**(da definire)** — AI Company Management System

## Fase Attuale
**Fase 2 — Domain + Application** (completata)
- Setup Next.js + Prisma + SQLite ✓
- Domain entities (Agente, Progetto, Task, Company) ✓
- Repository interfaces ✓
- Use cases (CRUD agenti) ✓
- API endpoints (agenti) ✓
- Database migrato ✓
- **Team creato: Deric + Marc** ✓

## Prossima Fase
**Fase 3** — API complete (Progetti, Task, Company)

---

## Team

| Nome | Ruolo | Personalità | Status |
|------|-------|-------------|--------|
| Undi | Manager | (tu) | Attivo |
| Deric | Developer | Super competitivo, perfectionista, orientato risultati | ✅ Creato |
| Marc | Ricercatore | Analitico, veloce, font di conoscenza | ✅ Creato |

---

## Stack
- **Frontend:** Next.js 16 + Tailwind CSS
- **Backend:** Next.js API Routes
- **Database:** Prisma + SQLite
- **Real-time:** Socket.io (da implementare)

---

## Struttura Cartelle (Clean Architecture)
```
src/
├── domain/           # Entità + interfacce
├── application/     # Use cases
├── infrastructure/  # DB + WebSocket
└── presentation/   # UI
```

---

## Cosa Manca
- [ ] Definire entità in codice
- [ ] Implementare use cases
- [ ] Creare API endpoints
- [ ] UI Dashboard + Agent cards
- [ ] Toggle ON/OFF azienda

---

## Note
- Francesco non sa programmare — guiadalo sempre
- Leggi REGOLE.md prima di ogni task di codice
- Ogni cambiamento passa prima da Francesco

---

**Ultimo aggiornamento:** 2026-02-14
