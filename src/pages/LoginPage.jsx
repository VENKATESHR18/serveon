
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Home,
  ArrowRight,
  ArrowLeft,
  Mail,
  LockKeyhole,
  UserRound,
  Eye,
  EyeOff,
  ShieldCheck,
  Wrench,
  Sparkles,
  CheckCircle2,
  Star,
} from 'lucide-react';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const [mode, setMode] = useState(
    location.state?.mode === 'signup' ? 'signup' : 'login'
  );

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [animationKey, setAnimationKey] = useState(0);

  const isSignup = mode === 'signup';

  const returnTo =
    location.state?.returnTo ||
    location.state?.from ||
    '/';

  const returnState =
    location.state?.returnState ??
    location.state?.bookingState ??
    null;

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    setError('');
  };

  const switchMode = () => {
    setMode(isSignup ? 'login' : 'signup');

    setFormData({
      name: '',
      email: '',
      password: '',
    });

    setShowPassword(false);
    setError('');
    setAnimationKey((prev) => prev + 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSignup && !formData.name.trim()) {
      setError('Please enter your full name.');
      return;
    }

    if (!formData.email.trim()) {
      setError('Please enter your email address.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must contain at least 6 characters.');
      return;
    }

    const email = formData.email.trim().toLowerCase();

    try {
      if (isSignup) {
        const savedUser = {
          name: formData.name.trim(),
          email,
        };

        localStorage.setItem(
          'serveonUser',
          JSON.stringify(savedUser)
        );

        localStorage.setItem('serveonLoggedIn', 'true');
      } else {
        const existingUser = JSON.parse(
          localStorage.getItem('serveonUser') || 'null'
        );

        if (!existingUser || existingUser.email !== email) {
          setError(
            'Account not found. Please create an account first.'
          );
          return;
        }

        localStorage.setItem('serveonLoggedIn', 'true');
      }

      navigate(returnTo, {
        replace: true,
        state: returnState,
      });
    } catch {
      setError('Something went wrong. Please try again.');
    }
  };

  return (
    <main className="grid min-h-screen bg-[#F7F6F0] lg:grid-cols-[44%_56%]">

      {/* LEFT VISUAL PANEL */}
      <section className="relative flex min-h-[390px] flex-col justify-between overflow-hidden bg-[#E8EFE5] px-6 py-8 sm:px-12 sm:py-10 lg:min-h-screen lg:px-14 lg:py-12">

        {/* Background decorations */}
        <div className="pointer-events-none absolute -right-28 top-20 h-[380px] w-[380px] rounded-full border border-[#D0DDCD]/80" />
        <div className="pointer-events-none absolute -right-12 top-36 h-[260px] w-[260px] rounded-full border border-[#D0DDCD]/80" />
        <div className="pointer-events-none absolute -bottom-36 -left-28 h-[400px] w-[400px] rounded-full bg-[#DDE9DA]" />
        <div className="pointer-events-none absolute bottom-20 right-16 h-24 w-24 rounded-full bg-white/30 blur-2xl" />

        {/* Brand */}
        <button
          type="button"
          onClick={() => navigate('/')}
          className="relative z-10 w-fit text-[29px] font-black tracking-[-2px] text-[#203B35] transition hover:opacity-75"
        >
          serveon<span className="text-[#78977B]">.</span>
        </button>

        {/* Main content */}
        <div className="relative z-10 my-12 max-w-[440px] lg:my-0">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D2DFCF] bg-white/50 px-3.5 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#78977B]" />
            <span className="text-[10px] font-bold tracking-[0.18em] text-[#69836B]">
              HOME SERVICES, SIMPLIFIED
            </span>
          </div>

          <h1 className="text-[43px] font-semibold leading-[1.12] tracking-[-0.055em] text-[#203B35] sm:text-5xl lg:text-[58px]">
            Your home
            <br />
            deserves
            <br />
            <span className="text-[#78977B]">the best care.</span>
          </h1>

          <p className="mt-6 max-w-[350px] text-sm leading-7 text-[#718273]">
            From everyday fixes to essential home care,
            find trusted professionals who make life easier.
          </p>

          {/* Illustration */}
          <div className="relative mt-10 flex h-[190px] max-w-[370px] items-center justify-center overflow-hidden rounded-[30px] border border-white/50 bg-[#DCE8D9] shadow-[0_18px_40px_rgba(49,94,80,0.06)] sm:h-[220px]">

            <div className="absolute left-7 top-7 h-14 w-14 rounded-full bg-[#F5F7F0]" />
            <div className="absolute bottom-0 left-0 h-12 w-full bg-[#D1E0CE]" />

            <div className="absolute right-10 top-7 h-16 w-16 rounded-full bg-white/20 blur-xl" />

            <div className="relative z-10 flex h-[125px] w-[145px] items-center justify-center rounded-[28px] border border-white/80 bg-white/75 shadow-[0_12px_35px_rgba(49,94,80,0.08)]">
              <div className="flex h-[76px] w-[76px] items-center justify-center rounded-[22px] bg-[#EAF1E8] text-[#527A5C]">
                <Home size={39} strokeWidth={1.4} />
              </div>
            </div>

            <div className="absolute right-8 top-9 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F7F2E5] text-[#B38C4C] shadow-sm">
              <Wrench size={20} />
            </div>

            <div className="absolute bottom-7 right-12 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#78977B] shadow-sm">
              <ShieldCheck size={19} />
            </div>

            <div className="absolute bottom-8 left-10 flex h-9 w-9 items-center justify-center rounded-xl bg-[#F8F5EB] text-[#B38C4C] shadow-sm">
              <Sparkles size={16} />
            </div>

            <div className="absolute left-1/2 top-5 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/70 bg-white/80 px-3 py-1.5 shadow-sm">
              <Star size={11} fill="#C69B50" className="text-[#C69B50]" />
              <span className="text-[9px] font-bold tracking-wide text-[#617466]">
                BETTER HOME CARE
              </span>
            </div>
          </div>

          {/* Benefits */}
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3">
            <span className="flex items-center gap-2 text-[11px] font-medium text-[#718273]">
              <CheckCircle2 size={14} className="text-[#64866B]" />
              Easy booking
            </span>
            <span className="flex items-center gap-2 text-[11px] font-medium text-[#718273]">
              <ShieldCheck size={14} className="text-[#64866B]" />
              Trusted professionals
            </span>
          </div>
        </div>

        {/* Bottom text */}
        <div className="relative z-10 flex items-center gap-2 border-t border-[#D2DFCF] pt-5">
          <ShieldCheck size={16} className="text-[#64866B]" />
          <p className="text-xs font-medium text-[#718273]">
            Better homes begin with better help.
          </p>
        </div>
      </section>

      {/* RIGHT FORM PANEL */}
      <section className="relative flex min-h-[620px] items-center justify-center bg-[#FCFCFA] px-6 py-12 sm:px-12 lg:min-h-screen lg:px-16">

        <div className="w-full max-w-[410px]">

          {/* Back */}
          <button
            type="button"
            onClick={() => navigate('/')}
            className="mb-10 inline-flex items-center gap-2 rounded-full px-2 py-2 text-xs font-medium text-[#87948A] transition-all duration-200 hover:-translate-x-1 hover:text-[#315E50]"
          >
            <ArrowLeft size={15} />
            Back to home
          </button>

          <div
            key={animationKey}
            className="auth-form-animation"
          >

            {/* Heading */}
            <div className="mb-9">
              <p className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.19em] text-[#78977B]">
                <span className="h-[2px] w-5 rounded-full bg-[#78977B]" />
                {isSignup ? 'GET STARTED' : 'WELCOME BACK'}
              </p>

              <h2 className="text-[33px] font-semibold tracking-[-0.05em] text-[#203B35] sm:text-[36px]">
                {isSignup ? 'Create an account' : 'Sign in to SERVEON'}
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#929D93]">
                {isSignup
                  ? 'Create your account and make home care simple.'
                  : 'Welcome back. Enter your details to continue.'}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Full name */}
              {isSignup && (
                <div className="auth-field-animation">
                  <label
                    htmlFor="auth-name"
                    className="mb-2 block text-xs font-semibold text-[#526458]"
                  >
                    Full name
                  </label>

                  <div className="auth-input-wrapper">
                    <UserRound size={17} className="shrink-0 text-[#9AA69B]" />

                    <input
                      id="auth-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      autoComplete="name"
                      className="w-full bg-transparent text-sm text-[#203B35] outline-none placeholder:text-[#B0BAB1]"
                    />
                  </div>
                </div>
              )}

              {/* Email */}
              <div>
                <label
                  htmlFor="auth-email"
                  className="mb-2 block text-xs font-semibold text-[#526458]"
                >
                  Email address
                </label>

                <div className="auth-input-wrapper">
                  <Mail size={17} className="shrink-0 text-[#9AA69B]" />

                  <input
                    id="auth-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="w-full bg-transparent text-sm text-[#203B35] outline-none placeholder:text-[#B0BAB1]"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="auth-password"
                  className="mb-2 block text-xs font-semibold text-[#526458]"
                >
                  Password
                </label>

                <div className="auth-input-wrapper">
                  <LockKeyhole size={17} className="shrink-0 text-[#9AA69B]" />

                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete={isSignup ? 'new-password' : 'current-password'}
                    className="w-full bg-transparent text-sm text-[#203B35] outline-none placeholder:text-[#B0BAB1]"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="shrink-0 rounded-md p-1 text-[#9AA69B] transition hover:text-[#315E50]"
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>

                <p className="mt-2 text-[10px] text-[#A0AAA2]">
                  Minimum 6 characters
                </p>
              </div>

              {/* Remember */}
              {!isSignup && (
                <div className="flex items-center justify-between gap-3">
                  <label className="flex cursor-pointer items-center gap-2 text-xs text-[#78877B]">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="h-3.5 w-3.5 cursor-pointer accent-[#527A5C]"
                    />
                    Remember me
                  </label>

                  <button
                    type="button"
                    className="text-xs font-semibold text-[#527A5C] transition hover:text-[#203B35] hover:underline hover:underline-offset-4"
                    onClick={() => setError('Password recovery is not available yet.')}
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              {/* Error */}
              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-[#F2D8D3] bg-[#FFF5F2] px-3.5 py-3 text-xs leading-5 text-[#B85D51]"
                >
                  <ShieldCheck size={15} className="mt-0.5 shrink-0" />
                  {error}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="group flex w-full items-center justify-between rounded-xl bg-[#315E50] px-5 py-[16px] text-sm font-semibold text-white shadow-[0_8px_20px_rgba(49,94,80,0.13)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#254B3F] hover:shadow-[0_12px_25px_rgba(49,94,80,0.2)] active:translate-y-0"
              >
                <span>{isSignup ? 'Create account' : 'Sign in'}</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 transition-all duration-300 group-hover:bg-white/20">
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </span>
              </button>
            </form>

            {/* Switch mode */}
            <div className="mt-8 text-center">
              <p className="text-sm text-[#89958B]">
                {isSignup
                  ? 'Already have an account?'
                  : "Don't have an account?"}
                {' '}
                <button
                  type="button"
                  onClick={switchMode}
                  className="font-semibold text-[#315E50] transition hover:text-[#203B35] hover:underline hover:underline-offset-4"
                >
                  {isSignup ? 'Sign in' : 'Create account'}
                </button>
              </p>
            </div>

            {/* Footer */}
            <div className="mt-11 border-t border-[#EBEEE8] pt-5 text-center">
              <div className="flex items-center justify-center gap-2">
                <ShieldCheck size={13} className="text-[#78977B]" />
                <p className="text-[10px] font-medium text-[#A2ACA2]">
                  SERVEON · Your everyday service partner
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ANIMATIONS */}
      <style>{`
        @keyframes authFormEnter {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes authFieldEnter {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .auth-form-animation {
          animation: authFormEnter 380ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .auth-field-animation {
          animation: authFieldEnter 320ms ease-out both;
        }

        .auth-input-wrapper {
          display: flex;
          align-items: center;
          gap: 12px;
          border: 1px solid #E4EAE2;
          border-radius: 13px;
          background: #FFFFFF;
          padding: 15px 16px;
          transition: border-color 200ms ease, box-shadow 200ms ease, background 200ms ease;
        }

        .auth-input-wrapper:focus-within {
          border-color: #91AD91;
          background: #FEFFFD;
          box-shadow: 0 0 0 3px rgba(145, 173, 145, 0.13);
        }

        @media (prefers-reduced-motion: reduce) {
          .auth-form-animation,
          .auth-field-animation {
            animation: none;
          }
        }
      `}</style>
    </main>
  );
}
