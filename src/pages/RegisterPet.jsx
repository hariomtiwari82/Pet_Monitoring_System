import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PawPrint, Camera, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import { usePet } from '../context/PetContext';
import { validCollarIds } from '../utils/mockData';
import Navbar from '../components/Navbar';

const dogBreeds = ['Golden Retriever', 'Labrador', 'German Shepherd', 'Bulldog', 'Poodle', 'Beagle', 'Rottweiler', 'Siberian Husky', 'Boxer', 'Dachshund'];
const catBreeds = ['Persian Cat', 'Maine Coon', 'Siamese', 'Ragdoll', 'Bengal', 'British Shorthair', 'Sphynx', 'Scottish Fold', 'Abyssinian', 'Russian Blue'];

const CollarVerifyStatus = ({ status }) => {
  if (status === 'idle') return null;
  if (status === 'checking') return (
    <div className="flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400">
      <Loader size={14} className="animate-spin" /> Verifying collar...
    </div>
  );
  if (status === 'valid') return (
    <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
      <CheckCircle size={14} /> Collar verified — ready to link
    </div>
  );
  if (status === 'taken') return (
    <div className="flex items-center gap-2 text-sm text-amber-600 dark:text-amber-400">
      <AlertCircle size={14} /> This collar is already registered to another pet
    </div>
  );
  return (
    <div className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400">
      <AlertCircle size={14} /> Collar not found. Check the ID and try again.
    </div>
  );
};

const RegisterPet = () => {
  const navigate = useNavigate();
  const { addPet, pets } = usePet();

  const [form, setForm] = useState({
    name: '', category: 'Dog', breed: '', gender: 'Male',
    dateOfBirth: '', weight: '', collarId: '', photo: null, photoPreview: null,
  });
  const [collarStatus, setCollarStatus] = useState('idle');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const breeds = form.category === 'Dog' ? dogBreeds : catBreeds;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value, ...(name === 'category' ? { breed: '' } : {}) }));
    if (name === 'collarId') setCollarStatus('idle');
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setForm(prev => ({ ...prev, photo: file, photoPreview: reader.result }));
    reader.readAsDataURL(file);
  };

  // Simulate collar verification — replace with: GET /api/devices/:collarId
  const verifyCollar = async () => {
    if (!form.collarId.trim()) return;
    setCollarStatus('checking');
    await new Promise(r => setTimeout(r, 1200)); // Simulate network delay
    const exists = validCollarIds.includes(form.collarId.toUpperCase());
    const alreadyTaken = pets.some(p => p.collarId === form.collarId.toUpperCase());
    if (!exists) setCollarStatus('not_found');
    else if (alreadyTaken) setCollarStatus('taken');
    else setCollarStatus('valid');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) { setError('Pet name is required.'); return; }
    if (!form.breed) { setError('Please select a breed.'); return; }
    if (collarStatus !== 'valid') { setError('Please verify your collar ID before registering.'); return; }
    setError('');
    setLoading(true);
    try {
      await new Promise(r => setTimeout(r, 800));
      const newPet = addPet({
        name: form.name.trim(),
        category: form.category,
        breed: form.breed,
        gender: form.gender,
        dateOfBirth: form.dateOfBirth,
        weight: parseFloat(form.weight) || 0,
        collarId: form.collarId.toUpperCase(),
        photo: form.photoPreview,
      });
      navigate(`/dashboard/${newPet._id}`);
    } catch {
      setError('Failed to register pet. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-green-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex w-16 h-16 bg-gradient-to-br from-teal-500 to-green-500 rounded-2xl items-center justify-center mb-4 shadow-lg">
            <PawPrint size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Register Your Pet</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">Link your smart collar to start monitoring</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 p-8">
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-3 mb-6 flex items-center gap-2">
              <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Photo upload */}
            <div className="flex flex-col items-center gap-3">
              <div className="relative">
                <div className="w-24 h-24 rounded-2xl bg-teal-50 dark:bg-teal-900/20 border-2 border-dashed border-teal-300 dark:border-teal-700 flex items-center justify-center overflow-hidden">
                  {form.photoPreview ? (
                    <img src={form.photoPreview} alt="Pet" className="w-full h-full object-cover" />
                  ) : (
                    <PawPrint size={32} className="text-teal-300 dark:text-teal-700" />
                  )}
                </div>
                <label className="absolute -bottom-2 -right-2 w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-teal-700 transition-colors shadow-md">
                  <Camera size={14} className="text-white" />
                  <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
                </label>
              </div>
              <p className="text-xs text-gray-400">Upload pet photo (optional)</p>
            </div>

            {/* Name + Category */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">Pet Name *</label>
                <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Bruno"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">Category *</label>
                <select name="category" value={form.category} onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent">
                  <option>Dog</option>
                  <option>Cat</option>
                </select>
              </div>
            </div>

            {/* Breed + Gender */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">Breed *</label>
                <select name="breed" value={form.breed} onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent">
                  <option value="">Select breed</option>
                  {breeds.map(b => <option key={b}>{b}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">Gender</label>
                <select name="gender" value={form.gender} onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent">
                  <option>Male</option>
                  <option>Female</option>
                </select>
              </div>
            </div>

            {/* DOB + Weight */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">Date of Birth</label>
                <input type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">Weight (kg)</label>
                <input type="number" name="weight" value={form.weight} onChange={handleChange} placeholder="e.g. 28.5" step="0.1"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent" />
              </div>
            </div>

            {/* Collar ID */}
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">Collar Unique ID *</label>
              <div className="flex gap-2">
                <input
                  type="text" name="collarId" value={form.collarId} onChange={handleChange}
                  placeholder="e.g. PL-DOG-7A82F1"
                  className="flex-1 px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent font-mono"
                />
                <button type="button" onClick={verifyCollar} disabled={!form.collarId || collarStatus === 'checking'}
                  className="px-4 py-3 bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300 rounded-xl text-sm font-medium hover:bg-teal-200 dark:hover:bg-teal-900/60 transition-colors disabled:opacity-50 whitespace-nowrap">
                  Verify
                </button>
              </div>
              <div className="mt-2"><CollarVerifyStatus status={collarStatus} /></div>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                Try: PL-DOG-5C44A2 or PL-CAT-9E12B7 (demo collars)
              </p>
            </div>

            <button type="submit" disabled={loading || collarStatus !== 'valid'}
              className="w-full py-3.5 bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white rounded-xl font-semibold transition-colors shadow-sm flex items-center justify-center gap-2">
              {loading ? (
                <><div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Registering Pet...</>
              ) : 'Register Pet & Open Dashboard'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPet;
