-- CreateTable
CREATE TABLE "Agente" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nome" TEXT NOT NULL,
    "ruolo" TEXT NOT NULL,
    "personalita" TEXT NOT NULL,
    "skills" TEXT NOT NULL,
    "stato" TEXT NOT NULL DEFAULT 'offline',
    "taskCorrente" TEXT,
    "taskCompletati" INTEGER NOT NULL DEFAULT 0,
    "errori" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Progetto" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nome" TEXT NOT NULL,
    "descrizione" TEXT NOT NULL,
    "stato" TEXT NOT NULL DEFAULT 'attivo',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "ProgettoAgente" (
    "progettoId" TEXT NOT NULL,
    "agenteId" TEXT NOT NULL,

    PRIMARY KEY ("progettoId", "agenteId"),
    CONSTRAINT "ProgettoAgente_progettoId_fkey" FOREIGN KEY ("progettoId") REFERENCES "Progetto" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "ProgettoAgente_agenteId_fkey" FOREIGN KEY ("agenteId") REFERENCES "Agente" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Task" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "titolo" TEXT NOT NULL,
    "descrizione" TEXT NOT NULL,
    "stato" TEXT NOT NULL DEFAULT 'todo',
    "priorita" TEXT NOT NULL DEFAULT 'media',
    "tags" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "progettoId" TEXT NOT NULL,
    "assegnatoId" TEXT,
    CONSTRAINT "Task_progettoId_fkey" FOREIGN KEY ("progettoId") REFERENCES "Progetto" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Task_assegnatoId_fkey" FOREIGN KEY ("assegnatoId") REFERENCES "Agente" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Company" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nome" TEXT NOT NULL,
    "isOnline" BOOLEAN NOT NULL DEFAULT false,
    "updatedAt" DATETIME NOT NULL
);
