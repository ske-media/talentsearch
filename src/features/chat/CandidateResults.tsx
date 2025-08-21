import React from 'react';
import { Bot, Download } from 'lucide-react';
import { CandidateResultsData } from '../../lib/types';
import { CandidateCard } from './CandidateCard';
import { Button } from '../../components/ui/Button';

interface CandidateResultsProps {
  results: CandidateResultsData;
}

export const CandidateResults: React.FC<CandidateResultsProps> = ({ results }) => {
  const handleExport = () => {
    // BACKEND-TODO: EXPORT - Appeler une Cloud Function dédiée à l'export, en lui passant les filtres de recherche actuels ou la liste des ID de candidats.
    console.log('Exporting candidates...');
  };

  return (
    <div className="flex justify-start">
      <div className="flex space-x-3 max-w-4xl w-full">
        <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
          <Bot className="w-4 h-4 text-white" />
        </div>
        <div className="bg-white/50 backdrop-blur-sm border border-white/30 rounded-2xl rounded-bl-md p-6 shadow-lg flex-1">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-purple-800 mb-1">
                J'ai trouvé {results.totalCount} candidats correspondant à vos critères
              </h3>
              <p className="text-sm text-purple-600/70">
                Recherche: {results.searchQuery}
              </p>
            </div>
            <Button
              onClick={handleExport}
              variant="secondary"
              size="sm"
            >
              <Download className="w-4 h-4 mr-2" />
              Exporter XLSX
            </Button>
          </div>

          {/* Candidates Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {results.candidates.map((candidate) => (
              <CandidateCard
                key={candidate.id}
                candidate={candidate}
              />
            ))}
          </div>

          <p className="text-xs text-purple-600/60 mt-4">
            {results.timestamp.toLocaleTimeString('fr-FR', { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </p>
        </div>
      </div>
    </div>
  );
};