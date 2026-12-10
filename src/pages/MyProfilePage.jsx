
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  UserRound,
  Mail,
  Phone,
  MapPin,
  Save,
  CheckCircle2,
  ShieldCheck,
  Pencil,
  X,
  Check,
  Home,
  LockKeyhole,

  CircleUserRound,
} from 'lucide-react';

const MyProfilePage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    mainAddress: '',
  });

  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  const [addressEditing, setAddressEditing] = useState(false);
  const [addressDraft, setAddressDraft] = useState('');
  const [addressSaved, setAddressSaved] = useState(false);

  const [phoneError, setPhoneError] = useState('');
  const [emailError, setEmailError] = useState('');

  useEffect(() => {
    try {
      const storedUser = JSON.parse(
        localStorage.getItem('serveonUser') || '{}'
      );

      const loadedData = {
        name: storedUser.name || storedUser.fullName || '',
        email: storedUser.email || '',
        phone: storedUser.phone || storedUser.mobile || '',
        mainAddress:
          storedUser.mainAddress || storedUser.address || '',
      };

      setFormData(loadedData);
      setAddressDraft(loadedData.mainAddress);
    } catch (error) {
      console.error('Unable to load profile:', error);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSaved(false);

    if (name === 'email') {
      setEmailError('');
    }
  };

  const handlePhoneChange = (e) => {
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);

    setFormData((prev) => ({
      ...prev,
      phone: digitsOnly,
    }));

    setPhoneError('');
    setSaved(false);
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setEmailError('Please enter a valid email address.');
      return;
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      setPhoneError('Please enter a valid 10-digit phone number.');
      return;
    }

    setLoading(true);

    try {
      const existingUser = JSON.parse(
        localStorage.getItem('serveonUser') || '{}'
      );

      const updatedUser = {
        ...existingUser,
        name: formData.name.trim(),
        fullName: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone,
        mainAddress: formData.mainAddress,
        address: formData.mainAddress,
      };

      localStorage.setItem(
        'serveonUser',
        JSON.stringify(updatedUser)
      );

      setFormData((prev) => ({
        ...prev,
        name: updatedUser.name,
        email: updatedUser.email,
      }));

      setSaved(true);
    } catch (error) {
      console.error('Unable to save profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddressEdit = () => {
    setAddressDraft(formData.mainAddress);
    setAddressEditing(true);
    setAddressSaved(false);
  };

  const handleAddressCancel = () => {
    setAddressDraft(formData.mainAddress);
    setAddressEditing(false);
  };

  const handleAddressSave = () => {
    try {
      const existingUser = JSON.parse(
        localStorage.getItem('serveonUser') || '{}'
      );

      const updatedAddress = addressDraft.trim();

      const updatedUser = {
        ...existingUser,
        mainAddress: updatedAddress,
        address: updatedAddress,
      };

      localStorage.setItem(
        'serveonUser',
        JSON.stringify(updatedUser)
      );

      setFormData((prev) => ({
        ...prev,
        mainAddress: updatedAddress,
      }));

      setAddressEditing(false);
      setAddressSaved(true);
      setSaved(false);
    } catch (error) {
      console.error('Unable to save address:', error);
    }
  };

  const getInitial = () => {
    return formData.name?.trim()?.charAt(0)?.toUpperCase() || 'U';
  };

  const completedFields = [
    formData.name,
    formData.email,
    formData.phone,
    formData.mainAddress,
  ].filter((value) => String(value).trim()).length;

  const completion = completedFields * 25;

  const inputClass =
    'w-full rounded-xl border border-[#E5E9E1] bg-[#FCFDFB] px-4 py-3.5 text-[12px] text-[#203B35] outline-none transition-all placeholder:text-[#A5AAA3] focus:border-[#64866B] focus:bg-white focus:ring-4 focus:ring-[#64866B]/10';

  const labelClass =
    'mb-2 block text-[11px] font-semibold text-[#405B4B]';

  return (
    <div className="min-h-screen bg-[#F7F6F0] text-[#203B35]">

      {/* NAVBAR */}

      <nav className="sticky top-0 z-30 border-b border-[#E8E9E1] bg-[#F7F6F0]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">

          <button
            onClick={() => navigate('/')}
            className="text-[28px] font-black tracking-[-2px] text-[#203B35] transition hover:opacity-75"
          >
            serveon<span className="text-[#78977B]">.</span>
          </button>

          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 rounded-full border border-[#E4E9E0] bg-white px-4 py-2.5 text-[10px] font-semibold text-[#52675D] transition hover:border-[#BFCFC0] hover:bg-[#F2F6F0]"
          >
            <ArrowLeft size={14} />
            Back
          </button>
        </div>
      </nav>

      {/* MAIN CONTENT */}

      <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-12 lg:py-11">

        {/* PAGE HEADING */}

        <div className="mb-8">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#DFE8DC] bg-[#EDF3E9] px-3 py-1.5">
            

            <span className="text-[9px] font-bold uppercase tracking-[1.8px] text-[#64866B]">
              Account Settings
            </span>
          </div>

          <h1 className="text-[32px] font-bold tracking-[-1.5px] text-[#203B35] sm:text-[40px]">
            My Profile<span className="text-[#78977B]">.</span>
          </h1>

          <p className="mt-2 text-[12px] leading-6 text-[#849087]">
            Manage your personal information and service address.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[300px_1fr]">

          {/* PROFILE SIDEBAR */}

          <aside className="overflow-hidden rounded-[25px] border border-[#E7EAE2] bg-white shadow-[0_5px_25px_rgba(32,59,53,0.035)]">

            <div className="relative h-28 overflow-hidden bg-gradient-to-r from-[#DDE9DC] via-[#EAF0E5] to-[#F2F3E9]">
              <div className="absolute -right-5 -top-12 h-36 w-36 rounded-full border-[20px] border-white/20" />
              <div className="absolute -bottom-16 right-16 h-32 w-32 rounded-full bg-white/20" />
            </div>

            <div className="-mt-14 px-6 pb-6">

              {/* AVATAR */}

              <div className="relative inline-flex">
                <div className="flex h-24 w-24 items-center justify-center rounded-[27px] border-[5px] border-white bg-[#E4EEE3] text-[38px] font-bold text-[#426453] shadow-sm">
                  {getInitial()}
                </div>

                <div className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border-[3px] border-white bg-[#426453] text-white">
                  <UserRound size={14} />
                </div>
              </div>

              <h2 className="mt-4 break-words text-[19px] font-bold tracking-[-0.4px] text-[#203B35]">
                {formData.name || 'Your Name'}
              </h2>

              <p className="mt-1 break-all text-[11px] text-[#929B92]">
                {formData.email || 'Your email address'}
              </p>

              {/* PRIVACY */}

              <div className="mt-6 border-t border-[#EDF0E9] pt-5">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={17} className="text-[#64866B]" />
                  <p className="text-[11px] font-semibold text-[#526B59]">
                    Your information is private
                  </p>
                </div>

                <p className="mt-2 pl-[25px] text-[10px] leading-5 text-[#9AA398]">
                  Your details help make your service bookings easier.
                </p>
              </div>

              {/* PROFILE COMPLETION */}

              <div className="mt-6 rounded-2xl border border-[#E8EDE4] bg-[#F7F9F5] p-4">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-bold uppercase tracking-[1.2px] text-[#718779]">
                    Profile completion
                  </p>

                  <span className="text-[12px] font-bold text-[#426453]">
                    {completion}%
                  </span>
                </div>

                <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#E3E9E0]">
                  <div
                    className="h-full rounded-full bg-[#64866B] transition-all duration-500"
                    style={{ width: `${completion}%` }}
                  />
                </div>

                <p className="mt-3 text-[10px] leading-5 text-[#89958A]">
                  {completion === 100
                    ? 'Your profile is complete. Great job!'
                    : 'Add your remaining details to complete your profile.'}
                </p>
              </div>

              {/* QUICK INFO */}

              <div className="mt-5 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F1F5EF] text-[#64866B]">
                    <Phone size={14} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[9px] uppercase tracking-[1px] text-[#9AA398]">
                      Phone number
                    </p>
                    <p className="mt-0.5 truncate text-[11px] font-semibold text-[#405B4B]">
                      {formData.phone || 'Not added'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F1F5EF] text-[#64866B]">
                    <MapPin size={14} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[9px] uppercase tracking-[1px] text-[#9AA398]">
                      Main address
                    </p>
                    <p className="mt-0.5 truncate text-[11px] font-semibold text-[#405B4B]">
                      {formData.mainAddress || 'Not added'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* PROFILE DETAILS */}

          <section className="overflow-hidden rounded-[25px] border border-[#E7EAE2] bg-white shadow-[0_5px_25px_rgba(32,59,53,0.035)]">

            {/* PERSONAL INFORMATION HEADER */}

            <div className="border-b border-[#EDF0E9] px-6 py-6 sm:px-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDF3E9] text-[#547762]">
                  <CircleUserRound size={19} />
                </div>

                <div>
                  <h2 className="text-[16px] font-bold text-[#203B35]">
                    Personal Information
                  </h2>
                  <p className="mt-1 text-[10px] text-[#929B92]">
                    Keep your contact details up to date.
                  </p>
                </div>
              </div>
            </div>

            {/* PROFILE FORM */}

            <form onSubmit={handleSave} className="px-6 py-7 sm:px-8">

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                {/* FULL NAME */}

                <div>
                  <label htmlFor="profile-name" className={labelClass}>
                    Full Name
                  </label>

                  <div className="relative">
                    <UserRound
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#98A398]"
                    />

                    <input
                      id="profile-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className={`${inputClass} pl-11`}
                      required
                    />
                  </div>
                </div>

                {/* EMAIL */}

                <div>
                  <label htmlFor="profile-email" className={labelClass}>
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#98A398]"
                    />

                    <input
                      id="profile-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className={`${inputClass} pl-11 ${
                        emailError ? 'border-[#D98B80]' : ''
                      }`}
                      required
                    />
                  </div>

                  {emailError && (
                    <p className="mt-2 text-[10px] text-[#C46E62]">
                      {emailError}
                    </p>
                  )}
                </div>

                {/* PHONE */}

                <div className="sm:col-span-2">
                  <label htmlFor="profile-phone" className={labelClass}>
                    Phone Number
                  </label>

                  <div className="relative">
                    <Phone
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#98A398]"
                    />

                    <input
                      id="profile-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handlePhoneChange}
                      onBlur={() => {
                        if (
                          formData.phone &&
                          !/^\d{10}$/.test(formData.phone)
                        ) {
                          setPhoneError(
                            'Phone number must contain exactly 10 digits.'
                          );
                        }
                      }}
                      placeholder="Enter 10-digit mobile number"
                      inputMode="numeric"
                      maxLength={10}
                      pattern="[0-9]{10}"
                      title="Enter exactly 10 digits"
                      className={`${inputClass} pl-11 ${
                        phoneError
                          ? 'border-[#D98B80] focus:border-[#C46E62] focus:ring-[#C46E62]/10'
                          : ''
                      }`}
                      required
                    />
                  </div>

                  <div className="mt-2 flex items-center justify-between">
                    <p className={`text-[10px] ${
                      phoneError ? 'text-[#C46E62]' : 'text-[#9AA398]'
                    }`}>
                      {phoneError || 'Enter exactly 10 digits without country code.'}
                    </p>

                    <span className="text-[10px] font-medium text-[#9AA398]">
                      {formData.phone.length}/10
                    </span>
                  </div>
                </div>
              </div>

              {/* SAVE ACTION */}

              <div className="mt-8 flex flex-col gap-3 border-t border-[#EDF0E9] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-h-5">
                  {saved && (
                    <div className="flex items-center gap-2 text-[11px] font-semibold text-[#52765D]">
                      <CheckCircle2 size={15} />
                      Personal details updated successfully!
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#315E50] px-7 py-3.5 text-[11px] font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#254B3F] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  ) : (
                    <Save size={15} />
                  )}

                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>

            {/* ADDRESS SECTION */}

            <div className="border-t border-[#E9EDE6] bg-[#FCFDFB] px-6 py-7 sm:px-8">

              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDF3E9] text-[#547762]">
                    <Home size={18} />
                  </div>

                  <div>
                    <h3 className="text-[16px] font-bold text-[#203B35]">
                      Main Address
                    </h3>
                    <p className="mt-1 text-[10px] leading-5 text-[#929B92]">
                      Your primary location for service bookings.
                    </p>
                  </div>
                </div>

                {!addressEditing && (
                  <button
                    type="button"
                    onClick={handleAddressEdit}
                    className="flex items-center gap-2 rounded-full border border-[#DCE6DA] bg-white px-4 py-2.5 text-[10px] font-bold text-[#52765D] transition hover:border-[#AFC5AE] hover:bg-[#F1F6EF]"
                  >
                    <Pencil size={12} />
                    Edit Address
                  </button>
                )}
              </div>

              {!addressEditing ? (
                <div className="mt-6 rounded-2xl border border-[#E8EDE5] bg-white p-5">
                  <div className="flex items-start gap-3">
                    <MapPin
                      size={17}
                      className="mt-0.5 shrink-0 text-[#64866B]"
                    />

                    <p className="whitespace-pre-wrap text-[12px] leading-6 text-[#52675D]">
                      {formData.mainAddress ||
                        'No address added yet. Click Edit Address to add your primary address.'}
                    </p>
                  </div>

                  {addressSaved && (
                    <div className="mt-4 flex items-center gap-2 border-t border-[#EDF0E9] pt-3 text-[10px] font-semibold text-[#52765D]">
                      <CheckCircle2 size={14} />
                      Address updated successfully!
                    </div>
                  )}
                </div>
              ) : (
                <div className="mt-6 rounded-2xl border border-[#DCE7D9] bg-white p-5">
                  <label htmlFor="profile-address" className={labelClass}>
                    House / Flat Number, Street, Area
                  </label>

                  <textarea
                    id="profile-address"
                    value={addressDraft}
                    onChange={(e) => {
                      setAddressDraft(e.target.value);
                      setAddressSaved(false);
                    }}
                    placeholder="Enter your house number, street name, area, city, state and pincode..."
                    rows={4}
                    autoFocus
                    className={`${inputClass} resize-none leading-6`}
                  />

                  <p className="mt-2 text-[10px] leading-5 text-[#9AA398]">
                    Example: No. 12, Anna Nagar, Chennai, Tamil Nadu - 600040
                  </p>

                  <div className="mt-5 flex flex-wrap justify-end gap-3">
                    <button
                      type="button"
                      onClick={handleAddressCancel}
                      className="flex items-center gap-2 rounded-xl border border-[#E1E7DE] bg-white px-5 py-3 text-[10px] font-semibold text-[#66796B] transition hover:bg-[#F5F7F2]"
                    >
                      <X size={13} />
                      Cancel
                    </button>

                    <button
                      type="button"
                      onClick={handleAddressSave}
                      className="flex items-center gap-2 rounded-xl bg-[#315E50] px-5 py-3 text-[10px] font-semibold text-white transition hover:bg-[#254B3F]"
                    >
                      <Check size={13} />
                      Save Address
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* PRIVACY FOOTER */}

            <div className="flex items-center gap-3 border-t border-[#EDF0E9] px-6 py-4 sm:px-8">
              <LockKeyhole size={14} className="shrink-0 text-[#829781]" />
              <p className="text-[10px] leading-5 text-[#929B92]">
                Your profile details are saved locally on this device.
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default MyProfilePage;
