import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  UploadCloud,
  Camera,
  CheckCircle2,
  Trash2,
  ShieldCheck,
  Car,
  Sparkles,
  Phone,
  ImagePlus,
} from 'lucide-react';
import type { ShopConfig } from '../config/shopConfig';

interface EstimateDrawerProps {
  open: boolean;
  initialServiceId?: string;
  config: ShopConfig;
  onClose: () => void;
}

interface AttachedPhoto {
  id: string;
  name: string;
  sizeLabel: string;
  previewUrl: string;
  isObjectUrl?: boolean;
}

const SERVICE_OPTIONS = [
  { id: 'collision', label: 'Collision Repair' },
  { id: 'paint', label: 'Paint & Refinishing' },
  { id: 'dent-hail', label: 'Dent & Hail Repair' },
  { id: 'frame-adas', label: 'Bumper / Frame / ADAS' },
  { id: 'mechanical-fleet', label: 'Auto & Fleet Service' },
];

const SAMPLE_DEMO_PHOTOS: AttachedPhoto[] = [
  {
    id: 'sample-1',
    name: 'front-left-bumper-damage.jpg',
    sizeLabel: '642 KB',
    previewUrl: '/images/before-collision.jpg',
  },
  {
    id: 'sample-2',
    name: 'driver-door-scratch.jpg',
    sizeLabel: '704 KB',
    previewUrl: '/images/before-paint.jpg',
  },
];

export const EstimateDrawer: React.FC<EstimateDrawerProps> = ({
  open,
  initialServiceId,
  config,
  onClose,
}) => {
  const [serviceId, setServiceId] = useState(initialServiceId || 'collision');
  const [year, setYear] = useState('');
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [insurance, setInsurance] = useState('Paying via Insurance (Not Sure Yet)');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [photos, setPhotos] = useState<AttachedPhoto[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [isDraggingFiles, setIsDraggingFiles] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open && initialServiceId) {
      setServiceId(initialServiceId);
    }
  }, [open, initialServiceId]);

  // Escape key to close
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  // Lock background scroll while open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const addFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const nextPhotos: AttachedPhoto[] = [];
    Array.from(fileList).forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      const kb = Math.max(1, Math.round(file.size / 1024));
      const sizeLabel = kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`;
      nextPhotos.push({
        id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: file.name,
        sizeLabel,
        previewUrl: URL.createObjectURL(file),
        isObjectUrl: true,
      });
    });
    if (nextPhotos.length > 0) {
      setPhotos((prev) => [...prev, ...nextPhotos].slice(0, 6));
    }
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target?.isObjectUrl) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter((p) => p.id !== id);
    });
  };

  const attachSamplePhotos = () => {
    setPhotos((prev) => {
      const existingIds = new Set(prev.map((p) => p.id));
      const additions = SAMPLE_DEMO_PHOTOS.filter((s) => !existingIds.has(s.id));
      return [...prev, ...additions].slice(0, 6);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!year.trim() || !make.trim() || !model.trim()) {
      setError('Please enter your vehicle year, make, and model.');
      return;
    }
    if (!fullName.trim() || !phone.trim()) {
      setError('Please enter your name and mobile phone number for your estimate.');
      return;
    }
    setError(null);
    const refNumber = `EST-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refNumber);
  };

  const handleReset = () => {
    photos.forEach((p) => {
      if (p.isObjectUrl) URL.revokeObjectURL(p.previewUrl);
    });
    setYear('');
    setMake('');
    setModel('');
    setFullName('');
    setPhone('');
    setEmail('');
    setNotes('');
    setPhotos([]);
    setError(null);
    setSubmittedRef(null);
  };

  const selectedServiceLabel =
    SERVICE_OPTIONS.find((s) => s.id === serviceId)?.label || 'Collision Repair';

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="estimate-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
          />

          {/* Slide-Over Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 w-full max-w-xl bg-white h-full shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-slate-950 text-white px-6 py-5 flex items-start justify-between gap-4 border-b border-slate-800 shrink-0">
              <div>
                <div className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-widest text-accent-on-dark font-semibold">
                  <Camera className="w-3.5 h-3.5" />
                  <span>Free Digital Estimate Desk</span>
                </div>
                <h2
                  id="estimate-drawer-title"
                  className="font-display text-xl sm:text-2xl font-bold text-white mt-1"
                >
                  Request Your Free Repair Estimate
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  {config.brand.shopName} • {config.contact.city}, {config.contact.state}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                aria-label="Close estimate drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {submittedRef ? (
                /* Instant Confirmation State */
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-4 space-y-6"
                >
                  <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-3">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <p className="font-mono-tech text-xs font-bold uppercase tracking-widest text-emerald-700">
                      Estimate Request Confirmed • Ref #{submittedRef}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-slate-950">
                      We Have Your Vehicle Details, {fullName.split(' ')[0]}!
                    </h3>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      A senior collision estimator at{' '}
                      <strong className="text-slate-950">{config.brand.shopName}</strong> is
                      reviewing your submission and will text or call{' '}
                      <strong className="font-mono-tech text-slate-950">{phone}</strong> within 30
                      business minutes.
                    </p>
                  </div>

                  {/* Summary Card */}
                  <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-3 text-sm">
                    <h4 className="font-mono-tech text-[11px] uppercase tracking-widest text-slate-500 font-semibold">
                      Submitted Estimate Summary
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-xs text-slate-500">Service Selected</p>
                        <p className="font-semibold text-slate-950">{selectedServiceLabel}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Vehicle</p>
                        <p className="font-semibold text-slate-950">
                          {year} {make} {model}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Insurance / Billing</p>
                        <p className="font-medium text-slate-800">{insurance}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Damage Photos</p>
                        <p className="font-medium text-slate-800">
                          {photos.length > 0
                            ? `${photos.length} photo${photos.length > 1 ? 's' : ''} attached`
                            : 'In-bay inspection'}
                        </p>
                      </div>
                    </div>

                    {photos.length > 0 && (
                      <div className="pt-2 flex items-center gap-2 overflow-x-auto">
                        {photos.map((photo) => (
                          <img
                            key={photo.id}
                            src={photo.previewUrl}
                            alt={photo.name}
                            className="w-16 h-12 rounded-lg object-cover border border-slate-300 shrink-0"
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={config.contact.phoneHref}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 hover:bg-slate-50 transition"
                    >
                      <Phone className="w-4 h-4 text-accent" />
                      Need Immediate Tow? Call Shop
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="flex-1 px-4 py-3 rounded-xl bg-slate-950 text-white text-sm font-semibold hover:bg-slate-800 transition cursor-pointer"
                    >
                      Start Another Estimate
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form id="estimate-drawer-form" onSubmit={handleSubmit} className="space-y-6" noValidate>
                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800 font-medium"
                    >
                      {error}
                    </div>
                  )}

                  {/* Step 1: Service Type */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2.5">
                      1. Select Service Type
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {SERVICE_OPTIONS.map((opt) => {
                        const active = serviceId === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setServiceId(opt.id)}
                            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                              active
                                ? 'bg-slate-950 text-white border-slate-950 shadow-xs'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: Vehicle Details */}
                  <div className="space-y-3">
                    <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700">
                      <Car className="w-3.5 h-3.5 text-accent" />
                      <span>2. Vehicle Information</span>
                    </label>
                    <div className="grid grid-cols-3 gap-2.5">
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={4}
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        placeholder="Year *"
                        aria-label="Vehicle Year"
                        className="px-3 py-2.5 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-slate-950 placeholder:text-slate-400 focus:bg-white ring-accent"
                      />
                      <input
                        type="text"
                        value={make}
                        onChange={(e) => setMake(e.target.value)}
                        placeholder="Make *"
                        aria-label="Vehicle Make"
                        className="px-3 py-2.5 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-slate-950 placeholder:text-slate-400 focus:bg-white ring-accent"
                      />
                      <input
                        type="text"
                        value={model}
                        onChange={(e) => setModel(e.target.value)}
                        placeholder="Model *"
                        aria-label="Vehicle Model"
                        className="px-3 py-2.5 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-slate-950 placeholder:text-slate-400 focus:bg-white ring-accent"
                      />
                    </div>

                    <div>
                      <select
                        value={insurance}
                        onChange={(e) => setInsurance(e.target.value)}
                        aria-label="Insurance or payment method"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-slate-900 focus:bg-white ring-accent"
                      >
                        <option>Paying via Insurance (Not Sure Yet)</option>
                        {config.insuranceCarriers.map((carrier) => (
                          <option key={carrier} value={`Insurance — ${carrier}`}>
                            Insurance — {carrier}
                          </option>
                        ))}
                        <option value="Self-Pay / Out of Pocket">Self-Pay / Out of Pocket</option>
                        <option value="Commercial / Business Fleet">Commercial / Business Fleet</option>
                      </select>
                    </div>
                  </div>

                  {/* Step 3: Damage Photo Upload & Preview */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                        3. Attach Damage Photos (Optional)
                      </label>
                      <button
                        type="button"
                        onClick={attachSamplePhotos}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent hover:underline cursor-pointer"
                      >
                        <Sparkles className="w-3 h-3" />
                        Load Sample Photos
                      </button>
                    </div>

                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        setIsDraggingFiles(true);
                      }}
                      onDragLeave={() => setIsDraggingFiles(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setIsDraggingFiles(false);
                        addFiles(e.dataTransfer.files);
                      }}
                      onClick={() => fileInputRef.current?.click()}
                      className={`rounded-2xl border-2 border-dashed p-5 text-center transition cursor-pointer ${
                        isDraggingFiles
                          ? 'border-accent bg-accent-soft'
                          : 'border-slate-300 bg-slate-50/70 hover:border-slate-400 hover:bg-slate-50'
                      }`}
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={(e) => addFiles(e.target.files)}
                      />
                      <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center mx-auto mb-2.5 shadow-xs">
                        <UploadCloud className="w-5 h-5 text-accent" />
                      </div>
                      <p className="text-sm font-semibold text-slate-900">
                        Click to upload or drag &amp; drop damage photos
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        Tip: Include 1 wide angle + 1 close-up (JPG, PNG, HEIC • up to 6 photos)
                      </p>
                    </div>

                    {/* Photo Preview Grid */}
                    {photos.length > 0 && (
                      <div className="grid grid-cols-3 gap-2.5">
                        {photos.map((photo) => (
                          <div
                            key={photo.id}
                            className="group relative rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[4/3]"
                          >
                            <img
                              src={photo.previewUrl}
                              alt={photo.name}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 to-transparent px-2 py-1.5">
                              <p className="text-[10px] text-white truncate font-medium">
                                {photo.name}
                              </p>
                              <p className="text-[9px] font-mono-tech text-slate-300">
                                {photo.sizeLabel}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                removePhoto(photo.id);
                              }}
                              className="absolute top-1.5 right-1.5 w-6 h-6 rounded-md bg-slate-950/80 text-white hover:bg-red-600 flex items-center justify-center transition cursor-pointer"
                              aria-label={`Remove ${photo.name}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                        {photos.length < 6 && (
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="rounded-xl border border-dashed border-slate-300 hover:border-slate-400 bg-slate-50 flex flex-col items-center justify-center gap-1 text-slate-500 hover:text-slate-800 aspect-[4/3] transition cursor-pointer"
                          >
                            <ImagePlus className="w-5 h-5" />
                            <span className="text-[11px] font-semibold">Add More</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Step 4: Contact Info */}
                  <div className="space-y-3">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      4. Where Should We Send Your Estimate?
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Full Name *"
                        aria-label="Full Name"
                        className="px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-slate-950 placeholder:text-slate-400 focus:bg-white ring-accent"
                      />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Mobile Phone *"
                        aria-label="Mobile Phone"
                        className="px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-slate-950 placeholder:text-slate-400 focus:bg-white ring-accent"
                      />
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email Address (for PDF estimate copy)"
                      aria-label="Email Address"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-slate-950 placeholder:text-slate-400 focus:bg-white ring-accent"
                    />
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Optional notes: Is the vehicle drivable? Any warning lights or claim number?"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-slate-950 placeholder:text-slate-400 focus:bg-white ring-accent resize-none"
                    />
                  </div>
                </form>
              )}
            </div>

            {/* Sticky Footer CTA */}
            {!submittedRef && (
              <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 shrink-0 space-y-2.5">
                <button
                  type="submit"
                  form="estimate-drawer-form"
                  className="w-full py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white bg-accent shadow-md hover:shadow-lg active:scale-[0.99] transition cursor-pointer"
                >
                  Submit Free Estimate Request
                </button>
                <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Zero obligation • Never shared with third parties • Free written quote</span>
                </p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
