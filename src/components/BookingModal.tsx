import React, { useState } from 'react';
import { X, Calendar, Users, CreditCard, Sparkles, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import type { Hotel, RoomOption, Booking } from '../types';

interface BookingModalProps {
  hotel: Hotel;
  room?: RoomOption;
  onClose: () => void;
  onConfirmBooking: (booking: Booking) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  hotel,
  room,
  onClose,
  onConfirmBooking
}) => {
  const selectedRoom = room || hotel.rooms[0] || {
    id: 'default-room',
    name: 'Standard Deluxe Room',
    pricePerNight: hotel.pricePerNight,
    maxGuests: 2,
    bedType: '1 King Bed',
    sizeSqFt: 450,
    features: ['Free Wi-Fi'],
    image: hotel.images[0]
  };

  const [nights, setNights] = useState(3);
  const [guests, setGuests] = useState(2);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  const subtotal = selectedRoom.pricePerNight * nights;
  const taxesAndFees = Math.round(subtotal * 0.12);
  const totalAmount = subtotal + taxesAndFees;

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestEmail) return;

    const newBooking: Booking = {
      bookingId: `RMA-${Math.floor(100000 + Math.random() * 900000)}`,
      hotelId: hotel.id,
      hotelName: hotel.name,
      hotelImage: hotel.images[0],
      roomName: selectedRoom.name,
      checkInDate: new Date(Date.now() + 86400000 * 2).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      checkOutDate: new Date(Date.now() + 86400000 * (2 + nights)).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      nights,
      guests,
      pricePerNight: selectedRoom.pricePerNight,
      subtotal,
      taxesAndFees,
      totalAmount,
      status: 'Confirmed',
      createdAt: new Date().toLocaleDateString(),
      guestName,
      guestEmail
    };

    setConfirmedBooking(newBooking);
    onConfirmBooking(newBooking);
    setIsSuccess(true);

    // Fire celebration confetti!
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl my-8">
        
        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSuccess ? (
          <form onSubmit={handleBookingSubmit} className="p-6 sm:p-8 space-y-6">
            
            {/* HEADER */}
            <div>
              <div className="flex items-center space-x-2 text-teal-400 text-xs font-semibold mb-1">
                <Sparkles className="w-4 h-4" />
                <span>Instant Autonomous Booking</span>
              </div>
              <h2 className="text-2xl font-extrabold text-white">Reserve Your Stay</h2>
              <p className="text-xs text-slate-400 mt-1">{hotel.name} • {selectedRoom.name}</p>
            </div>

            {/* DATES & GUEST SELECTION */}
            <div className="grid grid-cols-2 gap-4 bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-400 flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Duration (Nights):</span>
                </label>
                <select
                  value={nights}
                  onChange={(e) => setNights(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                >
                  {[1, 2, 3, 4, 5, 7, 10, 14].map(n => (
                    <option key={n} value={n}>{n} Night{n > 1 ? 's' : ''}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-400 flex items-center space-x-1">
                  <Users className="w-3.5 h-3.5 text-teal-400" />
                  <span>Guests:</span>
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                >
                  {[1, 2, 3, 4].map(g => (
                    <option key={g} value={g}>{g} Guest{g > 1 ? 's' : ''}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* GUEST DETAILS INPUT */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Guest Information</h3>
              <div className="space-y-2">
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Full Name (e.g. Alex Mercer)"
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-teal-400"
                />
                <input
                  type="email"
                  required
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="Email Address (for confirmation pass)"
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:border-teal-400"
                />
              </div>
            </div>

            {/* PRICE BREAKDOWN */}
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>{selectedRoom.name} (${selectedRoom.pricePerNight} x {nights} nights)</span>
                <span>${subtotal}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Estimated Taxes & Fees (12%)</span>
                <span>${taxesAndFees}</span>
              </div>
              <div className="pt-2 border-t border-slate-800 flex justify-between font-extrabold text-white text-base">
                <span>Total Stay Cost:</span>
                <span className="text-teal-400 font-sans">${totalAmount} USD</span>
              </div>
            </div>

            {/* CONFIRM BUTTON */}
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-400 hover:to-indigo-500 text-white font-bold text-sm shadow-xl shadow-teal-500/20 flex items-center justify-center space-x-2 transition-all"
            >
              <CreditCard className="w-4 h-4" />
              <span>Confirm & Lock Reservation</span>
            </button>

          </form>
        ) : (
          /* SUCCESS CONFIRMATION TICKET PASS */
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-teal-500/20 border border-teal-500/40 text-teal-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10 animate-bounce" />
            </div>

            <div>
              <h2 className="text-2xl font-extrabold text-white">Booking Confirmed!</h2>
              <p className="text-xs text-slate-400 mt-1">Confirmation ID: <strong className="text-teal-300 font-mono">{confirmedBooking?.bookingId}</strong></p>
            </div>

            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 text-left text-xs space-y-2 font-mono text-slate-300">
              <p><span className="text-slate-500">Guest:</span> {confirmedBooking?.guestName}</p>
              <p><span className="text-slate-500">Hotel:</span> {confirmedBooking?.hotelName}</p>
              <p><span className="text-slate-500">Room:</span> {confirmedBooking?.roomName}</p>
              <p><span className="text-slate-500">Dates:</span> {confirmedBooking?.checkInDate} — {confirmedBooking?.checkOutDate}</p>
              <p className="text-teal-400 font-bold"><span className="text-slate-500">Total Paid:</span> ${confirmedBooking?.totalAmount} USD</p>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors"
            >
              Close & View My Bookings
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
