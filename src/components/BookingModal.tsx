import React, { useState, useMemo, useEffect } from 'react';
import {
  X, Calendar as CalendarIcon, Check, ChevronRight, ChevronLeft,
  MessageCircle, Smartphone, Building2,
  ShieldCheck, Printer, Users, Copy, AlertCircle, Mail, RotateCcw, Edit3, Landmark, CheckCircle2, CreditCard, Banknote
} from 'lucide-react';
import { ROOMS_DATA, ADDONS_DATA, WHATSAPP_PHONE, ADMIN_EMAIL, BANK_DETAILS } from '../data/lodgeData';
import { StayPackage, ConfirmedReservation } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedRoomId?: string;
  preselectedPackage?: StayPackage | null;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  preselectedRoomId = 'deluxe',
  preselectedPackage = null
}) => {
  const [step, setStep] = useState<number>(1);
  
  // Date calculation defaults
  const todayStr = new Date().toISOString().split('T')[0];
  const tomorrowObj = new Date();
  tomorrowObj.setDate(tomorrowObj.getDate() + 2);
  const tomorrowStr = tomorrowObj.toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState<string>(todayStr);
  const [checkOut, setCheckOut] = useState<string>(tomorrowStr);
  const [guests, setGuests] = useState<number>(2);
  const normalizeRoomId = (id?: string) =>
    id && ROOMS_DATA.some((r) => r.id === id) ? id : ROOMS_DATA[0].id;

  const [selectedRoomId, setSelectedRoomId] = useState<string>(normalizeRoomId(preselectedRoomId));
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  
  // Preferences
  const [preferences, setPreferences] = useState({
    bedType: 'King Size Bed',
    floor: 'Upper Floor Room',
    pillow: 'Feather Down',
    specialRequests: ''
  });

  // Contact details
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'mobile_money' | 'card' | 'pay_at_lodge'>('mobile_money');

  // Confirmation state
  const [confirmation, setConfirmation] = useState<ConfirmedReservation | null>(null);
  const [copiedText, setCopiedText] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [editableMessage, setEditableMessage] = useState<string>('');
  const [formError, setFormError] = useState<string>('');

  // Keep selected room & modal state in sync when opening for a different room
  useEffect(() => {
    if (isOpen) {
      setSelectedRoomId(normalizeRoomId(preselectedRoomId));
      setStep(1);
      setConfirmation(null);
      setEditableMessage('');
      setFormError('');
    }
  }, [isOpen, preselectedRoomId]);

  // Selected Room
  const selectedRoom = ROOMS_DATA.find((r) => r.id === selectedRoomId) || ROOMS_DATA[0];

  // Calculate nights
  const nights = useMemo(() => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  }, [checkIn, checkOut]);

  // Pricing calculations (Zambian Kwacha)
  const baseRoomPriceTotal = useMemo(() => {
    if (preselectedPackage) {
      return preselectedPackage.pricePerNight * nights;
    }
    return selectedRoom.numericPrice * nights;
  }, [selectedRoom, preselectedPackage, nights]);

  const addOnsTotal = useMemo(() => {
    return selectedAddOns.reduce((acc, addOnId) => {
      const item = ADDONS_DATA.find((a) => a.id === addOnId);
      return acc + (item ? item.price : 0);
    }, 0);
  }, [selectedAddOns]);

  const grandTotal = baseRoomPriceTotal + addOnsTotal;
  const downPaymentRequired = Math.round(grandTotal * 0.5);
  const remainingBalance = grandTotal - downPaymentRequired;

  const handleCopyAccount = () => {
    navigator.clipboard?.writeText(BANK_DETAILS.accountNumber).catch(() => {});
    setCopiedAccount(true);
    setTimeout(() => setCopiedAccount(false), 2500);
  };

  const handleCheckInChange = (value: string) => {
    setCheckIn(value);
    if (value && checkOut && new Date(value) >= new Date(checkOut)) {
      const next = new Date(value);
      next.setDate(next.getDate() + 1);
      setCheckOut(next.toISOString().split('T')[0]);
    }
  };

  const toggleAddOn = (id: string) => {
    if (selectedAddOns.includes(id)) {
      setSelectedAddOns(selectedAddOns.filter((item) => item !== id));
    } else {
      setSelectedAddOns([...selectedAddOns, id]);
    }
  };

  // Generate WhatsApp formatted pre-made template message
  const generateWhatsAppMessage = (bookingCode?: string) => {
    const refCode = bookingCode || `ALZ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const addOnsNames = selectedAddOns.map((id) => ADDONS_DATA.find((a) => a.id === id)?.name).filter(Boolean).join(', ');

    return `*A LODGE ZAMBIA - RESERVATION REQUEST*
Ref Code: ${refCode}
----------------------------------
Guest Name: ${guestName || 'Valued Guest'}
Guest Phone/WhatsApp: ${guestPhone || 'Not provided'}
Guest Email: ${guestEmail || 'Not provided'}
Selected Suite: ${selectedRoom.name} (${preselectedPackage ? `${preselectedPackage.title} - ZMW ${preselectedPackage.pricePerNight.toLocaleString()}/night` : selectedRoom.pricePerNight})
Check-In Date: ${checkIn}
Check-Out Date: ${checkOut} (${nights} ${nights === 1 ? 'Night' : 'Nights'})
Guests: ${guests} ${guests === 1 ? 'Person' : 'People'}
Add-on Services: ${addOnsNames || 'None'}
Bed Setup: ${preferences.bedType}
Floor Preference: ${preferences.floor}
Pillow Type: ${preferences.pillow}
Special Requests: ${preferences.specialRequests || 'Standard room setup'}
----------------------------------
Total Stay Amount: ZMW ${grandTotal.toLocaleString()}
*Required 50% Down Payment:* ZMW ${downPaymentRequired.toLocaleString()}
Balance Due at Check-In: ZMW ${remainingBalance.toLocaleString()}
Payment Choice: ${paymentMethod === 'mobile_money' ? 'Airtel / MTN Mobile Money' : paymentMethod === 'card' ? 'Eco Bank Transfer' : 'Pay at Lodge'}
----------------------------------
*50% DOWN PAYMENT BANK DEPOSIT DETAILS:*
Bank: ${BANK_DETAILS.bankName}
Account Name: ${BANK_DETAILS.accountName}
Account Number: ${BANK_DETAILS.accountNumber}
Branch: ${BANK_DETAILS.branch}
Transfer Ref: ${refCode}
----------------------------------
Please confirm room availability and payment instructions for the 50% deposit (ZMW ${downPaymentRequired.toLocaleString()}). Thank you!`;
  };

  const createOrGetReservation = () => {
    const code = confirmation?.bookingCode || `ALZ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const message = editableMessage || generateWhatsAppMessage(code);
    if (!confirmation) {
      const newReservation: ConfirmedReservation = {
        bookingCode: code,
        checkIn,
        checkOut,
        guests,
        roomId: selectedRoom.id,
        selectedAddOns,
        preferences,
        guestName: guestName.trim() || 'Valued Guest',
        guestEmail: guestEmail.trim(),
        guestPhone: guestPhone.trim(),
        paymentMethod,
        totalNights: nights,
        roomPriceTotal: baseRoomPriceTotal,
        addOnsTotal,
        grandTotal,
        createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      };
      setConfirmation(newReservation);
      setEditableMessage(message);
      setStep(5);
    }
    return { code, message };
  };

  // Handle Email dispatch to Najib.dahhan333@outlook.com
  const handleSendEmailReservation = (bookingCode?: string) => {
    if (!confirmation && (!guestName.trim() || !guestPhone.trim())) {
      setFormError('Please enter your full name and phone/WhatsApp number before sending.');
      return;
    }
    setFormError('');
    const { code, message } = bookingCode && editableMessage
      ? { code: bookingCode, message: editableMessage }
      : createOrGetReservation();
    const subject = encodeURIComponent(`New Reservation Booking - Ref ${code} (${guestName.trim() || confirmation?.guestName || 'Valued Guest'})`);
    const body = encodeURIComponent(message);
    window.location.href = `mailto:${ADMIN_EMAIL}?subject=${subject}&body=${body}`;
  };

  // Handle WhatsApp launch directly with pre-filled message
  const handleOpenWhatsAppReservation = () => {
    if (!confirmation && (!guestName.trim() || !guestPhone.trim())) {
      setFormError('Please enter your full name and phone/WhatsApp number before sending.');
      return;
    }
    setFormError('');
    const { message } = createOrGetReservation();
    const encoded = encodeURIComponent(message);
    const whatsappNum = WHATSAPP_PHONE.replace(/[^0-9]/g, '');
    const link = `https://wa.me/${whatsappNum}?text=${encoded}`;
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    handleOpenWhatsAppReservation();
  };

  const handleCopyReservationText = () => {
    const text = editableMessage || (confirmation ? generateWhatsAppMessage(confirmation.bookingCode) : '');
    if (!text) return;
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/70 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-2xl flex flex-col max-h-[92vh] text-[#1E1E1E]">
        
        {/* Header Bar */}
        <div className="px-5 py-4 bg-[#1E1E1E] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-full bg-[#EE2B47]/20 border border-[#EE2B47] flex items-center justify-center text-[#EE2B47]">
              <CalendarIcon className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] sm:text-xs font-extrabold text-[#EE2B47] uppercase tracking-widest block">
                A Lodge Zambia • Foxdale, Lusaka
              </span>
              <h2 className="text-base sm:text-lg lg:text-xl font-bold text-white">
                {step === 5 ? 'Reservation Confirmed & WhatsApp Dispatch' : 'Reservation & 50% Down Payment System'}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar (Steps 1 to 4) */}
        {step < 5 && (
          <div className="px-5 py-3 bg-[#FAFAFA] border-b border-gray-200 flex items-center justify-between text-xs shrink-0">
            <div className="flex items-center space-x-2 w-full max-w-md">
              {[1, 2, 3, 4].map((s) => (
                <div key={s} className="flex-1 flex items-center">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                      step >= s
                        ? 'bg-[#1E1E1E] text-white shadow-sm'
                        : 'bg-white text-[#64748B] border border-gray-300'
                    }`}
                  >
                    {step > s ? <Check className="w-4 h-4 stroke-[3] text-[#EE2B47]" /> : s}
                  </div>
                  {s < 4 && (
                    <div
                      className={`h-1 flex-1 mx-1 rounded-full transition-all ${
                        step > s ? 'bg-[#1E1E1E]' : 'bg-gray-200'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
            <span className="text-[11px] sm:text-xs lg:text-sm font-bold text-[#1E1E1E] hidden sm:block">
              Step {step} of 4: {step === 1 ? 'Dates' : step === 2 ? 'Room' : step === 3 ? 'Add-ons' : 'Confirm'}
            </span>
          </div>
        )}

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-7 lg:p-9 overflow-y-auto flex-1 space-y-6 bg-white">

          {/* STEP 1: Dates & Guest Count */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg lg:text-xl font-bold text-[#1E1E1E]">1. Choose Stay Dates & Guests</h3>
                <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">Pick check-in and check-out dates to calculate live Zambian Kwacha rates.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FAFAFA] p-4 lg:p-6 rounded-2xl border border-gray-200">
                <div>
                  <label className="text-xs sm:text-sm font-bold text-[#1E1E1E] block mb-1">Check-In Date</label>
                  <input
                    type="date"
                    min={todayStr}
                    value={checkIn}
                    onChange={(e) => handleCheckInChange(e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-[#1E1E1E] focus:ring-2 focus:ring-[#1E1E1E] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs sm:text-sm font-bold text-[#1E1E1E] block mb-1">Check-Out Date</label>
                  <input
                    type="date"
                    min={checkIn}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-[#1E1E1E] focus:ring-2 focus:ring-[#1E1E1E] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs sm:text-sm font-bold text-[#1E1E1E] block mb-2">Number of Guests</label>
                <div className="grid grid-cols-3 gap-3">
                  {[1, 2, 3].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setGuests(num)}
                      className={`p-3 lg:p-4 rounded-xl border text-xs sm:text-sm font-bold transition-all flex items-center justify-center space-x-2 cursor-pointer ${
                        guests === num
                          ? 'bg-[#1E1E1E] text-white border-[#1E1E1E] shadow-sm'
                          : 'bg-[#FAFAFA] text-[#1E1E1E] border-gray-200 hover:border-gray-400'
                      }`}
                    >
                      <Users className="w-4 h-4 text-[#EE2B47]" />
                      <span>{num} {num === 1 ? 'Guest' : 'Guests'}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Kwacha & 50% Down Payment Banner */}
              <div className="p-4 lg:p-6 bg-[#1E1E1E] text-white rounded-2xl space-y-3">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <div>
                    <span className="text-xs sm:text-sm text-gray-300 block">Duration of Stay</span>
                    <p className="text-sm sm:text-base font-bold text-[#EE2B47]">{nights} {nights === 1 ? 'Night' : 'Nights'}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs sm:text-sm text-gray-300 block">Estimated Stay Total</span>
                    <p className="text-base sm:text-lg lg:text-xl font-extrabold text-white">ZMW {baseRoomPriceTotal.toLocaleString()}</p>
                  </div>
                </div>

                {/* Down Payment Highlight */}
                <div className="bg-white/10 p-3 rounded-xl flex items-center justify-between text-xs sm:text-sm">
                  <div className="flex items-center space-x-2">
                    <AlertCircle className="w-4 h-4 text-[#EE2B47]" />
                    <span className="font-semibold text-white">Required 50% Down Payment:</span>
                  </div>
                  <span className="font-black text-[#EE2B47] text-sm sm:text-base">ZMW {downPaymentRequired.toLocaleString()}</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Room / Package Selection */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-[#1E1E1E]">2. Select Accommodation</h3>
                <p className="text-xs text-[#64748B] mt-0.5">Select your preferred room in Foxdale, Lusaka. Rate: K749 / night.</p>
              </div>

              {preselectedPackage && (
                <div className="p-4 bg-[#FAFAFA] rounded-2xl border border-[#1E1E1E] flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-extrabold text-[#1E1E1E] uppercase tracking-widest block">Selected Stay Package</span>
                    <h4 className="font-bold text-[#1E1E1E] text-sm">{preselectedPackage.title}</h4>
                    <p className="text-xs text-[#64748B]">{preselectedPackage.tagline}</p>
                  </div>
                  <span className="text-base font-black text-[#1E1E1E]">ZMW {preselectedPackage.pricePerNight.toLocaleString()}/night</span>
                </div>
              )}

              <div className="space-y-3">
                {ROOMS_DATA.map((room) => (
                  <div
                    key={room.id}
                    onClick={() => setSelectedRoomId(room.id)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col sm:flex-row items-center justify-between gap-4 ${
                      selectedRoomId === room.id
                        ? 'bg-[#FAFAFA] border-[#1E1E1E] ring-2 ring-[#1E1E1E]'
                        : 'bg-white border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center space-x-3 w-full sm:w-auto">
                      <img src={room.image} alt={room.name} loading="lazy" decoding="async" className="w-16 h-16 rounded-xl object-cover shrink-0" />
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className="font-bold text-[#1E1E1E] text-sm">{room.name}</h4>
                        </div>
                        <p className="text-xs text-[#64748B] line-clamp-1">{room.tagline}</p>
                        <span className="text-[11px] text-[#1E1E1E] font-semibold">{room.size} • {room.capacity} • {room.bedType}</span>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-200">
                      <span className="text-base font-black text-[#1E1E1E]">{room.pricePerNight} <span className="text-xs text-[#64748B] font-normal">/ night</span></span>
                      <span className={`text-[11px] font-bold px-3 py-1 rounded-full mt-1 ${
                        selectedRoomId === room.id ? 'bg-[#1E1E1E] text-white' : 'bg-gray-100 text-[#64748B]'
                      }`}>
                        {selectedRoomId === room.id ? 'Selected' : 'Select'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Add-ons & Guest Preferences */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-[#1E1E1E]">3. Enhance Stay & Guest Preferences</h3>
                <p className="text-xs text-[#64748B] mt-0.5">Customize your stay with extra services and room preferences.</p>
              </div>

              {/* Add-ons selection */}
              <div>
                <h4 className="text-xs font-bold text-[#1E1E1E] uppercase tracking-wider mb-2">Optional Services (ZMW)</h4>
                <div className="space-y-2">
                  {ADDONS_DATA.map((addOn) => {
                    const isChecked = selectedAddOns.includes(addOn.id);
                    return (
                      <div
                        key={addOn.id}
                        onClick={() => toggleAddOn(addOn.id)}
                        className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                          isChecked
                            ? 'bg-[#FAFAFA] border-[#1E1E1E]'
                            : 'bg-white border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                            isChecked ? 'bg-[#1E1E1E] border-[#1E1E1E] text-white' : 'border-gray-300'
                          }`}>
                            {isChecked && <Check className="w-3.5 h-3.5 stroke-[3] text-[#EE2B47]" />}
                          </div>
                          <div>
                            <span className="text-xs font-bold text-[#1E1E1E] block">{addOn.name}</span>
                            <span className="text-[11px] text-[#64748B]">{addOn.description}</span>
                          </div>
                        </div>
                        <span className="text-xs font-extrabold text-[#1E1E1E] shrink-0 ml-2">+ZMW {addOn.price}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Preferences */}
              <div className="bg-[#FAFAFA] p-4 rounded-2xl border border-gray-200 space-y-3">
                <h4 className="text-xs font-bold text-[#1E1E1E] uppercase tracking-wider">Room & Guest Preferences</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-[11px] font-bold text-[#1E1E1E] block mb-1">Bed Type</label>
                    <select
                      value={preferences.bedType}
                      onChange={(e) => setPreferences({ ...preferences, bedType: e.target.value })}
                      className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs text-[#1E1E1E] focus:ring-2 focus:ring-[#1E1E1E]"
                    >
                      <option value="King Size Bed">King Size Bed</option>
                      <option value="Twin Beds">Twin Beds</option>
                      <option value="Super King Bed">Super King Bed</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-[#1E1E1E] block mb-1">Floor Location</label>
                    <select
                      value={preferences.floor}
                      onChange={(e) => setPreferences({ ...preferences, floor: e.target.value })}
                      className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs text-[#1E1E1E] focus:ring-2 focus:ring-[#1E1E1E]"
                    >
                      <option value="Upper Floor Room">Upper Floor Room</option>
                      <option value="Ground Floor Room">Ground Floor Room</option>
                      <option value="Quiet Corner Room">Quiet Corner Room</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-[#1E1E1E] block mb-1">Pillow Type</label>
                    <select
                      value={preferences.pillow}
                      onChange={(e) => setPreferences({ ...preferences, pillow: e.target.value })}
                      className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs text-[#1E1E1E] focus:ring-2 focus:ring-[#1E1E1E]"
                    >
                      <option value="Feather Down">Feather Down</option>
                      <option value="Firm Memory Foam">Firm Memory Foam</option>
                      <option value="Hypoallergenic Soft">Hypoallergenic Soft</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-[#1E1E1E] block mb-1">Special Requests or Notes</label>
                  <input
                    type="text"
                    placeholder="e.g. Late arrival around 9 PM, airport pick-up time..."
                    value={preferences.specialRequests}
                    onChange={(e) => setPreferences({ ...preferences, specialRequests: e.target.value })}
                    className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs text-[#1E1E1E] focus:ring-2 focus:ring-[#1E1E1E]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Guest Contact, Payment & 50% Down Payment Breakdown */}
          {step === 4 && (
            <form onSubmit={handleConfirmBooking} className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-[#1E1E1E]">4. Contact & Down Payment Summary</h3>
                <p className="text-xs text-[#64748B] mt-0.5">Your reservation will be formatted and directly sent to our WhatsApp line for instant confirmation.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-[#1E1E1E] block mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. David Chisanga"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2.5 text-xs text-[#1E1E1E] focus:ring-2 focus:ring-[#1E1E1E]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#1E1E1E] block mb-1">Phone / WhatsApp Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="+260 971 234 567"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2.5 text-xs text-[#1E1E1E] focus:ring-2 focus:ring-[#1E1E1E]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#1E1E1E] block mb-1">Email Address</label>
                <input
                  type="email"
                  placeholder="e.g. david@example.com"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2.5 text-xs text-[#1E1E1E] focus:ring-2 focus:ring-[#1E1E1E]"
                />
              </div>

              {/* Payment Method Choice */}
              <div>
                <label className="text-xs font-bold text-[#1E1E1E] block mb-2">Preferred Down Payment Method</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div
                    onClick={() => setPaymentMethod('mobile_money')}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all flex flex-col items-center text-center space-y-1.5 ${
                      paymentMethod === 'mobile_money'
                        ? 'bg-[#FAFAFA] border-[#1E1E1E] ring-2 ring-[#1E1E1E]'
                        : 'bg-white border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Smartphone className="w-5 h-5 text-[#EE2B47]" />
                    <span className="text-xs sm:text-sm font-bold text-[#1E1E1E]">Airtel / MTN Money</span>
                    <span className="text-[10px] sm:text-xs text-[#64748B]">Zambian Mobile Transfer</span>
                  </div>

                  <div
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all flex flex-col items-center text-center space-y-1.5 ${
                      paymentMethod === 'card'
                        ? 'bg-[#FAFAFA] border-[#1E1E1E] ring-2 ring-[#1E1E1E]'
                        : 'bg-white border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Building2 className="w-5 h-5 text-[#EE2B47]" />
                    <span className="text-xs sm:text-sm font-bold text-[#1E1E1E]">Eco Bank Transfer</span>
                    <span className="text-[10px] sm:text-xs text-[#64748B]">Direct Bank Account</span>
                  </div>

                  <div
                    onClick={() => setPaymentMethod('pay_at_lodge')}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all flex flex-col items-center text-center space-y-1.5 ${
                      paymentMethod === 'pay_at_lodge'
                        ? 'bg-[#FAFAFA] border-[#1E1E1E] ring-2 ring-[#1E1E1E]'
                        : 'bg-white border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <ShieldCheck className="w-5 h-5 text-[#EE2B47]" />
                    <span className="text-xs sm:text-sm font-bold text-[#1E1E1E]">Pay at Lodge</span>
                    <span className="text-[10px] sm:text-xs text-[#64748B]">Subject to Availability</span>
                  </div>
                </div>
              </div>

              {/* Official 50% Bank Deposit Account Info Card */}
              <div className="bg-gradient-to-br from-slate-900 to-[#1E1E1E] text-white p-4.5 rounded-2xl border border-red-500/30 space-y-3 shadow-md">
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-lg bg-[#EE2B47]/20 text-[#EE2B47] flex items-center justify-center">
                      <Landmark className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-[#EE2B47] uppercase tracking-wider block">Official Lodge Deposit Account</span>
                      <h4 className="text-xs sm:text-sm font-bold text-white">50% Down Payment Bank Details</h4>
                    </div>
                  </div>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-400 font-extrabold px-2.5 py-1 rounded-full border border-emerald-500/30 flex items-center space-x-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Verified Account</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="bg-white/5 p-2.5 rounded-xl border border-white/10">
                    <span className="text-[10px] text-gray-400 block font-medium">Bank Name</span>
                    <span className="font-bold text-white">{BANK_DETAILS.bankName}</span>
                  </div>

                  <div className="bg-white/5 p-2.5 rounded-xl border border-white/10">
                    <span className="text-[10px] text-gray-400 block font-medium">Account Name</span>
                    <span className="font-bold text-white">{BANK_DETAILS.accountName}</span>
                  </div>

                  <div className="sm:col-span-2 bg-red-500/10 p-3 rounded-xl border border-red-500/30 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-red-200 block font-bold">Account Number</span>
                      <span className="text-base font-black tracking-wider text-white font-mono">{BANK_DETAILS.accountNumber}</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyAccount}
                      className="bg-[#EE2B47] hover:bg-[#d4223d] text-white font-extrabold text-xs px-3.5 py-1.5 rounded-lg transition-colors flex items-center space-x-1.5 cursor-pointer shadow-xs"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{copiedAccount ? 'Copied!' : 'Copy Account'}</span>
                    </button>
                  </div>
                </div>

                <div className="text-[11px] sm:text-xs text-gray-300 bg-white/5 p-2.5 rounded-xl flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-[#EE2B47] shrink-0" />
                  <span>Deposit 50% (<strong>ZMW {downPaymentRequired.toLocaleString()}</strong>) and send proof on WhatsApp or Email for instant confirmation.</span>
                </div>
              </div>

              {/* Price & 50% Down Payment Calculation Card */}
              <div className="bg-[#1E1E1E] text-white p-5 rounded-2xl space-y-3 shadow-lg">
                <div className="flex justify-between items-center text-xs sm:text-sm text-gray-300 pb-2 border-b border-white/10">
                  <span>{selectedRoom.name} ({nights} {nights === 1 ? 'night' : 'nights'})</span>
                  <span className="text-white font-bold">ZMW {baseRoomPriceTotal.toLocaleString()}</span>
                </div>

                {addOnsTotal > 0 && (
                  <div className="flex justify-between items-center text-xs sm:text-sm text-gray-300 pb-2 border-b border-white/10">
                    <span>Selected Add-ons</span>
                    <span className="text-white font-bold">+ZMW {addOnsTotal.toLocaleString()}</span>
                  </div>
                )}

                <div className="flex justify-between items-center text-sm sm:text-base font-bold text-white pt-1">
                  <span>Total Stay Amount</span>
                  <span className="text-base sm:text-lg lg:text-xl font-black text-white">ZMW {grandTotal.toLocaleString()}</span>
                </div>

                {/* Clear Down Payment Breakdown Box */}
                <div className="bg-white/10 p-3.5 rounded-xl border border-white/15 space-y-1.5 text-xs sm:text-sm">
                  <div className="flex justify-between items-center text-[#EE2B47] font-bold">
                    <span className="inline-flex items-center gap-1.5">
                      <CreditCard className="w-4 h-4 shrink-0" />
                      <span>Required 50% Down Payment:</span>
                    </span>
                    <span className="text-sm sm:text-base font-extrabold">ZMW {downPaymentRequired.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-gray-300 text-[11px] sm:text-xs">
                    <span className="inline-flex items-center gap-1.5">
                      <Banknote className="w-3.5 h-3.5 shrink-0" />
                      <span>Balance Payable at Check-In:</span>
                    </span>
                    <span>ZMW {remainingBalance.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Primary WhatsApp & Email Booking Dispatch Actions */}
              <div className="space-y-3 pt-2">
                {formError && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-[#EE2B47] flex items-center space-x-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{formError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-black font-extrabold text-sm py-4 rounded-full transition-all shadow-xl flex items-center justify-center space-x-2 cursor-pointer group"
                >
                  <MessageCircle className="w-5 h-5 fill-black group-hover:scale-110 transition-transform" />
                  <span>Send Reservation via WhatsApp ({WHATSAPP_PHONE})</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSendEmailReservation()}
                  className="w-full bg-[#EE2B47] hover:bg-[#d4223d] text-white font-extrabold text-xs py-3 rounded-full transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Reservation to Concierge ({ADMIN_EMAIL})</span>
                </button>

                <p className="text-[11px] text-center text-[#64748B]">
                  Your reservation will be formatted and prepared with a single reference code for WhatsApp or concierge email <strong>{ADMIN_EMAIL}</strong>.
                </p>
              </div>
            </form>
          )}

          {/* STEP 5: Confirmation & WhatsApp/Email Message Receipt */}
          {step === 5 && confirmation && (
            <div className="space-y-6 animate-fade-in">
              <div className="bg-[#FAFAFA] p-6 rounded-2xl border border-[#25D366] text-center space-y-3 relative overflow-hidden">
                <div className="w-12 h-12 rounded-full bg-[#25D366] text-black flex items-center justify-center mx-auto shadow-lg">
                  <Check className="w-7 h-7 stroke-[3]" />
                </div>
                <span className="text-[10px] font-extrabold text-[#25D366] uppercase tracking-widest block">
                  Reservation Dispatched to WhatsApp & Email Line
                </span>
                <h3 className="text-2xl font-black text-[#1E1E1E]">{confirmation.bookingCode}</h3>
                <p className="text-xs text-[#64748B]">
                  Thank you, <strong className="text-[#1E1E1E]">{confirmation.guestName}</strong>! Your stay request for <strong className="text-[#1E1E1E]">{selectedRoom.name}</strong> has been prepared for WhatsApp dispatch and sent to <strong className="text-[#1E1E1E]">{ADMIN_EMAIL}</strong>.
                </p>
              </div>

              {/* 50% Down Payment Breakdown Card */}
              <div className="bg-[#1E1E1E] text-white p-5 rounded-2xl space-y-3 shadow-md">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-xs text-gray-300">Total Stay Amount</span>
                  <span className="text-sm font-bold text-white">ZMW {confirmation.grandTotal.toLocaleString()}</span>
                </div>

                <div className="bg-[#25D366]/20 border border-[#25D366]/40 p-3 rounded-xl flex items-center justify-between text-xs">
                  <span className="font-bold text-[#25D366]">Required 50% Down Payment:</span>
                  <span className="font-black text-white text-sm">ZMW {downPaymentRequired.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center text-xs text-gray-400">
                  <span>Balance Payable at Check-in:</span>
                  <span>ZMW {remainingBalance.toLocaleString()}</span>
                </div>
              </div>

              {/* Bank Account Details Card for 50% Deposit */}
              <div className="bg-gradient-to-br from-slate-900 to-[#1E1E1E] text-white p-4 rounded-2xl border border-red-500/30 space-y-2.5 shadow-md">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <div className="flex items-center space-x-2">
                    <Landmark className="w-4 h-4 text-[#EE2B47]" />
                    <span className="text-xs sm:text-sm font-bold text-white">Deposit Account: {BANK_DETAILS.bankName}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyAccount}
                    className="bg-[#EE2B47] hover:bg-[#d4223d] text-white font-extrabold text-[11px] sm:text-xs px-3 py-1 rounded-lg transition-colors flex items-center space-x-1 cursor-pointer"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{copiedAccount ? 'Copied!' : 'Copy Account'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] sm:text-xs">
                  <div className="bg-white/5 p-2 rounded-lg">
                    <span className="text-gray-400 block text-[10px] sm:text-[11px]">Account Name</span>
                    <span className="font-bold text-white">{BANK_DETAILS.accountName}</span>
                  </div>
                  <div className="bg-white/5 p-2 rounded-lg">
                    <span className="text-gray-400 block text-[10px] sm:text-[11px]">Account Number</span>
                    <span className="font-black text-red-300 font-mono text-xs sm:text-sm">{BANK_DETAILS.accountNumber}</span>
                  </div>
                </div>
              </div>

              {/* Editable Reservation Message Template Box */}
              <div className="bg-[#FAFAFA] p-4 rounded-2xl border border-gray-200 space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-xs sm:text-sm font-bold text-[#1E1E1E] flex items-center space-x-1.5">
                    <Edit3 className="w-4 h-4 text-[#EE2B47]" />
                    <span>Editable Reservation Message (Click inside to customize)</span>
                  </span>
                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (confirmation) {
                          setEditableMessage(generateWhatsAppMessage(confirmation.bookingCode));
                        }
                      }}
                      className="text-[11px] sm:text-xs font-bold text-[#64748B] hover:text-[#1E1E1E] flex items-center space-x-1 bg-white px-2.5 py-1 rounded-full border border-gray-200 shadow-xs cursor-pointer transition-colors"
                      title="Reset message to default template"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyReservationText}
                      className="text-xs sm:text-sm font-bold text-[#1E1E1E] hover:text-[#EE2B47] flex items-center space-x-1 bg-white px-2.5 py-1 rounded-full border border-gray-300 shadow-xs cursor-pointer transition-colors"
                    >
                      <Copy className="w-3 h-3" />
                      <span>{copiedText ? 'Copied!' : 'Copy Text'}</span>
                    </button>
                  </div>
                </div>

                <textarea
                  rows={11}
                  value={editableMessage}
                  onChange={(e) => setEditableMessage(e.target.value)}
                  placeholder="Type or edit your custom reservation details here..."
                  className="w-full text-xs font-mono bg-white p-3.5 rounded-xl border-2 border-gray-300 text-[#1E1E1E] focus:outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 leading-relaxed shadow-inner resize-y transition-all"
                />

                <div className="flex items-center space-x-2 text-[11px] sm:text-xs text-[#2d5038] bg-emerald-50/90 p-2.5 rounded-xl border border-emerald-200">
                  <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" />
                  <span>
                    <strong>Fully Editable:</strong> Made a mistake with dates or guests? You can type directly in the box above! Tapping <strong>WhatsApp</strong> or <strong>Email</strong> below will automatically send your custom edited text.
                  </span>
                </div>
              </div>

              {/* Direct WhatsApp & Email Trigger Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-2.5">
                <button
                  onClick={handleOpenWhatsAppReservation}
                  className="w-full sm:flex-1 bg-[#25D366] hover:bg-[#20bd5a] text-black font-extrabold text-xs sm:text-sm py-3.5 rounded-full transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-black" />
                  <span>WhatsApp ({WHATSAPP_PHONE})</span>
                </button>

                <button
                  onClick={() => handleSendEmailReservation(confirmation.bookingCode)}
                  className="w-full sm:flex-1 bg-[#EE2B47] hover:bg-[#d4223d] text-white font-extrabold text-xs sm:text-sm py-3.5 rounded-full transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email ({ADMIN_EMAIL})</span>
                </button>

                <button
                  onClick={() => window.print()}
                  className="w-full sm:w-auto px-4 py-3.5 rounded-full bg-white hover:bg-gray-100 text-[#1E1E1E] font-bold text-xs sm:text-sm border border-gray-300 transition-all flex items-center justify-center space-x-1 shadow-sm cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5 text-[#EE2B47]" />
                  <span>Receipt</span>
                </button>

                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-3.5 rounded-full bg-[#1E1E1E] text-white font-bold text-xs sm:text-sm hover:bg-black transition-all cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Modal Navigation Footer (Steps 1 to 4) */}
        {step < 5 && (
          <div className="p-4 bg-[#FAFAFA] border-t border-gray-200 flex items-center justify-between shrink-0">
            {step > 1 ? (
              <button
                onClick={() => setStep(step - 1)}
                className="px-4 py-2 rounded-full bg-white hover:bg-gray-100 text-[#1E1E1E] font-bold text-xs sm:text-sm border border-gray-300 inline-flex items-center space-x-1 transition-all cursor-pointer shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            ) : <div />}

            <div className="flex items-center space-x-3">
              <span className="text-xs sm:text-sm font-black text-[#1E1E1E]">Total: ZMW {grandTotal.toLocaleString()}</span>
              {step < 4 && (
                <button
                  onClick={() => setStep(step + 1)}
                  className="px-5 py-2.5 rounded-full bg-[#1E1E1E] hover:bg-black text-white font-extrabold text-xs sm:text-sm inline-flex items-center space-x-1 transition-all shadow-md cursor-pointer"
                >
                  <span>Next Step</span>
                  <ChevronRight className="w-4 h-4 text-[#EE2B47]" />
                </button>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
