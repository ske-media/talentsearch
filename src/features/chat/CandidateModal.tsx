import React from 'react';
import { X, Mail, Linkedin, MapPin, Briefcase, GraduationCap, Clock } from 'lucide-react';
import { useAppStore } from '../../lib/store';
import { Button } from '../../components/ui/Button';

export const CandidateModal: React.FC = () => {
  const { selectedCandidate, closeCandidate } = useAppStore();

  if (!selectedCandidate) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white/90 backdrop-blur-md rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-purple-200/50">
          <h2 className="text-xl font-bold text-purple-800">Profil complet</h2>
          <button
            onClick={closeCandidate}
            className="p-2 hover:bg-purple-100/50 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-purple-600" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Basic Info */}
          <div className="flex items-start space-x-4 mb-6">
            <img
              src={selectedCandidate.avatar}
              alt={selectedCandidate.name}
              className="w-20 h-20 rounded-xl object-cover ring-2 ring-white/50"
            />
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-purple-800 mb-1">
                {selectedCandidate.name}
              </h3>
              <p className="text-lg text-purple-600 mb-2">
                {selectedCandidate.currentPosition}
              </p>
              <div className="flex items-center space-x-4 text-sm text-purple-600/70">
                <div className="flex items-center space-x-1">
                  <Briefcase className="w-4 h-4" />
                  <span>{selectedCandidate.company}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MapPin className="w-4 h-4" />
                  <span>{selectedCandidate.location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{selectedCandidate.experience}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="bg-purple-50/50 rounded-xl p-4 mb-6">
            <h4 className="font-semibold text-purple-800 mb-3">Contact</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-purple-600" />
                <a
                  href={`mailto:${selectedCandidate.email}`}
                  className="text-purple-600 hover:text-purple-800 transition-colors"
                >
                  {selectedCandidate.email}
                </a>
              </div>
              {selectedCandidate.linkedin && (
                <div className="flex items-center space-x-3">
                  <Linkedin className="w-4 h-4 text-purple-600" />
                  <a
                    href={`https://linkedin.com/in/${selectedCandidate.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-600 hover:text-purple-800 transition-colors"
                  >
                    linkedin.com/in/{selectedCandidate.linkedin}
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Education */}
          <div className="mb-6">
            <div className="flex items-center space-x-2 mb-3">
              <GraduationCap className="w-5 h-5 text-purple-600" />
              <h4 className="font-semibold text-purple-800">Formation</h4>
            </div>
            <p className="text-purple-700 bg-purple-50/50 rounded-lg p-3">
              {selectedCandidate.education}
            </p>
          </div>

          {/* Skills */}
          <div className="mb-6">
            <h4 className="font-semibold text-purple-800 mb-3">Compétences</h4>
            <div className="flex flex-wrap gap-2">
              {selectedCandidate.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-gradient-to-r from-pink-100 to-purple-100 text-purple-700 text-sm rounded-full border border-purple-200/50"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex space-x-3">
            <Button className="flex-1">
              Contacter le candidat
            </Button>
            <Button variant="secondary" className="flex-1">
              Ajouter aux favoris
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};