// Seed - Crea Agenti Iniziali
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Creo agenti iniziali...');

  // Deric - Developer
  const deric = await prisma.agente.create({
    data: {
      nome: 'Deric',
      ruolo: 'dev',
      personalita:
        'Super competitivo, perfectionista, orientato risultati. Nessuna tolleranza per codice mediocre. Lavora velocemente e con precisione chirurgica. Umano ma freddo quando si parla di qualita.',
      skills: JSON.stringify([
        'TypeScript',
        'React',
        'Node.js',
        'Clean Architecture',
        'Performance',
        'Testing',
      ]),
      stato: 'offline',
      taskCompletati: 0,
      errori: 0,
    },
  });
  console.log('Creato:', deric.nome);

  // Marc - Ricercatore
  const marc = await prisma.agente.create({
    data: {
      nome: 'Marc',
      ruolo: 'ricercatore',
      personalita:
        'Analitico, veloce, font di conoscenza. Trova soluzioni che altri non vedono. Competitivo nel trovare informazioni prima di chiunque. Freddo e preciso, ma quando condivide conoscenza diventa contagioso.',
      skills: JSON.stringify([
        'Ricerca',
        'Analisi',
        'Documentazione',
        'Problem Solving',
        'Apprendimento Veloce',
      ]),
      stato: 'offline',
      taskCompletati: 0,
      errori: 0,
    },
  });
  console.log('Creato:', marc.nome);

  // Company
  await prisma.company.create({
    data: {
      nome: 'Azienda AI',
      isOnline: false,
    },
  });
  console.log('Creato: Company');

  console.log('\n✅ Team creato con successo!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
