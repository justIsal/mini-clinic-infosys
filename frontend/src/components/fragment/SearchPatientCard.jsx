import React, { useRef, useEffect } from 'react';
import { Search, ChevronRight, UserPlus } from 'lucide-react';
import Card, { CardBody } from '../element/Card';
import Button from '../element/Button';

const SearchPatientCard = ({ 
  searchQuery, 
  setSearchQuery, 
  showDropdown, 
  setShowDropdown, 
  searchResults, 
  handleSelectPatient, 
  setNewPatientModalOpen 
}) => {
  const searchRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [setShowDropdown]);

  return (
    <Card className="border-none shadow-xl bg-white/80 backdrop-blur-xl relative overflow-visible z-20">
      <CardBody className="p-6">
        <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
          <Search className="w-5 h-5 mr-2 text-primary-500" />
          Pendaftaran Kunjungan Cepat
        </h2>
        <div className="relative" ref={searchRef}>
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-6 w-6 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Ketik Nama, NIK, atau No. Rekam Medis pasien..."
            value={searchQuery}
            onFocus={() => setShowDropdown(true)}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowDropdown(true);
            }}
            className="block w-full pl-12 pr-4 py-4 text-lg border-2 border-slate-200 rounded-2xl leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium shadow-sm"
          />

          {showDropdown && searchQuery && (
            <div className="absolute w-full mt-2 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-30 animate-in fade-in slide-in-from-top-2">
              <div className="p-2">
                {searchResults?.length > 0 ? (
                  <>
                    <div className="px-3 py-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Hasil Pencarian
                    </div>
                    {searchResults.map((patient) => (
                      <button
                        key={patient.id}
                        onClick={() => handleSelectPatient(patient)}
                        className="w-full text-left flex items-center p-3 hover:bg-slate-50 rounded-xl transition-colors group"
                      >
                        <div className="h-10 w-10 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold mr-3 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                          {patient.name?.charAt(0) || '-'}
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-bold text-slate-800">
                            {patient.name}
                          </div>
                          <div className="text-xs text-slate-500">
                            {patient.noRm} • {patient.nik}
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-primary-500" />
                      </button>
                    ))}
                  </>
                ) : (
                  <div className="p-6 text-center text-slate-500 font-medium">
                    Pasien tidak ditemukan.
                  </div>
                )}
              </div>

              <div className="bg-slate-50 p-3 border-t border-slate-100">
                <Button
                  className="w-full bg-slate-800 hover:bg-slate-900 text-white border-none shadow-md"
                  onClick={() => {
                    setShowDropdown(false);
                    setNewPatientModalOpen(true);
                  }}
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  Tambah Pasien Baru
                </Button>
              </div>
            </div>
          )}
        </div>
      </CardBody>
    </Card>
  );
};

export default SearchPatientCard;
