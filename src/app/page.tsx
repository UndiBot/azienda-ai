// Dashboard Page
// Presentation Layer - Neutral Design (Grayscale Only)

'use client';

import { useEffect, useState } from 'react';

interface Agente {
  id: string;
  nome: string;
  ruolo: string;
  personalita: string;
  skills: string[];
  stato: string;
  taskCorrente: string | null;
  taskCompletati: number;
  errori: number;
}

export default function Dashboard() {
  const [agenti, setAgenti] = useState<Agente[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/agenti')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setAgenti(data.data);
      })
      .finally(() => setLoading(false));
  }, []);

  const getRuoloLabel = (ruolo: string) => {
    switch (ruolo) {
      case 'dev': return 'Developer';
      case 'ricercatore': return 'Ricercatore';
      default: return ruolo;
    }
  };

  const getStatoClass = (stato: string) => {
    switch (stato) {
      case 'online': return 'bg-gray-900 dark:bg-white';
      case 'busy': return 'bg-gray-600 dark:bg-gray-400';
      default: return 'bg-gray-300 dark:bg-gray-600';
    }
  };

  const handleEditAgente = (agente: Agente) => {
    console.log('Edit agente:', agente.id);
  };

  if (loading) {
    return <div className="text-gray-500 dark:text-gray-400 text-sm">Caricamento...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Section Title */}
      <div className="text-xs font-medium text-gray-500 dark:text-gray-500 uppercase tracking-wide">Team</div>

      {/* Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {agenti.map((agente) => (
          <div
            key={agente.id}
            className="group relative border border-gray-200 dark:border-gray-800 rounded-lg p-3 hover:border-gray-300 dark:hover:border-gray-700 transition-all"
          >
            {/* Edit Button */}
            <button
              onClick={() => handleEditAgente(agente)}
              className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 p-1 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-opacity"
              title="Modifica agente"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
                <path d="m15 5 4 4"/>
              </svg>
            </button>

            <div className="text-sm font-medium text-gray-900 dark:text-white mb-0.5">
              {agente.nome}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-500 mb-2">
              {getRuoloLabel(agente.ruolo)}
            </div>
            <div className="flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${getStatoClass(agente.stato)}`} />
              <span className="text-xs text-gray-400 dark:text-gray-500 capitalize">
                {agente.stato}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Tasks Section */}
      <div className="border-t border-gray-200 dark:border-gray-800 pt-6">
        <div className="text-xs font-medium text-gray-500 dark:text-gray-500 uppercase tracking-wide mb-3">Task Attivi</div>
        <div className="text-sm text-gray-400 dark:text-gray-500">Nessun task attivo</div>
      </div>
    </div>
  );
}
