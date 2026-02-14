# REGOLE DI SVILUPPO — Big Tech Standards

> Ogni volta che scrivi codice, risolvi un problema o fai una richiesta, LEGGI QUESTO FILE PRIMA.

---

## 1. Architettura — Clean Architecture

### Regola Aurea
> Le dipendenze puntano sempre verso l'interno. Mai il contrario.

```
Presentation → Application → Domain ← Infrastructure
```

- **Domain:** Entità pure — nessuna dipendenza esterna
- **Application:** Use cases — orchestrazione, logica
- **Infrastructure:** Database, API esterne
- **Presentation:** UI — solo display

### Quando aggiungi codice
1. Chiediti: "In quale layer vive questa logica?"
2. Mai far dipendere Domain da qualcosa di esterno
3. Usa interfacce per isolare le dipendenze

---

## 2. Naming — Leggibilità Prima di Tutto

### Variabili e Funzioni
- Nome descrittivo: `getAgenteById` non `getA`
- Verbo + Oggetto: `creaProgetto()`, `aggiornaTask()`
- Booleane come domande: `isOnline`, `hasError`, `canDelete`

### File e Cartelle
- kebab-case: `agente-card.tsx`
- Nomi plurali per collezioni: `agenti/`, `components/`
- Un file per entità: `Agente.ts`, `AgenteRepository.ts`

### Costanti
- UPPER_SNAKE_CASE: `MAX_RETRY_COUNT`, `API_BASE_URL`
- Enum per stati: `StatoAgente = { ONLINE, OFFLINE, BUSY }`

---

## 3. SOLID Principles

### Single Responsibility
- Una classe/funzione = una responsabilità
- "Fa una cosa e la fa bene"

### Open/Closed
- Aperto all'estensione, chiuso alla modifica
- Usa composizione, non ereditanza

### Liskov Substitution
- Sostituire un oggetto con il suo subtype non deve rompere

### Interface Segregation
- Interfacce piccole e specifiche
- Meglio tante piccole che una grande

### Dependency Inversion
- Dipendi da astrazioni, non da implementazioni

---

## 4. Error Handling

### Regole
- Mai `try/catch` vuoto
- Logga sempre l'errore con contesto
- Ritorna errore significativo, non generico

### Esempio
```typescript
// ❌ NO
try { ... } catch { }

// ✅ SÌ
try {
  await saveAgente(agente);
} catch (err) {
  logger.error('Failed to save agente', { agenteId: agente.id, error: err });
  throw new AppError('Impossibile salvare l\'agente', err);
}
```

---

## 5. Testing

### Prima di scrivere codice
- Scrivi i test prima (TDD) se possibile
- Definisci il comportamento atteso

###覆盖率
- Unit test per use cases e domain
- Integration test per API
- E2E per flussi critici

### Naming Test
```typescript
describe('CreaAgente', () => {
  it('dovrebbe creare un agente con stato offline', () => { ... });
  it('dovrebbe lanciare errore se nome mancante', () => { ... });
});
```

---

## 6. Code Review Checklist

Prima di consegnare codice:

- [ ] Naming chiaro?
- [ ] Una funzione = una cosa?
- [ ] Error handling presente?
- [ ] Log con contesto?
- [ ] Tipi TypeScript definiti?
- [ ] Commenti dove necessario (non ovvi)
- [ ] Nessun console.log in produzione
- [ ] Variabili non usate rimosse?

---

## 7. Git & Versioning

### Commit Messages
```
tipo(scope): descrizione

- feat(agenti): aggiunto stato busy
- fix(task): risolto errore assegnazione
- refactor(api): semplificato controller
```

### Branch
```
main        → produzione
develop     → integrazione
feature/XXX → nuova feature
bugfix/XXX  → fix
```

---

## 8. API Design

### REST Principles
-GET → legge
- POST → crea
- PUT → aggiorna (completo)
- PATCH → aggiorna (parziale)
- DELETE → elimina

### Response Standard
```typescript
// Success
{ success: true, data: {...} }

// Error
{ success: false, error: { code: 'NOT_FOUND', message: '...' } }
```

### Status Codes
- 200 → OK
- 201 → Created
- 400 → Bad Request
- 401 → Unauthorized
- 404 → Not Found
- 500 → Server Error

---

## 9. Database & Prisma

### Regole
- Usa migrations, mai toccare DB a mano
- Nome tabella = nome modello in singolare (PascalCase in Prisma)
- Relazioni definite nel schema, non nelle query
- Query nel repository, mai nei controller

### Prisma
```prisma
model Agente {
  id        String   @id @default(uuid())
  nome      String
  stato     StatoAgente @default(OFFLINE)
  progetti  Progetto[]
}
```

---

## 10. Sicurezza

### Mai in codice
- Credenziali hardcoded
- API key in file sorgente
- Query SQL raw (usa ORM)

### Sempre
- Validazione input (Zod)
- Sanitizzazione output
- Autenticazione su endpoint sensibili
- Rate limiting dove serve

---

## 11. Performance

### Regole
- N+1 query → usa include/joins
- Lazy loading dove non serve subito
- Memoizzazione per calcoli costosi
- Immagini ottimizzate

### Monitoring
- Log performance per operazioni lente
- Error tracking (non solo console.log)

---

## 12. Documentazione

### Codice
- Commenta il "perché", non il "cosa"
- JSDoc per funzioni pubbliche
- README per ogni modulo/componente

### API
- OpenAPI/Swagger per endpoint
- Esempi di request/response

---

## 13. UI/UX — Regole Big Tech

### Design System
- Componenti riutilizzabili
- Atomic design: Atoms → Molecules → Organisms
- Props ben definite con Tipi

### Stilizzazione
- Tailwind per styling
- Variabili CSS per theme
- Dark mode sempre supportato

### Accessibilità
- ARIA labels
- Keyboard navigation
- Contrast ratio OK

---

## 14. Workflow di Sviluppo

### Prima di ogni task
1. Leggi SPEC.md
2. Identifica layer coinvolti
3. Scrivi test prima (se TDD)
4. Implementa
5. Code review
6. Test manuali

### Quando risolvi un bug
1. Riproduci il bug
2. Identifica causa radice
3. Scrivi test che fallisce
4. Fix
5. Verifica test passa

---

## 15. Estensibilità Futura

### Principio
> Scrivi oggi pensando a domani, ma non over-engineering.

- Interfacce per astrazione
- Plugin pattern dove servono estensioni
- Configurazione esterna (env var)
- Feature flags per rilasci graduali

---

## 16. Logging & Monitoring

### Log Levels
- `error`: Errori veri
- `warn`: Cose anomale ma gestite
- `info`: Eventi importanti
- `debug`: Dettagli per debug

### Formato
```json
{ "timestamp": "...", "level": "info", "message": "...", "context": {...} }
```

---

## 17. Regex & Validazione

### Usa Zod
```typescript
const AgenteSchema = z.object({
  nome: z.string().min(2),
  ruolo: z.enum(['dev', 'ricercatore', ...]),
  stato: z.enum(['online', 'offline', ...]).default('offline')
});
```

### Mai
- Validazione manuale dispersa nel codice
- Regex senza test

---

## 18. Dependencies

### Regole
- Pochi, mirate dipendenze
- Verifica manutenzione attiva
- Blocca versioni (^ ~)
- Audit periodico

---

## 19. TypeScript Strict

### Config
```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "noUnusedLocals": true
  }
}
```

### Regole
- Mai `any` se non strettamente necessario
- Tipi espliciti per API
- Interfacce per oggetti complessi

---

## 20. Refactoring

### Quando
- Codice duplicato
- Funzioni troppo lunghe (>50 righe?)
- Test troppo complessi
- Naming poco chiaro

### Come
- Piccoli passi
- Test sempre verdi
- Commit separati per refactor

---

## 21. Accessibility (a11y)

### Checklist
- [ ] alt text su immagini
- [ ] label su form
- [ ] focus visibile
- [ ] contrasto colori
- [ ] screen reader testato

---

## 22. CI/CD

### Principi
- Build automatico
- Test automatici
- Deploy automatico su main
- Rollback immediato se fallisce

---

## 23. Pull Request

### Template
```
## Descrizione
...

## Tipo di cambiamento
- [ ] Feature
- [ ] Bug Fix
- [ ] Refactor

## Test
- [ ] Unit test passano
- [ ] Test manuale fatto

## Screenshot (se UI)
```

---

## 24. Onestà Tecnica

### Quando dire "no"
- Se la richiesta è tecnicamente sbagliata
- Se il design è problematico
- Se c'è rischio per sicurezza
- Se i tempi sono irrealistici

### Come dirlo
- Spiega il problema
- Proponi alternative
- Suggerisci compromessi

---

## 25. Risorse

### Clean Architecture
- Robert C. Martin — Clean Architecture

### TypeScript
- typescriptlang.org/docs

### React/Next.js
- nextjs.org/docs

### Prisma
- prisma.io/docs

---

> Questo file si aggiorna. Leggilo prima di ogni sessione di codice.
