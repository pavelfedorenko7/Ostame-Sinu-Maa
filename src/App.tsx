import { useEffect, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Menu,
  Send,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  Trophy,
  Zap,
  ChevronDown,
  FileText,
  Handshake,
  ClipboardList,
  CreditCard,
  Building2,
  Lock,
  Clock,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

type LandTypeKey =
  | 'elamumaa'
  | 'metsamaa'
  | 'pollumaa'
  | 'tulundusmaa'
  | 'arimaa'
  | 'tootmismaa'
  | 'suvila'
  | 'krunt'
  | 'rannamaa'
  | 'detailplaneeringuga-krunt';

type LandTypeEntry = {
  key: LandTypeKey;
  param: string;
  label: string;
  headlineSuffix: string;
  pageUrl: string;
};

type NavSectionLink = {
  label: string;
  target: string;
};

const LAND_TYPES: LandTypeEntry[] = [
  { key: 'elamumaa', param: 'elamumaa', label: 'Elamumaa', headlineSuffix: 'elamumaa', pageUrl: '/elamumaa' },
  { key: 'metsamaa', param: 'metsamaa', label: 'Metsamaa', headlineSuffix: 'metsamaa', pageUrl: '/metsamaa' },
  { key: 'pollumaa', param: 'põllumaa', label: 'Põllumaa', headlineSuffix: 'põllumaa', pageUrl: '/pollumaa' },
  { key: 'tulundusmaa', param: 'tulundusmaa', label: 'Tulundusmaa', headlineSuffix: 'tulundusmaa', pageUrl: '/tulundusmaa' },
  { key: 'arimaa', param: 'ärimaa', label: 'Ärimaa', headlineSuffix: 'ärimaa', pageUrl: '/arimaa' },
  { key: 'tootmismaa', param: 'tootmismaa', label: 'Tootmismaa', headlineSuffix: 'tootmismaa', pageUrl: '/tootmismaa' },
  { key: 'suvila', param: 'suvila', label: 'Suvila', headlineSuffix: 'suvila', pageUrl: '/suvila' },
  { key: 'krunt', param: 'krunn', label: 'Krunt', headlineSuffix: 'krundi', pageUrl: '/krunt' },
  { key: 'rannamaa', param: 'rannamaa', label: 'Rannamaa', headlineSuffix: 'rannamaa', pageUrl: '/rannamaa' },
  {
    key: 'detailplaneeringuga-krunt',
    param: 'detailplaneeringuga-krunn',
    label: 'Detailplaneeringuga krunt',
    headlineSuffix: 'detailplaneeringuga krundi',
    pageUrl: '/detailplaneeringuga-krunt',
  },
];

const HOME_NAV_SECTIONS: NavSectionLink[] = [
  { label: 'Protsess', target: 'protsess' },
  { label: 'Tingimused', target: 'tingimused' },
  { label: 'Kontakt', target: 'kontakt' },
];

const SERVICE_NAV_SECTIONS: NavSectionLink[] = [
  { label: 'Protsess', target: 'protsess' },
  { label: 'KKK', target: 'kkk' },
  { label: 'Kontakt', target: 'kontakt' },
];

const scrollToSection = (targetId: string) => {
  const element = document.getElementById(targetId);
  if (!element) return;

  const topOffset = 96;
  const elementTop = element.getBoundingClientRect().top + window.scrollY - topOffset;
  window.scrollTo({ top: Math.max(elementTop, 0), behavior: 'smooth' });
};

const MobileNavDrawer = ({
  sections,
  onLandTypeClick,
}: {
  sections: NavSectionLink[];
  onLandTypeClick: (pageUrl: string) => void;
}) => {
  const [open, setOpen] = useState(false);
  const [landTypesOpen, setLandTypesOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    setLandTypesOpen(false);
  };

  const handleSectionClick = (targetId: string) => {
    closeMenu();
    scrollToSection(targetId);
  };

  const handleLandTypeClick = (pageUrl: string) => {
    closeMenu();
    onLandTypeClick(pageUrl);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="md:hidden inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
        aria-label="Ava menüü"
      >
        <Menu size={22} />
      </button>

      {typeof document !== 'undefined'
        ? createPortal(
            <AnimatePresence>
              {open && (
                <>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[60] bg-black/40 md:hidden"
                    onClick={closeMenu}
                  />

                  <motion.aside
                    initial={{ x: '100%' }}
                    animate={{ x: 0 }}
                    exit={{ x: '100%' }}
                    transition={{ type: 'tween', duration: 0.28 }}
                    className="fixed inset-y-0 right-0 z-[70] flex w-[min(100vw,22rem)] flex-col bg-white shadow-2xl md:hidden"
                  >
                    <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img src="/ostamesinumaa.svg" alt="Ostame Sinu Maa" className="h-8 w-auto" />
                        <span className="text-sm font-bold text-slate-900">Menüü</span>
                      </div>
                      <button
                        type="button"
                        onClick={closeMenu}
                        className="inline-flex items-center justify-center rounded-full p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
                        aria-label="Sulge menüü"
                      >
                        <X size={22} />
                      </button>
                    </div>

                    <div className="relative flex-1 overflow-hidden">
                      <motion.div
                        initial={false}
                        animate={{ x: landTypesOpen ? '-100%' : 0 }}
                        transition={{ type: 'tween', duration: 0.28 }}
                        className="absolute inset-0 overflow-y-auto px-5 py-6"
                      >
                        <div className="space-y-3">
                          <button
                            type="button"
                            onClick={() => setLandTypesOpen(true)}
                            className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-left text-base font-semibold text-slate-900 transition-colors hover:bg-slate-100"
                          >
                            <span>Maa tüübid</span>
                            <ChevronRight size={18} className="text-slate-500" />
                          </button>

                          {sections.map((section) => (
                            <button
                              key={section.target}
                              type="button"
                              onClick={() => handleSectionClick(section.target)}
                              className="flex w-full items-center justify-between rounded-2xl border border-slate-200 px-4 py-4 text-left text-base font-semibold text-slate-900 transition-colors hover:bg-primary/5 hover:text-primary"
                            >
                              <span>{section.label}</span>
                              <ChevronRight size={18} className="text-slate-400" />
                            </button>
                          ))}
                        </div>
                      </motion.div>

                      <motion.div
                        initial={false}
                        animate={{ x: landTypesOpen ? 0 : '100%' }}
                        transition={{ type: 'tween', duration: 0.28 }}
                        className="absolute inset-0 overflow-y-auto px-5 py-6"
                      >
                        <div className="flex items-center justify-between mb-6">
                          <button
                            type="button"
                            onClick={() => setLandTypesOpen(false)}
                            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-slate-900"
                          >
                            <ChevronLeft size={18} />
                            Tagasi
                          </button>
                          <span className="text-sm font-semibold text-slate-400">Maa tüübid</span>
                        </div>

                        <div className="space-y-3">
                          {LAND_TYPES.map((type) => (
                            <button
                              key={type.key}
                              type="button"
                              onClick={() => handleLandTypeClick(type.pageUrl)}
                              className="flex w-full items-center justify-between rounded-2xl border border-slate-200 px-4 py-4 text-left text-base font-semibold text-slate-900 transition-colors hover:bg-primary/5 hover:text-primary"
                            >
                              <span>{type.label}</span>
                              <ChevronRight size={18} className="text-slate-400" />
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    </div>
                  </motion.aside>
                </>
              )}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </>
  );
};

// ============================================================================
// HOMEPAGE COMPONENTS
// ============================================================================

const HomePageTopBanner = () => (
  <div className="w-full bg-primary text-white text-sm">
    <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-center gap-2 text-center">
      <span className="opacity-90 font-semibold">Soovid hoopis kinnisvara müüa?</span>
      <a
        href="https://ostamesinukinnisvara.ee"
        className="inline-flex items-center gap-1 font-semibold underline-offset-2 hover:underline"
      >
        Vajuta siia <ArrowRight size={14} />
      </a>
    </div>
  </div>
);

const HomePageNavbar = ({ onCtaClick }: { onCtaClick: () => void }) => {
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 w-full z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 md:h-20 flex justify-between items-center">
        <a className="flex items-center gap-3 text-lg md:text-xl font-bold font-display text-slate-900" href="/" id="logo">
          <img src="/ostamesinumaa.svg" alt="Ostame Sinu Maa" className="h-9 md:h-10 w-auto" />
          <span className="text-sm sm:text-base">Ostame Sinu Maa</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          <div className="relative group">
            <button className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors flex items-center gap-2">
              Maa tüübid <ChevronDown size={16} />
            </button>
            <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-slate-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              {LAND_TYPES.map((t) => (
                <button
                  key={t.key}
                  onClick={() => navigate(t.pageUrl)}
                  className="block w-full text-left px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-primary/5 hover:text-primary transition-colors first:rounded-t-lg last:rounded-b-lg"
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <a className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors" href="#protsess">Protsess</a>
          <a className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors" href="#tingimused">Tingimused</a>
          <a className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors" href="#kontakt">Kontakt</a>
        </nav>

        <div className="flex items-center gap-2 md:gap-0">
          <MobileNavDrawer sections={HOME_NAV_SECTIONS} onLandTypeClick={(pageUrl) => navigate(pageUrl)} />
          <button
            onClick={onCtaClick}
            className="inline-flex items-center justify-center bg-primary text-white font-semibold text-sm px-4 md:px-6 py-2.5 md:py-3 rounded-lg hover:bg-primary-hover transition-colors"
          >
            Soovin pakkumist
          </button>
        </div>
      </div>
    </header>
  );
};

const HomeHeroModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    landType: '',
    name: '',
    phone: '',
    email: '',
    description: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSubmit = formData.name.trim() && formData.phone.trim() && formData.email.trim() && formData.landType;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!canSubmit || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      const body = new URLSearchParams({
        'form-name': 'maa-paring',
        'bot-field': '',
        landType: formData.landType || 'Üldine päring',
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        description: formData.description,
      });
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      if (!res.ok) throw new Error(`Status ${res.status}`);
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setError('Saatmisel tekkis viga. Palun proovi hiljem uuesti.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setStep(1);
    setFormData({ landType: '', name: '', phone: '', email: '', description: '' });
    setSubmitted(false);
    setError(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto relative border border-slate-200"
      >
        <div className="flex items-center justify-between p-6 border-b border-slate-200 sticky top-0 bg-white z-10">
          <h2 className="text-xl font-bold text-slate-900">
            {submitted ? 'Täname!' : 'Saada päring'}
          </h2>
          <button onClick={handleClose} className="text-slate-500 hover:text-slate-700 transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="space-y-6 text-center py-8">
              <div className="flex justify-center">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                  <CheckCircle2 size={48} className="text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Täname!</h3>
                <p className="text-slate-600">Võtame teiega ühendust esimesel võimalusel.</p>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-4"
              name="maa-paring"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
            >
              <input type="hidden" name="form-name" value="maa-paring" />
              <input type="text" name="bot-field" className="hidden" tabIndex={-1} autoComplete="off" />

              <div>
                <label htmlFor="landType" className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Maa tüüp <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    id="landType"
                    value={formData.landType}
                    onChange={(e) => setFormData({ ...formData, landType: e.target.value })}
                    className="w-full appearance-none px-4 py-3 pr-10 rounded-lg bg-white border border-slate-300 text-slate-900 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    required
                  >
                    <option value="">-- Vali maa tüüp --</option>
                    {LAND_TYPES.map((t) => (
                      <option key={t.key} value={t.label}>{t.label}</option>
                    ))}
                  </select>
                  <ChevronDown size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                </div>
              </div>

              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Nimi <span className="text-red-500">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Sinu nimi"
                  className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  required
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Telefon <span className="text-red-500">*</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+372 5XXX XXXX"
                  className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-1.5">
                  E-mail <span className="text-red-500">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="nimi@email.ee"
                  className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  required
                />
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Lisainfo <span className="text-slate-400 font-normal">(valikuline)</span>
                </label>
                <textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Kirjelda lühidalt..."
                  className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none min-h-[80px]"
                />
              </div>

              {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={!canSubmit || submitting}
                className="w-full inline-flex items-center justify-center bg-primary text-white font-bold text-base px-6 py-4 rounded-xl hover:bg-primary-hover disabled:bg-slate-300 disabled:cursor-not-allowed transition-all gap-2"
              >
                {submitting ? 'Saadan...' : 'Soovin pakkumist'}
                <Send size={18} />
              </button>
            </form>
          )}
        </div>

        {submitted && (
          <div className="border-t border-slate-200 p-6 bg-slate-50 sticky bottom-0">
            <button
              onClick={handleClose}
              className="w-full py-3 px-4 rounded-lg bg-primary text-white font-semibold hover:bg-primary-hover transition-all"
            >
              Sulge
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};

const HomeHero = ({ onCtaClick }: { onCtaClick: () => void }) => (
  <section className="pt-32 pb-20 px-6 bg-slate-50 overflow-hidden">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col gap-6 z-10 items-center md:items-start"
      >
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-slate-900 text-center md:text-left">
          OSTAME SINU MAA EESTIS
        </h1>
        <div className="flex flex-col gap-4">
          <ul className="space-y-3">
            <li className="flex flex-col md:flex-row md:items-start items-center gap-3 text-slate-900 text-lg md:text-xl">
              <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
              <span className="text-center md:text-left">Ostame iga tüüpi maid - elamumaa, metsamaa, põllumaa, ärimaa ja muud. Saad pakkumise 24 tunni jooksul.</span>
            </li>
          </ul>
        </div>
        <div className="pt-4 flex flex-col sm:flex-row justify-center md:justify-start gap-3 sm:gap-4">
          <button
            onClick={onCtaClick}
            className="inline-flex items-center justify-center bg-primary text-white font-bold text-base md:text-lg px-8 py-4 rounded-xl hover:bg-primary-hover transition-all shadow-lg"
          >
            Soovin pakkumist <ArrowRight size={20} className="ml-2" />
          </button>
          <a
            href="#protsess"
            className="inline-flex items-center justify-center bg-white border border-primary text-primary font-semibold text-base md:text-lg px-8 py-4 rounded-xl hover:bg-primary/5 transition-all"
          >
            Kuidas see käib?
          </a>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative w-full aspect-[2/1]"
      >
        <img
          alt="Eesti maastik"
          className="w-full h-full object-cover rounded-2xl"
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80"
        />
      </motion.div>
    </div>
  </section>
);

const HomeProcess = () => {
  const steps = [
    {
      title: 'Saada päring',
      desc: 'Täida vorm ja saada meile oma maa andmed.',
      icon: (
        <picture>
          <source srcSet="https://fonts.gstatic.com/s/e/notoemoji/latest/1f44b_1f3fb/512.webp" type="image/webp" />
          <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f44b_1f3fb/512.gif" alt="wave" width="48" height="48" />
        </picture>
      ),
    },
    {
      title: 'Vaatame üle 24h jooksul',
      desc: 'Vaatame üle kiiresti ja saadame pakkumise.',
      icon: (
        <picture>
          <source srcSet="https://fonts.gstatic.com/s/e/notoemoji/latest/1f50e/512.webp" type="image/webp" />
          <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f50e/512.gif" alt="search" width="48" height="48" />
        </picture>
      ),
    },
    {
      title: 'Turvaline tehing notari juures',
      desc: 'Tehing vormistatakse notari juures.',
      icon: (
        <picture>
          <source srcSet="https://fonts.gstatic.com/s/e/notoemoji/latest/1f91d_1f3fb/512.webp" type="image/webp" />
          <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f91d_1f3fb/512.gif" alt="handshake" width="48" height="48" />
        </picture>
      ),
    },
    {
      title: 'Raha sinu kontole',
      desc: 'Saad raha kiiresti oma kontole.',
      icon: (
        <picture>
          <source srcSet="https://fonts.gstatic.com/s/e/notoemoji/latest/1f4b8/512.webp" type="image/webp" />
          <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f4b8/512.gif" alt="money" width="48" height="48" />
        </picture>
      ),
    },
    {
      title: 'Tehing vormistatud',
      desc: 'Tehing on lõpuni viidud.',
      icon: (
        <picture>
          <source srcSet="https://fonts.gstatic.com/s/e/notoemoji/latest/270f_fe0f/512.webp" type="image/webp" />
          <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/270f_fe0f/512.gif" alt="pen" width="48" height="48" />
        </picture>
      ),
    },
  ];

  return (
    <section className="py-24 px-6 bg-white" id="protsess">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl text-center mb-20 text-slate-900" id="process-title">
          Kuidas see käib?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative">
          <div className="hidden md:block absolute top-[40px] left-[10%] right-[10%] h-[2px] bg-slate-100 z-0" />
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

const HomeTerms = () => {
  const terms = [
    {
      title: 'Kiire otsus',
      desc: 'Hindame sinu maa ja teeme pakkumise 24 tunni jooksul.',
      icon: <Zap className="w-6 h-6 text-primary" />,
    },
    {
      title: 'Turvaline tehing',
      desc: 'Kõik vormistatakse notari juures. Oled kaitstud ja kindel.',
      icon: <Lock className="w-6 h-6 text-primary" />,
    },
    {
      title: 'Aus hind',
      desc: 'Pakkumise teeme turuhinna järgi, ilma salakooditeta.',
      icon: <Trophy className="w-6 h-6 text-primary" />,
    },
    {
      title: 'Kiire maksmine',
      desc: 'Pärast tehingu sõlmimist saad raha kiiresti oma kontole.',
      icon: <Clock className="w-6 h-6 text-primary" />,
    },
  ];

  return (
    <section className="py-24 px-6 bg-surface-bg" id="tingimused">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl text-center mb-20 text-slate-900">Miks valida meid?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {terms.map((term, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                {term.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900">{term.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{term.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = ({
  title,
  items,
}: {
  title: string;
  items: { name: string; role: string; quote: string }[];
}) => (
  <section className="py-24 px-6 bg-white" id="tagasiside">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-4xl text-center mb-16 text-slate-900">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {items.map((item) => (
          <div key={`${item.name}-${item.role}`} className="bg-white rounded-2xl border border-slate-200 shadow-lg p-8">
            <div className="flex items-center gap-1 text-amber-400 text-lg">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i}>★</span>
              ))}
            </div>
            <p className="mt-4 text-slate-700 leading-relaxed">“{item.quote}”</p>
            <div className="mt-6">
              <div className="font-bold text-slate-900">{item.name}</div>
              <div className="text-sm text-slate-500">{item.role}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const HomeContactForm = ({ onCtaClick }: { onCtaClick: () => void }) => (
  <section className="py-24 px-6 relative" id="kontakt">
    <div className="absolute inset-0 bg-primary/10" />
    <div className="max-w-3xl mx-auto relative z-10">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden">
        <div className="p-8 md:p-12 lg:p-16">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6 text-slate-900 text-center">
            Saada maa müümise päring
          </h2>
          <p className="text-center text-lg text-slate-600 mb-10">
            Täida lühike vorm ja saad esmase pakkumise 24 tunni jooksul.
          </p>
          <button
            onClick={onCtaClick}
            className="w-full bg-primary text-white font-bold text-lg px-8 py-5 rounded-xl hover:bg-primary-hover transition-all shadow-lg flex items-center justify-center gap-2"
          >
            Saada päring <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  </section>
);

const HomeFooter = () => (
  <footer className="w-full bg-slate-900 text-white pt-16 pb-10 px-6">
    <div className="max-w-7xl mx-auto flex flex-col gap-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <img src="/ostamesinumaa.svg" alt="Ostame Sinu Maa" className="h-10 w-auto" />
            <span className="text-xl font-bold font-display tracking-tight">Ostame Sinu Maa</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
            Ostame maid üle Eesti - kiire, mugav, aus hind.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-bold uppercase tracking-wider text-accent">Kontakt</h4>
          <a className="text-slate-300 hover:text-white transition-colors flex items-center gap-3 text-sm" href="tel:+37255538491">
            <Phone size={16} className="text-accent" />
            +372 55538491
          </a>
          <a className="text-slate-300 hover:text-white transition-colors flex items-center gap-3 text-sm" href="tel:+37259119589">
            <Phone size={16} className="text-accent" />
            +372 59119589
          </a>
          <a className="text-slate-300 hover:text-white transition-colors flex items-center gap-3 text-sm" href="mailto:info@ostamesinumaa.ee">
            <Mail size={16} className="text-accent" />
            info@ostamesinumaa.ee
          </a>
          <p className="text-slate-300 flex items-center gap-3 text-sm">
            <MapPin size={16} className="text-accent" />
            Eesti
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-bold uppercase tracking-wider text-accent">Lingid</h4>
          <a href="https://ostamesinukinnisvara.ee" className="text-slate-300 hover:text-white transition-colors text-sm inline-flex items-center gap-2">
            Soovid kinnisvara müüa? <ArrowRight size={14} />
          </a>
          <a href="#" className="text-slate-300 hover:text-white transition-colors text-sm">Privaatsuspoliitika</a>
          <a href="#" className="text-slate-300 hover:text-white transition-colors text-sm">Kasutustingimused</a>
        </div>
      </div>

      <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-slate-500 font-medium">
        <p>© 2026 Ostame Sinu Maa. Kõik õigused kaitstud.</p>
        <p>ostamesinumaa.ee</p>
      </div>
    </div>
  </footer>
);

const HomePage = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const testimonials = [
    {
      name: 'Jaanus',
      role: 'Metsaomanik Võrumaalt',
      quote:
        'Pakkumine tuli kiiresti ja suhtlus oli selge. Sain rahulikult otsustada ning tehing läks lõpuks väga sujuvalt.',
    },
    {
      name: 'Kristi',
      role: 'Maaomanik Tartumaalt',
      quote:
        'Võrdlesin mitut varianti, kuid siin oli kõige asjalikum lähenemine. Jäime tingimustes kiiresti kokkuleppele.',
    },
    {
      name: 'Raja',
      role: 'Maaomanik Harjumaalt',
      quote:
        'Lubadused pidasid paika ja raha jõudis kontole kohe pärast tehingut. Väga professionaalne kogemus.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans selection:bg-primary/20 selection:text-primary">
      <HomePageTopBanner />
      <HomePageNavbar onCtaClick={() => setModalOpen(true)} />
      <main className="flex-grow">
        <HomeHero onCtaClick={() => setModalOpen(true)} />
        <HomeProcess />
        <HomeTerms />
        <Testimonials title="Mida meie kliendid räägivad?" items={testimonials} />
        <HomeContactForm onCtaClick={() => setModalOpen(true)} />
      </main>
      <HomeFooter />
      <HomeHeroModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
};

// ============================================================================
// SERVICE PAGE COMPONENTS
// ============================================================================

const TopBanner = () => (
  <div className="w-full bg-primary text-white text-sm">
    <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-center gap-2 text-center">
      <span className="opacity-90">Soovid hoopis kinnisvara müüa?</span>
      <a
        href="https://ostamesinukinnisvara.ee"
        className="inline-flex items-center gap-1 font-semibold underline-offset-2 hover:underline"
      >
        Vajuta siia <ArrowRight size={14} />
      </a>
    </div>
  </div>
);

const Navbar = ({ entry, onCtaClick }: { entry: LandTypeEntry; onCtaClick: () => void }) => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 w-full z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 md:h-20 flex justify-between items-center">
        <a className="flex items-center gap-3 text-lg md:text-xl font-bold font-display text-slate-900" href="/" id="logo">
          <img src="/ostamesinumaa.svg" alt="Ostame Sinu Maa" className="h-9 md:h-10 w-auto" />
          <span className="text-sm sm:text-base">Ostame Sinu Maa</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          <div className="relative group">
            <button className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors flex items-center gap-2">
              Maa tüübid <ChevronDown size={16} />
            </button>
            <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-slate-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              {LAND_TYPES.map((t) => (
                <button
                  key={t.key}
                  onClick={() => navigate(t.pageUrl)}
                  className="block w-full text-left px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-primary/5 hover:text-primary transition-colors first:rounded-t-lg last:rounded-b-lg"
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <a className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors" href="#protsess">Protsess</a>
          <a className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors" href="#kkk">KKK</a>
          <a className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors" href="#kontakt">Kontakt</a>
        </nav>

        <div className="flex items-center gap-2 md:gap-0">
          <MobileNavDrawer sections={SERVICE_NAV_SECTIONS} onLandTypeClick={(pageUrl) => navigate(pageUrl)} />
          <button
            onClick={onCtaClick}
            className="inline-flex items-center justify-center bg-primary text-white font-semibold text-sm px-4 md:px-6 py-2.5 md:py-3 rounded-lg hover:bg-primary-hover transition-colors"
          >
            Soovin pakkumist
          </button>
        </div>
      </div>
    </header>
  );
};

const Hero = ({ entry, onCtaClick }: { entry: LandTypeEntry; onCtaClick: () => void }) => (
  <section className="relative overflow-hidden">
    <div className="absolute inset-0">
      <img
        alt="Eesti maastik"
        className="w-full h-full object-cover"
        src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=80"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/60 to-slate-900/30" />
    </div>
    <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32 lg:py-40">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl text-white"
      >
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
          Ostame sinu {entry.headlineSuffix}
        </h1>
        <p className="mt-5 text-xl md:text-2xl font-semibold text-accent">
          Kiire. Mugav. Aus hind.
        </p>
        <p className="mt-4 text-base md:text-lg text-white/90 max-w-xl">
          Oled maaomanik? Täida lühike vorm ja saad esmase pakkumise 24 tunni jooksul.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <button
            onClick={onCtaClick}
            className="inline-flex items-center justify-center bg-accent text-slate-900 font-bold text-base md:text-lg px-8 py-4 rounded-xl hover:bg-accent-hover transition-all shadow-lg"
          >
            Soovin pakkumist
            <ArrowRight size={20} className="ml-2" />
          </button>
          <a
            href="#protsess"
            className="inline-flex items-center justify-center bg-white/10 backdrop-blur text-white border border-white/30 font-semibold text-base md:text-lg px-8 py-4 rounded-xl hover:bg-white/20 transition-all"
          >
            Kuidas see käib?
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

const ProblemHook = ({ entry }: { entry: LandTypeEntry }) => (
  <section className="py-20 md:py-24 px-6 bg-surface-bg">
    <div className="max-w-4xl mx-auto text-center">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-5xl font-extrabold leading-tight text-slate-900"
      >
        Oled {entry.label.toLowerCase()} omanik ning ei tea, kus või kellele on {entry.headlineSuffix} müüa?
      </motion.h2>
      <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
        Meie ostame maa otse - ilma maakleri ja vahendustasudeta. Saad ausa pakkumise ja kiire tehingu.
      </p>
    </div>
  </section>
);

type LeadFormProps = { defaultLandType: string };

const LeadForm = ({ defaultLandType }: LeadFormProps) => {
  const [form, setForm] = useState({
    landType: defaultLandType,
    name: '',
    phone: '',
    email: '',
    description: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setForm((f) => ({ ...f, landType: defaultLandType }));
  }, [defaultLandType]);

  const canSubmit = form.name.trim() && form.phone.trim() && form.landType && form.email.trim();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!canSubmit || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      const body = new URLSearchParams({
        'form-name': 'maa-paring',
        'bot-field': '',
        landType: form.landType,
        name: form.name,
        phone: form.phone,
        email: form.email,
        description: form.description,
      });
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      if (!res.ok) throw new Error(`Status ${res.status}`);
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setError('Saatmisel tekkis viga. Palun proovi hiljem uuesti.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-8 md:p-10 text-center">
        <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
          <CheckCircle2 className="w-9 h-9 text-primary" />
        </div>
        <h3 className="mt-5 text-2xl font-bold text-slate-900">Täname!</h3>
        <p className="mt-2 text-slate-600">Võtame teiega ühendust esimesel võimalusel.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 md:p-8 space-y-4"
      name="maa-paring"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
    >
      <input type="hidden" name="form-name" value="maa-paring" />
      <input type="text" name="bot-field" className="hidden" tabIndex={-1} autoComplete="off" />

      <div>
        <label htmlFor="landType" className="block text-sm font-semibold text-slate-700 mb-1.5">
          Maa tüüp <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <select
            id="landType"
            value={form.landType}
            onChange={(e) => setForm({ ...form, landType: e.target.value })}
            className="w-full appearance-none px-4 py-3 pr-10 rounded-lg bg-white border border-slate-300 text-slate-900 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            required
          >
            {LAND_TYPES.map((t) => (
              <option key={t.key} value={t.label}>{t.label}</option>
            ))}
          </select>
          <ChevronDown size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        </div>
      </div>

      <div>
        <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-1.5">
          Nimi <span className="text-red-500">*</span>
        </label>
        <input
          id="name"
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Sinu nimi"
          className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
          required
        />
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-1.5">
          Telefon <span className="text-red-500">*</span>
        </label>
        <input
          id="phone"
          type="tel"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          placeholder="+372 5XXX XXXX"
          className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
          required
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-1.5">
          E-mail <span className="text-red-500">*</span>
        </label>
        <input
          id="email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="nimi@email.ee"
          className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
          required
        />
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-semibold text-slate-700 mb-1.5">
          Kirjeldus / Asukoht <span className="text-slate-400 font-normal">(valikuline)</span>
        </label>
        <textarea
          id="description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Nt. katastritunnus, asukoht, pindala"
          className="w-full px-4 py-3 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none min-h-[100px]"
        />
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={!canSubmit || submitting}
        className="w-full inline-flex items-center justify-center bg-primary text-white font-bold text-base px-6 py-4 rounded-xl hover:bg-primary-hover disabled:bg-slate-300 disabled:cursor-not-allowed transition-all gap-2"
      >
        {submitting ? 'Saadan...' : 'Soovin pakkumist'}
        <Send size={18} />
      </button>
    </form>
  );
};

const LeadFormSection = ({ entry }: { entry: LandTypeEntry }) => (
  <section className="py-20 md:py-24 px-6 bg-surface-container" id="kontakt">
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
      <div>
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
          Saada päring - saad pakkumise 24h jooksul
        </h2>
        <p className="mt-5 text-lg text-slate-600">
          Täida lühike vorm ja meie spetsialist võtab sinuga ühendust. Pakkumine on tasuta ja sind ei kohusta millekski.
        </p>
        <ul className="mt-6 space-y-3">
          {[
            'Tasuta ja kohustusteta pakkumine',
            'Vastame 24 tunni jooksul',
            'Konfidentsiaalne - ainult sinu ja meie vahel',
            'Tehing notari juures, turvaline ja kiire',
          ].map((item) => (
            <li key={item} className="flex items-start gap-3 text-slate-700">
              <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <LeadForm defaultLandType={entry.label} />
    </div>
  </section>
);

const TrustStats = () => {
  const stats = [
    { icon: <Trophy className="w-7 h-7 text-accent" />, value: '5+', label: 'Aastat kogemust' },
    { icon: <CheckCircle2 className="w-7 h-7 text-accent" />, value: '100+', label: 'Edukat tehingut' },
    { icon: <Zap className="w-7 h-7 text-accent" />, value: '24h', label: 'Esmane pakkumine' },
  ];
  return (
    <section className="py-16 md:py-20 px-6 bg-primary text-white">
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center"
          >
            <div className="mx-auto w-14 h-14 rounded-full bg-white/10 flex items-center justify-center">
              {s.icon}
            </div>
            <div className="mt-4 text-4xl md:text-5xl font-extrabold">{s.value}</div>
            <div className="mt-1 text-sm font-semibold uppercase tracking-wider text-white/80">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    {
      icon: <ClipboardList className="w-7 h-7 text-primary" />,
      title: 'Saada päring',
      desc: 'Täida lühike vorm ja saada meile oma maa andmed.',
    },
    {
      icon: <FileText className="w-7 h-7 text-primary" />,
      title: 'Saad pakkumise',
      desc: 'Hindame sinu maa ja saadame pakkumise 24 tunni jooksul.',
    },
    {
      icon: <Handshake className="w-7 h-7 text-primary" />,
      title: 'Sõlmime tehingu',
      desc: 'Kiire ja turvaline tehingu vormistamine notari juures.',
    },
  ];
  return (
    <section className="py-20 md:py-24 px-6 bg-white" id="protsess">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Kuidas see käib?</h2>
          <p className="mt-4 text-lg text-slate-600">Kolm sammu pakkumisest kuni tehinguni.</p>
        </div>
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-surface-bg rounded-2xl p-8 border border-slate-200"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                  {s.icon}
                </div>
                <div className="text-3xl font-extrabold text-primary/30">{String(i + 1).padStart(2, '0')}</div>
              </div>
              <h3 className="mt-6 text-xl font-bold text-slate-900">{s.title}</h3>
              <p className="mt-2 text-slate-600 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const items = [
    {
      q: 'Milliseid maid te ostate?',
      a: 'Ostame igat tüüpi maid üle Eesti - elamumaa, metsamaa, põllumaa, ärimaa, tootmismaa, suvilad, krundid, rannamaad ja detailplaneeringuga krundid.',
    },
    {
      q: 'Kui kiiresti saan pakkumise?',
      a: 'Esmase pakkumise saadame 24 tunni jooksul peale päringu saamist. Suuremate või keerukamate tükkide puhul võib vastus võtta pisut kauem.',
    },
    {
      q: 'Kas maa seisund või suurus on oluline?',
      a: 'Ostame nii väikseid kui suuri tükke ja erinevas seisundis maid. Kui maa on hooldamata või sellega kaasnevad mingid piirangud, ütle seda päringus - leiame lahenduse.',
    },
    {
      q: 'Kas tehing on turvaline?',
      a: 'Jah. Tehing vormistatakse alati notari juures, kõik dokumendid ja ülekanded liiguvad ametliku protsessi kohaselt. Sina ei riski millegagi.',
    },
    {
      q: 'Kas te ostate ka kaugemal asuvaid maid?',
      a: 'Jah, tegutseme üle Eesti. Asukoht ei ole takistuseks - saada päring ja vaatame koos.',
    },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-20 md:py-24 px-6 bg-surface-bg" id="kkk">
      <div className="max-w-3xl mx-auto">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Korduma kippuvad küsimused</h2>
          <p className="mt-4 text-lg text-slate-600">Vastused kõige sagedasematele küsimustele.</p>
        </div>
        <div className="mt-10 space-y-3">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={it.q} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-bold text-slate-900 text-base md:text-lg">{it.q}</span>
                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-primary transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-slate-600 leading-relaxed">{it.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="w-full bg-slate-900 text-white pt-16 pb-10 px-6">
    <div className="max-w-7xl mx-auto flex flex-col gap-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <img src="/ostamesinumaa.svg" alt="Ostame Sinu Maa" className="h-10 w-auto" />
            <span className="text-xl font-bold font-display tracking-tight">Ostame Sinu Maa</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
            Ostame maid üle Eesti - kiire, mugav, aus hind.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-bold uppercase tracking-wider text-accent">Kontakt</h4>
          <a className="text-slate-300 hover:text-white transition-colors flex items-center gap-3 text-sm" href="tel:+37255538491">
            <Phone size={16} className="text-accent" />
            +372 55538491
          </a>
          <a className="text-slate-300 hover:text-white transition-colors flex items-center gap-3 text-sm" href="tel:+37259119589">
            <Phone size={16} className="text-accent" />
            +372 59119589
          </a>
          <a className="text-slate-300 hover:text-white transition-colors flex items-center gap-3 text-sm" href="mailto:info@ostamesinumaa.ee">
            <Mail size={16} className="text-accent" />
            info@ostamesinumaa.ee
          </a>
          <p className="text-slate-300 flex items-center gap-3 text-sm">
            <MapPin size={16} className="text-accent" />
            Eesti
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-bold uppercase tracking-wider text-accent">Lisaks</h4>
          <a href="https://ostamesinukinnisvara.ee" className="text-slate-300 hover:text-white transition-colors text-sm inline-flex items-center gap-2">
            Soovid kinnisvara müüa? <ArrowRight size={14} />
          </a>
          <a href="#" className="text-slate-300 hover:text-white transition-colors text-sm">Privaatsuspoliitika</a>
          <a href="#" className="text-slate-300 hover:text-white transition-colors text-sm">Kasutustingimused</a>
        </div>
      </div>

      <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-slate-500 font-medium">
        <p>© 2026 Ostame Sinu Maa. Kõik õigused kaitstud.</p>
        <p>ostamesinumaa.ee</p>
      </div>
    </div>
  </footer>
);

const LandTypePage = ({ entry }: { entry: LandTypeEntry }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });

    const title = `Ostame sinu ${entry.headlineSuffix} - kiire, mugav, aus hind`;
    document.title = title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute(
        'content',
        `Müüd ${entry.label.toLowerCase()}? Saada päring ja saad pakkumise 24 tunni jooksul. Kiire, mugav, aus hind.`
      );
    }
  }, [entry]);

  const scrollToForm = () => {
    document.getElementById('kontakt')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const testimonials = [
    {
      name: 'Jaanus',
      role: 'Metsaomanik Võrumaalt',
      quote:
        'Pakkumine tuli kiiresti ja suhtlus oli selge. Sain rahulikult otsustada ning tehing läks lõpuks väga sujuvalt.',
    },
    {
      name: 'Kristi',
      role: 'Maaomanik Tartumaalt',
      quote:
        'Võrdlesin mitut varianti, kuid siin oli kõige asjalikum lähenemine. Jäime tingimustes kiiresti kokkuleppele.',
    },
    {
      name: 'Raja',
      role: 'Maaomanik Harjumaalt',
      quote:
        'Lubadused pidasid paika ja raha jõudis kontole kohe pärast tehingut. Väga professionaalne kogemus.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-surface-bg font-sans selection:bg-primary/20 selection:text-primary" id="app-root">
      <TopBanner />
      <Navbar entry={entry} onCtaClick={scrollToForm} />
      <main className="flex-grow">
        <Hero entry={entry} onCtaClick={scrollToForm} />
        <ProblemHook entry={entry} />
        <LeadFormSection entry={entry} />
        <TrustStats />
        <Testimonials title="Mida meie kliendid räägivad?" items={testimonials} />
        <Process />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      {LAND_TYPES.map((entry) => (
        <Route path={entry.pageUrl} element={<LandTypePage entry={entry} />} />
      ))}
    </Routes>
  );
}
