import React from 'react';
import { MapPin, Briefcase, Clock } from 'lucide-react';
import { Candidate } from '../../lib/types';
import { useAppStore } from '../../lib/store';

interface CandidateCardProps {
  candidate: Candidate;
}

export const CandidateCard: React.FC<CandidateCardProps> = ({ candidate }) => {
  const selectCandidate = useAppStore(state => state.selectCandidate);

  const handleClick = () => {
    // BACKEND-TODO: BIGQUERY_QUERY - Appeler une Cloud Function pour récupérer les détails complets de ce candidat depuis BigQuery en utilisant son ID.
    selectCandidate(candidate);
  };

  return (
    <div
      onClick={handleClick}
      className="bg-white/40 backdrop-blur-sm border border-white/40 rounded-xl p-4 hover:shadow-lg hover:bg-white/50 transition-all duration-200 cursor-pointer group"
    >
      {/* Avatar & Basic Info */}
      <div className="flex items-center space-x-3 mb-3">
        <img
          src={candidate.avatar}
          alt={candidate.name}
          className="w-12 h-12 rounded-full object-cover ring-2 ring-white/50"
        />
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-purple-800 text-sm truncate group-hover:text-purple-900">
            {candidate.name}
          </h4>
          <p className="text-xs text-purple-600/70 truncate">
            {candidate.currentPosition}
          </p>
        </div>
      </div>

      {/* Company & Location */}
      <div className="space-y-2 mb-3">
        <div className="flex items-center space-x-2 text-xs text-purple-600/70">
          <Briefcase className="w-3 h-3" />
          <span className="truncate">{candidate.company}</span>
        </div>
        <div className="flex items-center space-x-2 text-xs text-purple-600/70">
          <MapPin className="w-3 h-3" />
          <span className="truncate">{candidate.location}</span>
        </div>
        <div className="flex items-center space-x-2 text-xs text-purple-600/70">
          <Clock className="w-3 h-3" />
          <span>{candidate.experience} d'expérience</span>
        </div>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-1">
        {candidate.skills.slice(0, 3).map((skill) => (
          <span
            key={skill}
            className="px-2 py-1 bg-purple-100/50 text-purple-700 text-xs rounded-full"
          >
            {skill}
          </span>
        ))}
        {candidate.skills.length > 3 && (
          <span className="px-2 py-1 bg-purple-100/50 text-purple-600/70 text-xs rounded-full">
            +{candidate.skills.length - 3}
          </span>
        )}
      </div>
    </div>
  );
};