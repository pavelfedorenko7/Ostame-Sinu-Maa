import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Menu,
  X,
  ArrowRight,
  HandIcon,
  Search,
  Handshake,
  PenLine,
  Banknote,
  Navigation,
  Globe,
  Layout,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Send,
  CloudUpload,
  CreditCard,
  Building2,
  Lock,
  Clock,
  Scale,
  CheckCircle2,
  ShieldCheck,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';

const OnboardingModal = ({ isOpen, onClose }: any) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    propertyType: '',
    rooms: null,
    area: '',
    address: '',
    minPrice: '',
    maxPrice: '',
    timeline: null,
    name: '',
    email: '',
    phone: '',
    contactConsent: false,
    hasPets: null,
    hasModifications: null,
    additionalNotes: '',
  });

  const isStep1Complete = Boolean(formData.propertyType && formData.rooms && formData.area && formData.address);
  const isStep2Complete = Boolean(formData.minPrice !== '' && formData.maxPrice !== '' && formData.timeline);
  const isStep3Complete = Boolean(formData.name && formData.email && formData.phone && formData.contactConsent);
  const isStep4Complete = Boolean(formData.hasPets !== null && formData.hasModifications !== null && formData.additionalNotes.trim());

  const canAdvance =
    (step === 1 && isStep1Complete) ||
    (step === 2 && isStep2Complete) ||
    (step === 3 && isStep3Complete) ||
    (step === 4 && isStep4Complete);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleNext = () => {
    if (step < 5) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = async () => {
    const formName = 'kinnisvara-vihje';

    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const payload = new URLSearchParams({
        'form-name': formName,
        'bot-field': '',
        propertyType: formData.propertyType,
        rooms: String(formData.rooms ?? ''),
        area: formData.area,
        address: formData.address,
        minPrice: formData.minPrice,
        maxPrice: formData.maxPrice,
        timeline: formData.timeline ?? '',
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        contactConsent: formData.contactConsent ? 'Jah' : 'Ei',
        hasPets: formData.hasPets === true ? 'Jah' : 'Ei',
        hasModifications: formData.hasModifications === true ? 'Jah' : 'Ei',
        additionalNotes: formData.additionalNotes,
      });

      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      });

      if (!response.ok) {
        throw new Error(`Netlify form submission failed: ${response.status}`);
      }

      setStep(5);
    } catch (error) {
      console.error('Netlify form error:', error);
      setSubmitError('Saatmisel tekkis viga. Palun proovi hiljem uuesti.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setStep(1);
    setFormData({
      propertyType: '',
      rooms: null,
      area: '',
      address: '',
      minPrice: '',
      maxPrice: '',
      timeline: null,
      name: '',
      email: '',
      phone: '',
      contactConsent: false,
      hasPets: null,
      hasModifications: null,
      additionalNotes: '',
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-sky-50 rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto relative border border-sky-200"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-sky-200 sticky top-0 bg-sky-50 z-10">
          <h2 className="text-xl font-bold text-slate-900">
            {step === 1 && 'Kinnisvara detailid'}
            {step === 2 && 'Teie ootused ja ajakava'}
            {step === 3 && 'Kontaktandmed'}
            {step === 4 && 'Täiendavad detailid'}
            {step === 5 && 'Vorm edukalt esitatud!'}
          </h2>
          <button
            onClick={handleClose}
            className="text-slate-500 hover:text-sky-700 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Progress bar */}
        {step !== 5 && (
          <div className="h-1 bg-sky-200 flex">
            <div
              className="bg-sky-600 transition-all duration-300"
              style={{ width: `${(step / 4) * 100}%` }}
            ></div>
          </div>
        )}

        {/* Content */}
        <div className="p-6">
          {/* Step 1: Property Details */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-3">Kinnisvara tüüp</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Korter', 'Majaosa', 'Maja'].map((type) => (
                    <button
                      key={type}
                      onClick={() => setFormData({ ...formData, propertyType: type })}
                      className={`py-2 px-3 rounded-lg font-medium transition-all text-sm ${
                        formData.propertyType === type
                          ? 'bg-sky-600 text-white shadow-sm'
                          : 'bg-white text-slate-700 border border-sky-200 hover:bg-sky-100'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-3">Tubade arv</label>
                <div className="grid grid-cols-5 gap-2">
                  {[1, 2, 3, 4, '5+'].map((room) => (
                    <button
                      key={room}
                      onClick={() => setFormData({ ...formData, rooms: room })}
                      className={`py-2 px-3 rounded-lg font-medium transition-all text-sm ${
                        formData.rooms === room
                          ? 'bg-sky-600 text-white shadow-sm'
                          : 'bg-white text-slate-700 border border-sky-200 hover:bg-sky-100'
                      }`}
                    >
                      {room}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Pindala (m²)</label>
                <input
                  type="number"
                  value={formData.area}
                  onChange={(e: any) => setFormData({ ...formData, area: e.target.value })}
                  placeholder="nt. 65.5"
                  className="w-full px-4 py-3 rounded-lg bg-white border border-sky-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Aadress ja korteri nr</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="nt. Pärnu mnt 10-5, Tallinn"
                  className="w-full px-4 py-3 rounded-lg bg-white border border-sky-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all"
                />
              </div>
            </div>
          )}

          {/* Step 2: Price & Timeline */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-3">Soovitud hind</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-2">Miinimaalne (€)</label>
                    <input
                      type="number"
                      min="0"
                      step="1000"
                      value={formData.minPrice}
                      onChange={(e: any) => setFormData({ ...formData, minPrice: e.target.value })}
                      placeholder="0"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-sky-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-2">Maksimaalne (€)</label>
                    <input
                      type="number"
                      min="0"
                      step="1000"
                      value={formData.maxPrice}
                      onChange={(e: any) => setFormData({ ...formData, maxPrice: e.target.value })}
                      placeholder="500000"
                      className="w-full px-4 py-3 rounded-lg bg-white border border-sky-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-3">Millal soovite müüa?</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Kohe', '3-6 kuu', 'Ei müü'].map((option) => (
                    <button
                      key={option}
                      onClick={() => setFormData({ ...formData, timeline: option })}
                      className={`py-3 px-2 rounded-lg font-medium transition-all text-sm text-center ${
                        formData.timeline === option
                          ? 'bg-sky-600 text-white shadow-sm'
                          : 'bg-white text-slate-700 border border-sky-200 hover:bg-sky-100'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Contact Details */}
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Nimi</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Sinu nimi"
                  className="w-full px-4 py-3 rounded-lg bg-white border border-sky-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">E-post</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="nimi@email.ee"
                  className="w-full px-4 py-3 rounded-lg bg-white border border-sky-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Telefoninumber</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+372 5XXX XXXX"
                  className="w-full px-4 py-3 rounded-lg bg-white border border-sky-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all"
                />
              </div>
              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="contact-pref"
                  checked={formData.contactConsent}
                  onChange={(e: any) => setFormData({ ...formData, contactConsent: e.target.checked })}
                  className="w-4 h-4 accent-sky-600"
                />
                <label htmlFor="contact-pref" className="text-xs text-slate-600">
                  Nõustun kontakteerimisega
                </label>
              </div>
            </div>
          )}

          {/* Step 4: Additional Details */}
          {submitError && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {submitError}
            </div>
          )}
          {step === 4 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-3">Kas teil on koduloomad?</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { value: true, label: 'Jah' },
                    { value: false, label: 'Ei' }
                  ].map((option) => (
                    <button
                      key={option.label}
                      onClick={() => setFormData({ ...formData, hasPets: option.value })}
                      className={`py-3 px-4 rounded-lg font-medium transition-all ${
                        formData.hasPets === option.value
                          ? 'bg-sky-600 text-white shadow-sm'
                          : 'bg-white text-slate-700 border border-sky-200 hover:bg-sky-100'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-3">Kas korter vajab remonti?</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { value: true, label: 'Jah' },
                    { value: false, label: 'Ei' }
                  ].map((option) => (
                    <button
                      key={option.label}
                      onClick={() => setFormData({ ...formData, hasModifications: option.value })}
                      className={`py-3 px-4 rounded-lg font-medium transition-all ${
                        formData.hasModifications === option.value
                          ? 'bg-sky-600 text-white shadow-sm'
                          : 'bg-white text-slate-700 border border-sky-200 hover:bg-sky-100'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Lisainfo</label>
                <textarea
                  value={formData.additionalNotes}
                  onChange={(e) => setFormData({ ...formData, additionalNotes: e.target.value })}
                  placeholder="Kirjelda lühidalt..."
                  className="w-full px-4 py-3 rounded-lg bg-white border border-sky-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all resize-none min-h-[100px]"
                />
              </div>
            </div>
          )}

          {/* Step 5: Success */}
          {step === 5 && (
            <div className="space-y-6 text-center py-8">
              <div className="flex justify-center">
                <div className="w-20 h-20 bg-sky-100 rounded-full flex items-center justify-center">
                  <CheckCircle2 size={48} className="text-sky-600" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Tootikus edukailt esitatud!</h3>
                <p className="text-slate-600 text-sm">Täname vihje eest!</p>
              </div>
              <div className="bg-white rounded-lg p-4 space-y-2 text-sm text-slate-700 border border-sky-200">
                <p>⏱️ Kirjutame teile 24 tunni jooksul</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-sky-200 p-6 bg-sky-50 sticky bottom-0 flex gap-3">
          {step !== 5 && (
            <>
              <button
                onClick={handleBack}
                disabled={step === 1}
                className="flex-1 py-3 px-4 rounded-lg bg-white text-slate-700 border border-sky-200 font-semibold hover:bg-sky-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
              >
                <ChevronLeft size={18} />
                Tagasi
              </button>
              <button
                onClick={() => {
                  if (step === 4) {
                    if (isStep4Complete) {
                      handleSubmit();
                    }
                    return;
                  }

                  if (canAdvance) {
                    handleNext();
                  }
                }}
                disabled={!canAdvance || isSubmitting}
                className="flex-1 py-3 px-4 rounded-lg bg-sky-600 text-white font-semibold hover:bg-sky-700 disabled:bg-sky-300 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
              >
                {step === 4 ? (isSubmitting ? 'Saatmine...' : 'Esita') : 'Edasi'}
                <ChevronRight size={18} />
              </button>
            </>
          )}
          {step === 5 && (
            <button
              onClick={handleClose}
              className="w-full py-3 px-4 rounded-lg bg-sky-600 text-white font-semibold hover:bg-sky-700 transition-all"
            >
              Sulge
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        <a className="flex items-center gap-3 text-xl font-bold font-display text-slate-900" href="#" id="logo">
          <img src="/logo.svg" alt="Ostame Sinu Kinnisvara" className="h-10 w-auto" />
          <span className="hidden sm:inline">Ostame Sinu Kinnisvara</span>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          <a className="text-sm font-semibold text-slate-600 hover:text-primary transition-all duration-200" href="#protsess">Protsess</a>
          <a className="text-sm font-semibold text-slate-600 hover:text-primary transition-all duration-200" href="#tingimused">Tingimused</a>
          <a className="text-sm font-semibold text-slate-600 hover:text-primary transition-all duration-200" href="#kontakt">Kontakt</a>
        </nav>
        <div className="hidden md:block">
          <a
            className="inline-flex items-center justify-center bg-primary text-white font-semibold text-sm px-6 py-3 rounded-lg hover:bg-primary-hover transition-colors"
            href="#kontakt"
            id="nav-cta"
          >
            SAADA VIHJE
          </a>
        </div>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-slate-200 px-6 py-8 flex flex-col gap-4"
        >
          <a className="text-lg font-semibold text-slate-600" href="#protsess" onClick={() => setIsOpen(false)}>Protsess</a>
          <a className="text-lg font-semibold text-slate-600" href="#tingimused" onClick={() => setIsOpen(false)}>Tingimused</a>
          <a className="text-lg font-semibold text-slate-600" href="#kontakt" onClick={() => setIsOpen(false)}>Kontakt</a>
          <a
            className="w-full inline-flex items-center justify-center bg-primary text-white font-semibold px-6 py-4 rounded-lg"
            href="#kontakt"
            onClick={() => setIsOpen(false)}
          >
            SAADA VIHJE
          </a>
        </motion.div>
      )}
    </header>
  );
};

const Hero = () => {
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);

  return (
    <section className="pt-32 pb-20 px-6 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6 z-10 items-center md:items-start"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-slate-900 text-center md:text-left" id="hero-title">
            OSTAME SINU KINNISVARA TALLINNAS JA HARJUMAAL
          </h1>
          <div className="flex flex-col gap-4">
            <ul className="space-y-3">
              <li className="flex flex-col md:flex-row md:items-start items-center gap-3 text-slate-900 text-xl">
                <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0" />
                <span className="text-center md:text-left">Maksame eduka vihje eest 1000 € PUHTALT KÄTTE! Ostame igas seisus kinnisvara, ka renoveerimist vajavat.</span>
              </li>
            </ul>
          </div>
          <div className="pt-4 flex flex-col sm:flex-row justify-center md:justify-start gap-4 sm:gap-6">
            <button
              onClick={() => setIsOnboardingOpen(true)}
              className="inline-flex items-center justify-center bg-primary text-white font-bold text-lg px-10 py-5 rounded-2xl hover:bg-primary-hover transition-all transform hover:scale-105 shadow-xl shadow-primary/20"
              id="hero-cta"
            >
              SOOVIN MÜÜA
            </button>
            <button
              onClick={() => setIsOnboardingOpen(true)}
              className="inline-flex items-center justify-center bg-primary text-white font-bold text-lg px-10 py-5 rounded-2xl hover:bg-primary-hover transition-all transform hover:scale-105 shadow-xl shadow-primary/20"
              id="hero-cta"
            >
              SAADA VIHJE
            </button>
          </div>
        </motion.div>
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.8 }}
           className="relative w-full aspect-[2/1]"
        >
          <img
            alt="Warm and cozy Estonian home interior"
            className="absolute inset-0 w-full h-full object-cover"
            src="https://res.cloudinary.com/dd2c9clp5/image/upload/v1777748700/Untitled_design_3_t6o7gs.png"
          />
        </motion.div>
      </div>
      <OnboardingModal isOpen={isOnboardingOpen} onClose={() => setIsOnboardingOpen(false)} />
    </section>
  );
};

const Process = () => {
  const steps = [
    {
      title: 'Saada päring',
      icon: (
        <picture>
          <source srcSet="https://fonts.gstatic.com/s/e/notoemoji/latest/1f44b_1f3fb/512.webp" type="image/webp" />
          <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f44b_1f3fb/512.gif" alt="👋" width="48" height="48" />
        </picture>
      ),
    },
    {
      title: 'Vaatame üle 24h jooksul',
      icon: (
        <picture>
          <source srcSet="https://fonts.gstatic.com/s/e/notoemoji/latest/1f50e/512.webp" type="image/webp" />
          <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f50e/512.gif" alt="🔎" width="48" height="48" />
        </picture>
      ),
    },
    {
      title: 'Teeme omanikule ostupakkumise',
      icon: (
        <picture>
          <source srcSet="https://fonts.gstatic.com/s/e/notoemoji/latest/1f91d_1f3fb/512.webp" type="image/webp" />
          <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f91d_1f3fb/512.gif" alt="🤝" width="48" height="48" />
        </picture>
      ),
    },
    {
      title: 'Sõlmime tehingu notaris',
      icon: (
        <picture>
          <source srcSet="https://fonts.gstatic.com/s/e/notoemoji/latest/270f_fe0f/512.webp" type="image/webp" />
          <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/270f_fe0f/512.gif" alt="✏" width="48" height="48" />
        </picture>
      ),
    },
    {
      title: 'Notar kannab teile kogu summa',
      icon: (
        <picture>
          <source srcSet="https://fonts.gstatic.com/s/e/notoemoji/latest/1f4b8/512.webp" type="image/webp" />
          <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f4b8/512.gif" alt="💸" width="48" height="48" />
        </picture>
      ),
    },
  ];
return (
    <section className="py-24 px-6 bg-white" id="protsess">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl text-center mb-20 text-slate-900" id="process-title">Kuidas see käib?</h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative">
          <div className="hidden md:block absolute top-[40px] left-[10%] right-[10%] h-[2px] bg-slate-100 z-0"></div>
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col items-center text-center relative z-10"
              id={`step-${idx + 1}`}
            >
              <div className="w-20 h-20 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center mb-6">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed max-w-[200px]">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Terms = () => {
  const terms = [
    {
      title: 'Vihjetasu maksmise tingimused',
      desc: '1000€ makstakse välja pärast eduka notariaalse tehingu toimumist. Summa kantakse sinu poolt määratud pangakontole.',
      icon: <CreditCard className="w-6 h-6 text-primary" />,
    },
    {
      title: 'Milliseid kortereid otsime?',
      desc: 'Otsime renoveerimist vajavaid kortereid Tallinnas ja Harjumaal, mis ei ole veel avalikul turul müügis.',
      icon: <Building2 className="w-6 h-6 text-primary" />,
    },
    {
      title: 'Kontaktandmete jagamine ja konfidentsiaalsus',
      desc: 'Kõik edastatud andmed on rangelt konfidentsiaalsed. Me ei jaga kolmandatele osapooltele vihje andja ega korteri omaniku andmeid.',
      icon: <Lock className="w-6 h-6 text-primary" />,
    },
    {
      title: 'Tehinguni jõudmine',
      desc: 'Hindame korterit, teeme pakkumise ja sobivusel korraldame kiire notari aja, et tehing saaks tehtud nädalatega.',
      icon: <Clock className="w-6 h-6 text-primary" />,
    },
  ];

  return (
    <section className="py-24 px-6 bg-slate-50" id="tingimused">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl text-center mb-20 text-slate-900" id="terms-title">Tingimused</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {terms.map((term, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4"
              id={`term-${idx + 1}`}
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/5 rounded-lg">
                  {term.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 leading-tight">{term.title}</h3>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">{term.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactForm = () => {
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);

  return (
    <section
      className="py-24 px-6 relative"
      id="kontakt"
      style={{
        backgroundImage: `url('https://ecity.solarisbus.com/wp-content/uploads/2022/11/rsz_2adobestock_3948170061-scaled.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="absolute inset-0 bg-slate-100/80"></div>
      <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden relative z-10">
        <div className="p-8 md:p-12 lg:p-16">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-12 text-slate-900 text-center tracking-tight" id="form-title">
            Saada vihje või päring juba siit
          </h2>
          <div className="pt-4">
            <button
              onClick={() => setIsOnboardingOpen(true)}
              className="w-full bg-primary text-white font-bold text-lg px-10 py-5 rounded-2xl hover:bg-primary-hover transition-all transform hover:scale-[1.02] shadow-xl shadow-primary/30 flex items-center justify-center gap-3"
              id="submit-form"
            >
              <span>KÜSI PAKKUMIST</span>
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
      <OnboardingModal isOpen={isOnboardingOpen} onClose={() => setIsOnboardingOpen(false)} />
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="w-full bg-slate-900 text-white pt-20 pb-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="flex flex-col gap-6 lg:col-span-1">
            <div className="flex items-center gap-3">
              <img src="/logo.svg" alt="Ostame Sinu Kinnisvara" className="h-10 w-auto" />
              <span className="text-xl font-bold font-display tracking-tight text-white">Ostame Sinu Kinnisvara</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Oleme spetsialiseerunud renoveerimist vajavate korterite ostmisele ja arendamisele Tallinnas ja Harjumaal.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <h4 className="text-sm font-bold uppercase tracking-wider text-primary">Kontakt</h4>
            <div className="flex flex-col gap-4">
              <a className="text-slate-300 hover:text-white transition-colors flex items-center gap-3 text-sm" href="tel:+372">
                <Phone size={16} className="text-primary" />
                +372 55538491
                +372 59119589
              </a>
              <a className="text-slate-300 hover:text-white transition-colors flex items-center gap-3 text-sm" href="mailto:info@kinnisfix.ee">
                <Mail size={16} className="text-primary" />
                info@ostamesinukinnisvara.ee
              </a>
              <p className="text-slate-300 flex items-center gap-3 text-sm">
                <MapPin size={16} className="text-primary" />
                Tallinn
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-medium">
          <p>© 2026 Ostame Sinu Kinnisvara. Kõik õigused kaitstud.</p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans selection:bg-primary/20 selection:text-primary" id="app-root">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Process />
        <Terms />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}

