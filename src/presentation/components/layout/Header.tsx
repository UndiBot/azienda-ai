// Layout Components - Header
// Presentation Layer - Neutral Design (Grayscale Only)

'use client';

import { useState, useEffect, useRef } from 'react';

interface Company {
  id: string;
  nome: string;
  isOnline: boolean;
}

interface Progetto {
  id: string;
  nome: string;
  descrizione: string;
  stato: string;
}

export function Header() {
  const [company, setCompany] = useState<Company | null>(null);
  const [progetti, setProgetti] = useState<Progetto[]>([]);
  const [selectedProgetto, setSelectedProgetto] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [newProgetto, setNewProgetto] = useState({ nome: '', descrizione: '' });
  const [saving, setSaving] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchProgetti();
    fetchCompany();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const fetchCompany = () => {
    fetch('/api/company')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setCompany(data.data);
      });
  };

  const fetchProgetti = () => {
    fetch('/api/progetti')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setProgetti(data.data);
          if (data.data.length > 0 && !selectedProgetto) {
            setSelectedProgetto(data.data[0].id);
          }
        }
      });
  };

  const toggleCompany = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/company', { method: 'POST' });
      const data = await res.json();
      if (data.success) setCompany(data.data);
    } catch (error) {
      console.error('Failed to toggle company:', error);
    }
    setLoading(false);
  };

  const handleCreateProgetto = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      const res = await fetch('/api/progetti', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProgetto),
      });
      const data = await res.json();
      
      if (data.success) {
        setNewProgetto({ nome: '', descrizione: '' });
        fetchProgetti();
        setShowModal(false);
      } else {
        alert(data.error.message);
      }
    } catch (err) {
      alert('Errore nella creazione');
    }
    
    setSaving(false);
  };

  const handleDeleteProgetto = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm('Sei sicuro di eliminare questo progetto?')) return;
    
    try {
      const res = await fetch(`/api/progetti?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      
      if (data.success) {
        fetchProgetti();
        if (selectedProgetto === id) {
          setSelectedProgetto(progetti.find(p => p.id !== id)?.id || '');
        }
      }
    } catch (err) {
      alert('Errore nell\'eliminazione');
    }
  };

  const selectedProgettoData = progetti.find(p => p.id === selectedProgetto);

  return (
    <header className="h-12 bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-6">
      {/* Progetti Dropdown */}
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          className="flex items-center gap-2 px-3 py-1.5 text-xs border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 rounded hover:bg-gray-50 dark:hover:bg-gray-800"
        >
          <span>{selectedProgettoData?.nome || 'Seleziona'}</span>
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {showDropdown && (
          <div className="absolute top-full left-0 mt-1 w-56 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50">
            <div className="p-2 max-h-60 overflow-auto">
              {progetti.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between px-3 py-2 rounded cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800"
                  onClick={() => {
                    setSelectedProgetto(p.id);
                    setShowDropdown(false);
                  }}
                >
                  <span className="text-xs text-gray-700 dark:text-gray-300">{p.nome}</span>
                  <button
                    onClick={(e) => handleDeleteProgetto(p.id, e)}
                    className="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    ✕
                  </button>
                </div>
              ))}
              {progetti.length === 0 && (
                <div className="px-3 py-2 text-xs text-gray-400">Nessun progetto</div>
              )}
            </div>
            <div className="border-t border-gray-200 dark:border-gray-700 p-2">
              <button
                onClick={() => {
                  setShowDropdown(false);
                  setShowModal(true);
                }}
                className="w-full text-center px-3 py-1.5 text-xs bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded hover:bg-gray-800"
              >
                + Nuovo
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Right Side - Status + Toggle */}
      <div className="flex items-center gap-4">
        {/* Status */}
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${company?.isOnline ? 'bg-gray-900 dark:bg-white' : 'bg-gray-300 dark:bg-gray-600'}`} />
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {company?.isOnline ? 'ONLINE' : 'OFFLINE'}
          </span>
        </div>

        {/* Toggle Button */}
        <button
          onClick={toggleCompany}
          disabled={loading}
          className="px-3 py-1 text-xs font-medium rounded border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors disabled:opacity-50"
        >
          {company?.isOnline ? 'Spegni' : 'Accendi'}
        </button>
      </div>

      {/* Modal - Nuovo Progetto */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-xl w-full max-w-sm p-4 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-medium text-gray-900 dark:text-white">Nuovo Progetto</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                ✕
              </button>
            </div>
            
            <form onSubmit={handleCreateProgetto} className="space-y-3">
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">Nome</label>
                <input
                  type="text"
                  value={newProgetto.nome}
                  onChange={(e) => setNewProgetto({ ...newProgetto, nome: e.target.value })}
                  className="input w-full text-xs"
                  placeholder="Nome progetto"
                  required
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">Descrizione</label>
                <textarea
                  value={newProgetto.descrizione}
                  onChange={(e) => setNewProgetto({ ...newProgetto, descrizione: e.target.value })}
                  className="input w-full h-16 text-xs"
                  placeholder="Descrizione"
                  required
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-3 py-1.5 text-xs border border-gray-300 dark:border-gray-700 rounded text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  Annulla
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-3 py-1.5 text-xs bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded hover:bg-gray-800 disabled:opacity-50"
                >
                  {saving ? 'Creando...' : 'Crea'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </header>
  );
}
