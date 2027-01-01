'use client';

import React, { useState, useEffect } from 'react';
import { MonetaryDonation, DonationLedgerEntry, InKindPledge, PaymentMethod } from '@/types';
import { useApp } from '@/context/AppContext';
import {
  Heart,
  Package,
  CheckCircle2,
  AlertCircle,
  Clock,
  ShieldCheck,
  Building2,
  DollarSign,
  CreditCard,
  Phone,
  Mail,
  User,
  ExternalLink,
  Download,
  Share2,
  QrCode,
  Droplet,
  Check,
  TrendingUp,
  FileText
} from 'lucide-react';

const DONATE_AMOUNTS = [500, 1000, 2500, 5000];

const FOCUS_AREAS = [
  'General Relief Fund',
  'Flood Relief — Sylhet',
  "Cyclone Relief — Cox's Bazar",
  'Shelter Rebuilding',
  'Medical Aid & Supplies',
  'Feni & Noakhali Emergency Rescue'
];

const IN_KIND_CATEGORIES = [
  'Food',
  'Medicine',
  'Tents / Shelter Materials',
  'Clothing & Blankets',
  'Water Purification',
  'Baby Food & Hygiene'
];

const BANGLADESH_DISTRICTS = [
  'Dhaka',
  'Sylhet',
  'Sunamganj',
  'Feni',
  'Noakhali',
  'Chattogram',
  "Cox's Bazar",
  'Gaibandha',
  'Cumilla',
  'Khulna',
  'Barishal',
  'Rajshahi',
  'Rangpur'
];

export default function DonatePage() {
  const { currentUser } = useApp();
  const [activeTab, setActiveTab] = useState<'money' | 'goods'>('money');

  // Monetary state
  const [campaign, setCampaign] = useState({
    title: 'Nationwide Monsoon Relief 2026',
    totalRaised: 1202000,
    campaignGoal: 2500000,
    totalDonors: 6,
    focusAreas: [
      { name: 'General Relief Fund', raised: 412500, goal: 800000, color: 'bg-blue-600' },
      { name: 'Flood Relief — Sylhet', raised: 298000, goal: 500000, color: 'bg-rose-600' },
      { name: "Cyclone Relief — Cox's Bazar", raised: 176500, goal: 400000, color: 'bg-amber-600' },
      { name: 'Shelter Rebuilding', raised: 221000, goal: 450000, color: 'bg-emerald-600' },
      { name: 'Medical Aid & Supplies', raised: 94000, goal: 350000, color: 'bg-indigo-600' }
    ]
  });
  const [donations, setDonations] = useState<MonetaryDonation[]>([]);
  const [ledger, setLedger] = useState<DonationLedgerEntry[]>([]);

  // Monetary form fields
  const [selectedAmount, setSelectedAmount] = useState<number>(1000);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [focusArea, setFocusArea] = useState<string>('General Relief Fund');
  const [donorName, setDonorName] = useState(currentUser?.name || '');
  const [donorEmail, setDonorEmail] = useState(currentUser?.email || '');
  const [donorPhone, setDonorPhone] = useState(currentUser?.phone || '+8801');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('bKash');
  const [message, setMessage] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [submittingMoney, setSubmittingMoney] = useState(false);
  const [receiptModal, setReceiptModal] = useState<MonetaryDonation | null>(null);

  // In-Kind state
  const [inKindPledges, setInKindPledges] = useState<InKindPledge[]>([]);
  const [inKindStats, setInKindStats] = useState({
    totalPledges: 0,
    categoriesCovered: 0,
    received: 0,
    awaiting: 0
  });

  // In-Kind form fields
  const [inKindCategory, setInKindCategory] = useState(IN_KIND_CATEGORIES[0]);
  const [inKindDescription, setInKindDescription] = useState('');
  const [inKindQuantity, setInKindQuantity] = useState<number | string>(50);
  const [inKindUnit, setInKindUnit] = useState('units');
  const [inKindName, setInKindName] = useState(currentUser?.name || '');
  const [inKindContact, setInKindContact] = useState(currentUser?.phone || '+8801');
  const [inKindDistrict, setInKindDistrict] = useState(currentUser?.district || 'Dhaka');
  const [inKindHandover, setInKindHandover] = useState<'I can drop it off' | 'Please arrange pickup'>('I can drop it off');
  const [submittingInKind, setSubmittingInKind] = useState(false);
  const [inKindSuccess, setInKindSuccess] = useState(false);

  const fetchDonationData = async () => {
    try {
      const res = await fetch('/api/donations');
      const data = await res.json();
      if (data.success) {
        if (data.campaign) setCampaign(data.campaign);
        if (data.donations) setDonations(data.donations);
        if (data.ledger) setLedger(data.ledger);
        if (data.inKindPledges) setInKindPledges(data.inKindPledges);
        if (data.inKindStats) setInKindStats(data.inKindStats);
      }
    } catch (e) {
      console.error('Failed to load donation data', e);
    }
  };

  useEffect(() => {
    fetchDonationData();
    const interval = setInterval(fetchDonationData, 12000);
    return () => clearInterval(interval);
  }, []);

  // Submit Monetary Donation
  const handleDonateMoney = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalAmount = customAmount ? Number(customAmount) : selectedAmount;
    if (!finalAmount || finalAmount < 10) {
      alert('Please select or enter a valid donation amount (minimum ৳10).');
      return;
    }
    if (!donorName.trim() || !donorPhone.trim()) {
      alert('Please provide your name and phone number.');
      return;
    }

    setSubmittingMoney(true);
    try {
      const res = await fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'monetary',
          amount: finalAmount,
          focusArea,
          donorName,
          email: donorEmail,
          phone: donorPhone,
          paymentMethod,
          message,
          isAnonymous
        })
      });
      const data = await res.json();
      if (data.success) {
        setReceiptModal(data.donation);
        setMessage('');
        setCustomAmount('');
        await fetchDonationData();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingMoney(false);
    }
  };

  // Submit In-Kind Donation
  const handlePledgeInKind = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inKindDescription.trim() || !inKindName.trim() || !inKindContact.trim()) {
      alert('Please fill out all required fields.');
      return;
    }

    setSubmittingInKind(true);
    try {
      const res = await fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'inkind',
          category: inKindCategory,
          itemDescription: inKindDescription,
          quantity: Number(inKindQuantity) || 1,
          unit: inKindUnit,
          donorName: inKindName,
          contactNumber: inKindContact,
          district: inKindDistrict,
          handoverMethod: inKindHandover
        })
      });
      const data = await res.json();
      if (data.success) {
        setInKindSuccess(true);
        setInKindDescription('');
        await fetchDonationData();
        setTimeout(() => setInKindSuccess(false), 5000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingInKind(false);
    }
  };

  const progressPercent = Math.min(100, Math.round((campaign.totalRaised / campaign.campaignGoal) * 100));

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Header matching KutirMart aesthetics */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#003d29] uppercase mb-1">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          100% VERIFIED &amp; AUDITED RELIEF FUND
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Donate to disaster relief</h1>
        <p className="text-gray-500 text-sm mt-1 max-w-3xl">
          Direct financial aid and in-kind relief goods for communities displaced by floods, cyclones, and fires across Bangladesh. Every taka is tracked on a public ledger.
        </p>

        {/* Tab Pills matching user screenshots */}
        <div className="mt-6 inline-flex bg-gray-100 p-1.5 rounded-xl border border-gray-200/80">
          <button
            type="button"
            onClick={() => setActiveTab('money')}
            className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition flex items-center gap-2 ${
              activeTab === 'money'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <span>💰</span>
            <span>Donate Money</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('goods')}
            className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition flex items-center gap-2 ${
              activeTab === 'goods'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <span>📦</span>
            <span>Donate Goods</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: DONATE MONEY */}
      {/* ========================================================================= */}
      {activeTab === 'money' && (
        <div className="space-y-8">
          {/* Main Campaign Progress Bar Strip matching screenshot */}
          <div className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-black text-[#004d34]">
                  ৳{campaign.totalRaised.toLocaleString()}
                </span>
                <span className="text-xs sm:text-sm font-medium text-gray-500">
                  raised of ৳{campaign.campaignGoal.toLocaleString()} goal
                </span>
              </div>
              <span className="text-xs font-semibold text-gray-600">
                {campaign.totalDonors} donors contributed
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
              <div
                className="bg-[#10b981] h-3 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <p className="text-[11px] text-gray-400">
              Campaign: <strong className="text-gray-600">{campaign.title}</strong>
            </p>
          </div>

          {/* Two-Column Form & Stats Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Make a donation form */}
            <div className="lg:col-span-7 bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Make a donation</h2>

              <form onSubmit={handleDonateMoney} className="space-y-5">
                {/* Amount Selection */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">Amount (BDT)</label>
                  <div className="grid grid-cols-4 gap-2 mb-2.5">
                    {DONATE_AMOUNTS.map((amt) => {
                      const isSelected = selectedAmount === amt && !customAmount;
                      return (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => {
                            setSelectedAmount(amt);
                            setCustomAmount('');
                          }}
                          className={`py-2.5 px-3 rounded-xl text-xs font-bold transition border ${
                            isSelected
                              ? 'bg-[#111827] text-white border-[#111827] shadow-xs'
                              : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          ৳{amt.toLocaleString()}
                        </button>
                      );
                    })}
                  </div>

                  <input
                    type="number"
                    min="10"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value);
                      setSelectedAmount(0);
                    }}
                    placeholder="Or enter custom amount"
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003d29]"
                  />
                </div>

                {/* Donate Towards */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Donate towards</label>
                  <select
                    value={focusArea}
                    onChange={(e) => setFocusArea(e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#003d29]"
                  >
                    {FOCUS_AREAS.map((fa) => (
                      <option key={fa} value={fa}>
                        {fa}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Full name</label>
                    <input
                      type="text"
                      required
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003d29]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Email (for receipt)</label>
                    <input
                      type="email"
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003d29]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Phone number</label>
                  <input
                    type="text"
                    required
                    value={donorPhone}
                    onChange={(e) => setDonorPhone(e.target.value)}
                    placeholder="+8801XXXXXXXXX"
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003d29]"
                  />
                </div>

                {/* Payment Method Pills matching screenshot */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Payment method</label>
                  <div className="grid grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('bKash')}
                      className={`py-2.5 rounded-xl text-xs font-bold transition border flex items-center justify-center gap-1.5 ${
                        paymentMethod === 'bKash'
                          ? 'bg-[#111827] text-white border-[#111827]'
                          : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <span>bKash</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('Nagad')}
                      className={`py-2.5 rounded-xl text-xs font-bold transition border flex items-center justify-center gap-1.5 ${
                        paymentMethod === 'Nagad'
                          ? 'bg-[#111827] text-white border-[#111827]'
                          : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <span>Nagad</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('Card')}
                      className={`py-2.5 rounded-xl text-xs font-bold transition border flex items-center justify-center gap-1.5 ${
                        paymentMethod === 'Card'
                          ? 'bg-[#111827] text-white border-[#111827]'
                          : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <span>Card</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Message (optional)</label>
                  <textarea
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Leave a note of support..."
                    className="w-full px-3.5 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003d29] resize-none"
                  />
                </div>

                <label className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isAnonymous}
                    onChange={(e) => setIsAnonymous(e.target.checked)}
                    className="rounded text-[#003d29] focus:ring-[#003d29]"
                  />
                  <span>Donate anonymously (your name won&apos;t be shown publicly, but is kept on your receipt)</span>
                </label>

                <button
                  type="submit"
                  disabled={submittingMoney}
                  className="w-full py-3.5 px-4 bg-[#10b981] hover:bg-[#059669] text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 shadow-sm transition active:scale-[0.99] disabled:opacity-50"
                >
                  <Heart className="w-4 h-4 fill-white" />
                  {submittingMoney ? 'Processing Donation...' : 'Donate now'}
                </button>
              </form>
            </div>

            {/* Right Column: Focus Areas & Recent Supporters */}
            <div className="lg:col-span-5 space-y-6">
              {/* Choose a Focus Area Box matching screenshot */}
              <div className="bg-white border border-gray-200/90 rounded-2xl p-6 shadow-xs space-y-4">
                <h3 className="text-base font-bold text-gray-900">Choose a focus area</h3>

                <div className="space-y-3">
                  {campaign.focusAreas.map((fa) => {
                    const percent = Math.min(100, Math.round((fa.raised / fa.goal) * 100));
                    return (
                      <div
                        key={fa.name}
                        onClick={() => setFocusArea(fa.name)}
                        className={`p-3.5 rounded-xl border cursor-pointer transition ${
                          focusArea === fa.name
                            ? 'border-blue-600 bg-blue-50/20'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span className="font-bold text-gray-900">{fa.name}</span>
                          <span className="font-bold text-gray-600">{percent}%</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden mb-1.5">
                          <div className={`${fa.color} h-2 rounded-full`} style={{ width: `${percent}%` }} />
                        </div>
                        <p className="text-[11px] text-gray-500">
                          ৳{fa.raised.toLocaleString()} raised of ৳{fa.goal.toLocaleString()} goal
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Recent Supporters List matching screenshot */}
              <div className="bg-white border border-gray-200/90 rounded-2xl p-6 shadow-xs space-y-4">
                <h3 className="text-base font-bold text-gray-900">Recent supporters</h3>

                <div className="space-y-3 max-h-72 overflow-y-auto pr-1 divide-y divide-gray-100">
                  {donations.map((d) => (
                    <div key={d.id} className="pt-3 first:pt-0 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gray-900 text-white font-bold text-xs flex items-center justify-center shrink-0">
                          {(d.isAnonymous ? 'A' : d.donorName).charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-gray-900">
                            {d.isAnonymous ? 'Anonymous' : d.donorName}{' '}
                            <span className="font-normal text-gray-500">donated ৳{d.amount.toLocaleString()}</span>
                          </p>
                          <span className="text-[11px] text-gray-400">
                            {new Date(d.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section: Donation Transparency — Where Your Money Went (Public Ledger) */}
          <div className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-gray-900">
                    Donation transparency — where your money went
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                    Public ledger
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Every fund is tracked to an actual purchase and destination. This ledger is visible to all donors.
                </p>
              </div>
            </div>

            {/* Ledger Table matching user screenshot */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500 font-bold uppercase tracking-wider text-[10px]">
                    <th className="py-3 px-4">Fund</th>
                    <th className="py-3 px-4">Item Purchased</th>
                    <th className="py-3 px-4">Delivered To</th>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-normal text-gray-800">
                  {ledger.map((entry) => (
                    <tr key={entry.id} className="hover:bg-gray-50/60 transition">
                      <td className="py-3.5 px-4 font-semibold text-gray-900">{entry.fund}</td>
                      <td className="py-3.5 px-4">{entry.itemPurchased}</td>
                      <td className="py-3.5 px-4 text-gray-600">{entry.deliveredTo}</td>
                      <td className="py-3.5 px-4 font-mono text-gray-500">{entry.date}</td>
                      <td className="py-3.5 px-4 text-right font-bold text-[#059669]">
                        ৳{entry.amount.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: DONATE GOODS (Matches User Screenshot 5) */}
      {/* ========================================================================= */}
      {activeTab === 'goods' && (
        <div className="space-y-8">
          {/* Goods Stat Counters matching screenshot */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border-l-4 border-l-gray-900 border border-gray-200/80 rounded-2xl p-5 shadow-xs">
              <span className="text-3xl font-black text-gray-900 block">{inKindStats.totalPledges}</span>
              <span className="text-xs font-semibold text-gray-500 block mt-1">Total pledges</span>
            </div>
            <div className="bg-white border-l-4 border-l-blue-600 border border-gray-200/80 rounded-2xl p-5 shadow-xs">
              <span className="text-3xl font-black text-blue-600 block">{inKindStats.categoriesCovered}</span>
              <span className="text-xs font-semibold text-gray-500 block mt-1">Categories covered</span>
            </div>
            <div className="bg-white border-l-4 border-l-emerald-600 border border-gray-200/80 rounded-2xl p-5 shadow-xs">
              <span className="text-3xl font-black text-emerald-600 block">{inKindStats.received}</span>
              <span className="text-xs font-semibold text-gray-500 block mt-1">Received</span>
            </div>
            <div className="bg-white border-l-4 border-l-amber-500 border border-gray-200/80 rounded-2xl p-5 shadow-xs">
              <span className="text-3xl font-black text-amber-600 block">{inKindStats.awaiting}</span>
              <span className="text-xs font-semibold text-gray-500 block mt-1">Awaiting pickup/drop-off</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Donate goods in-kind form matching screenshot */}
            <div className="lg:col-span-7 bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900">Donate goods in-kind</h2>
              <p className="text-xs text-gray-500 mt-1 mb-5">
                Pledge food, medicine, tents/shelter material, or other goods. A coordinator will confirm pickup or drop-off.
              </p>

              {inKindSuccess && (
                <div className="mb-5 p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  Your in-kind pledge has been recorded! Our district logistics coordinator will reach out.
                </div>
              )}

              <form onSubmit={handlePledgeInKind} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Category</label>
                  <select
                    value={inKindCategory}
                    onChange={(e) => setInKindCategory(e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#003d29]"
                  >
                    {IN_KIND_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-12 gap-3">
                  <div className="col-span-8">
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Item description</label>
                    <input
                      type="text"
                      required
                      value={inKindDescription}
                      onChange={(e) => setInKindDescription(e.target.value)}
                      placeholder="e.g. Rice, 25kg bags"
                      className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003d29]"
                    />
                  </div>
                  <div className="col-span-4">
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Quantity</label>
                    <input
                      type="number"
                      min="1"
                      value={inKindQuantity}
                      onChange={(e) => setInKindQuantity(e.target.value)}
                      placeholder="e.g. 50"
                      className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003d29]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Your name</label>
                    <input
                      type="text"
                      required
                      value={inKindName}
                      onChange={(e) => setInKindName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003d29]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Contact number</label>
                    <input
                      type="text"
                      required
                      value={inKindContact}
                      onChange={(e) => setInKindContact(e.target.value)}
                      placeholder="+8801XXXXXXXXX"
                      className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#003d29]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">District</label>
                    <select
                      value={inKindDistrict}
                      onChange={(e) => setInKindDistrict(e.target.value)}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#003d29]"
                    >
                      {BANGLADESH_DISTRICTS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">Handover method</label>
                    <select
                      value={inKindHandover}
                      onChange={(e) => setInKindHandover(e.target.value as any)}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#003d29]"
                    >
                      <option value="I can drop it off">I can drop it off</option>
                      <option value="Please arrange pickup">Please arrange pickup</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submittingInKind}
                  className="w-full mt-2 py-3 px-4 bg-[#10b981] hover:bg-[#059669] text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2 shadow-sm transition active:scale-[0.99] disabled:opacity-50"
                >
                  <Package className="w-4 h-4" />
                  {submittingInKind ? 'Pledging...' : '📦 Pledge donation'}
                </button>
              </form>
            </div>

            {/* Right Column: Recent in-kind donations list */}
            <div className="lg:col-span-5 bg-white border border-gray-200/90 rounded-2xl p-6 shadow-xs space-y-4">
              <h3 className="text-base font-bold text-gray-900">Recent in-kind donations</h3>

              <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                {inKindPledges.map((pledge) => (
                  <div
                    key={pledge.id}
                    className="p-4 rounded-xl border border-gray-200/90 space-y-2 hover:border-gray-300 transition"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">
                          {pledge.category === 'Food'
                            ? '🍚'
                            : pledge.category === 'Medicine'
                            ? '💊'
                            : pledge.category.includes('Tents')
                            ? '⛺'
                            : '💧'}
                        </span>
                        <h4 className="text-sm font-bold text-gray-900">{pledge.itemDescription}</h4>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          pledge.status === 'Received'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {pledge.status}
                      </span>
                    </div>

                    <p className="text-xs text-gray-500">
                      {pledge.quantity} {pledge.unit} · {pledge.category} · {pledge.district}
                    </p>

                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-400">
                      <span>
                        {pledge.id} · {pledge.donorName} · {pledge.handoverMethod}
                      </span>
                      <span>
                        {new Date(pledge.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: '2-digit',
                          day: '2-digit'
                        })}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Instant Digital Donation Receipt Modal (Extra Feature) */}
      {receiptModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-gray-100 animate-in fade-in zoom-in duration-200 space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>

            <div className="text-center space-y-1">
              <span className="text-[10px] font-bold tracking-wider text-emerald-700 uppercase bg-emerald-50 px-2.5 py-0.5 rounded-full">
                Official Tax-Exempt Receipt
              </span>
              <h3 className="text-xl font-black text-gray-900">Donation Confirmed</h3>
              <p className="text-xs text-gray-500">
                Receipt #{receiptModal.receiptNumber} &bull; ResQ Disaster Fund
              </p>
            </div>

            <div className="p-4 bg-gray-50 rounded-2xl space-y-2 text-xs border border-gray-200/80">
              <div className="flex justify-between">
                <span className="text-gray-500">Amount Paid:</span>
                <span className="font-extrabold text-emerald-700 text-sm">
                  ৳{receiptModal.amount.toLocaleString()} BDT
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Designation:</span>
                <span className="font-semibold text-gray-800">{receiptModal.focusArea}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Donor Name:</span>
                <span className="font-semibold text-gray-800">
                  {receiptModal.isAnonymous ? 'Anonymous' : receiptModal.donorName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Transaction ID:</span>
                <span className="font-mono text-gray-700">{receiptModal.transactionId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Payment Channel:</span>
                <span className="font-semibold text-gray-800">{receiptModal.paymentMethod}</span>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 py-2.5 px-4 bg-[#527563] hover:bg-[#436152] text-white rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                Print / Save Receipt
              </button>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `Last Hope Relief Donation Receipt\nAmount: BDT ${receiptModal.amount.toLocaleString()}\nFund: ${receiptModal.focusArea}\nTXN ID: ${receiptModal.transactionId}\nVerify on https://last-hope-bd.vercel.app/donate`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 bg-[#EBF3ED] hover:bg-[#DCEBDF] text-[#2F5B3E] border border-[#CBE0D1] rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                Share
              </a>
              <button
                type="button"
                onClick={() => setReceiptModal(null)}
                className="py-2.5 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold text-xs transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
