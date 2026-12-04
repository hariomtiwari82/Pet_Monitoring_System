import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PawPrint, Camera, Save, Trash2, AlertTriangle } from 'lucide-react';
import { usePet } from '../context/PetContext';
import { getAgeFromDOB } from '../utils/helpers';

const dogBreeds = ['Golden Retriever', 'Labrador', 'German Shepherd', 'Bulldog', 'Poodle', 'Beagle', 'Rottweiler', 'Siberian Husky', 'Boxer', 'Dachshund'];
const catBreeds = ['Persian Cat', 'Maine Coon', 'Siamese', 'Ragdoll', 'Bengal', 'British Shorthair', 'Sphynx', 'Scottish Fold', 'Abyssinian', 'Russian Blue'];

const PetProfile = () => {
  const { petId } = useParams();
  const navigate = useNavigate();
  const { pets, updatePet, deletePet, collarData } = usePet();
  const pet = pets.find(p => p._id === petId);
  const collar = collarData[petId];

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(pet ? { ...pet } : {});
  const [saving, setSaving] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [saved, setSaved] = useState(false);

  if (!pet) return (
    <div className="flex items-center justify-center h-64 text-gray-500 dark:text-gray-400">
      Pet not found.
    </div>
  );

  const breeds = form.category === 'Dog' ? dogBreeds : catBreeds;

  const handleSave = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 600));
    updatePet(petId, { name: form.name, breed: form.breed, weight: form.weight, photo: form.photo });
    setSaving(false);
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setForm(prev => ({ ...prev, photo: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleDelete = () => {
    deletePet(petId);
    navigate('/dashboard/pet001');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Pet Profile</h2>
        <button onClick={() => setEditing(!editing)}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${editing ? 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300' : 'bg-teal-600 text-white hover:bg-teal-700'}`}>
          {editing ? 'Cancel' : 'Edit Profile'}
        </button>
      </div>

      {saved && (
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-3 text-sm text-green-600 dark:text-green-400">
          Profile updated successfully.
        </div>
      )}

      {/* Photo + basic info */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="relative flex-shrink-0">
            <div className="w-28 h-28 rounded-2xl overflow-hidden bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center">
              {form.photo ? (
                <img src={form.photo} alt={pet.name} className="w-full h-full object-cover" />
              ) : (
                <PawPrint size={44} className="text-teal-400" />
              )}
            </div>
            {editing && (
              <label className="absolute -bottom-2 -right-2 w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-teal-700 shadow-md">
                <Camera size={14} className="text-white" />
                <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
              </label>
            )}
          </div>
          <div className="flex-1 space-y-3 w-full">
            {editing ? (
              <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                className="text-xl font-bold bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl px-3 py-2 text-gray-900 dark:text-white w-full focus:outline-none focus:ring-2 focus:ring-teal-500" />
            ) : (
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{pet.name}</h3>
            )}
            <div className="flex flex-wrap gap-2">
              <span className="bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 px-3 py-1 rounded-full text-sm">{pet.category}</span>
              <span className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-sm">{pet.gender}</span>
              <span className={`px-3 py-1 rounded-full text-sm ${collar?.isConnected ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : 'bg-red-100 text-red-600'}`}>
                {collar?.isConnected ? '🟢 Collar Connected' : '🔴 Collar Offline'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 space-y-4">
        <h4 className="font-semibold text-gray-900 dark:text-white">Pet Details</h4>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide block mb-1.5">Breed</label>
            {editing ? (
              <select value={form.breed} onChange={e => setForm(p => ({ ...p, breed: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500">
                {breeds.map(b => <option key={b}>{b}</option>)}
              </select>
            ) : (
              <p className="text-sm font-medium text-gray-900 dark:text-white">{pet.breed}</p>
            )}
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide block mb-1.5">Weight</label>
            {editing ? (
              <div className="flex items-center gap-2">
                <input type="number" value={form.weight} step="0.1" onChange={e => setForm(p => ({ ...p, weight: e.target.value }))}
                  className="flex-1 px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
                <span className="text-sm text-gray-400">kg</span>
              </div>
            ) : (
              <p className="text-sm font-medium text-gray-900 dark:text-white">{pet.weight} kg</p>
            )}
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide block mb-1.5">Date of Birth</label>
            <p className="text-sm font-medium text-gray-900 dark:text-white">{pet.dateOfBirth || 'Not set'}</p>
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide block mb-1.5">Age</label>
            <p className="text-sm font-medium text-gray-900 dark:text-white">{getAgeFromDOB(pet.dateOfBirth)}</p>
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide block mb-1.5">Collar ID</label>
            <p className="text-sm font-mono font-bold text-teal-600 dark:text-teal-400">{pet.collarId}</p>
            <p className="text-xs text-gray-400 mt-0.5">Collar ID cannot be changed here</p>
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide block mb-1.5">Registered On</label>
            <p className="text-sm font-medium text-gray-900 dark:text-white">{new Date(pet.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        {editing && (
          <button onClick={handleSave} disabled={saving}
            className="flex items-center gap-2 px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-medium text-sm transition-colors shadow-sm disabled:opacity-60">
            {saving ? <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> : <Save size={14} />}
            Save Changes
          </button>
        )}
      </div>

      {/* Danger zone */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-red-100 dark:border-red-900/30">
        <h4 className="font-semibold text-red-600 dark:text-red-400 mb-2 flex items-center gap-2">
          <AlertTriangle size={16} /> Danger Zone
        </h4>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Removing this pet will delete all associated data. This cannot be undone.</p>
        {showDelete ? (
          <div className="flex gap-3">
            <button onClick={handleDelete} className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-medium transition-colors">
              Yes, Remove Pet
            </button>
            <button onClick={() => setShowDelete(false)} className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl text-sm font-medium">
              Cancel
            </button>
          </div>
        ) : (
          <button onClick={() => setShowDelete(true)} className="flex items-center gap-2 px-4 py-2 border border-red-300 dark:border-red-800 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl text-sm font-medium transition-colors">
            <Trash2 size={14} /> Remove Pet
          </button>
        )}
      </div>
    </div>
  );
};

export default PetProfile;
