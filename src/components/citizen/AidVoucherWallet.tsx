'use client';

import React, { useState } from 'react';
import {
  Package,
  QrCode,
  DollarSign,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Building2,
  Calendar,
  AlertCircle,
  Copy,
  Check,
  Smartphone,
  Sparkles
} from 'lucide-react';
import { ReliefAidVoucher, CashAidDisbursement } from '@/types';

interface AidVoucherWalletProps {
  vouchers: ReliefAidVoucher[];
  cashAid: CashAidDisbursement[];
  userName?: string;
  userPhone?: string;
}

export const AidVoucherWallet: React.FC<AidVoucherWalletProps> = ({
  vouchers,
  cashAid,
  userName = 'Citizen User',
  userPhone = '+880 1700-000001'
}) => {
  const [activeTab, setActiveTab] = useState<'voucher' | 'cash'>('voucher');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 3000);
  };

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-soft p-6 sm:p-7 space-y-6">
      
      {/* Header with Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
            <Package className="w-6 h-6 text-teal-600" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-gray-900">
              Relief Voucher &amp; Cash Aid Wallet
            </h3>
            <p className="text-xs text-gray-500">
              Personal aid passes &bull; Fast-track redemption at distribution centers &amp; mobile banking
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl text-xs font-bold">
          <button
            onClick={() => setActiveTab('voucher')}
            className={`px-3 py-1.5 rounded-lg transition flex items-center gap-1.5 ${
              activeTab === 'voucher'
                ? 'bg-kutir-green text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>Relief QR Passes ({vouchers.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('cash')}
            className={`px-3 py-1.5 rounded-lg transition flex items-center gap-1.5 ${
              activeTab === 'cash'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Cash Aid Grants ({cashAid.length})</span>
          </button>
        </div>
      </div>

      {/* Content Tabs */}
      {activeTab === 'voucher' ? (
        <div className="space-y-4">
          {vouchers.length === 0 ? (
            <div className="p-8 text-center bg-gray-50 rounded-2xl border border-dashed border-gray-200">
              <p className="text-xs text-gray-500">No active relief vouchers assigned to your phone number yet.</p>
            </div>
          ) : (
            vouchers.map((vch) => (
              <div
                key={vch.id}
                className="bg-gradient-to-r from-gray-900 via-kutir-charcoal to-[#002b1c] text-white rounded-3xl p-6 shadow-xl border border-kutir-mint/20 relative overflow-hidden"
              >
                {/* Visual watermark */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-2xl pointer-events-none -mr-16 -mt-16" />

                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  
                  {/* Left: Voucher details */}
                  <div className="space-y-3 max-w-xl">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-kutir-mint text-kutir-green text-[10px] font-black uppercase tracking-wider">
                        {vch.status}
                      </span>
                      <span className="text-[11px] text-gray-300 font-mono">{vch.validUntil}</span>
                    </div>

                    <div>
                      <h4 className="text-lg font-black text-white">{vch.aidPackageTitle}</h4>
                      <p className="text-xs text-gray-300 mt-0.5">
                        Authorized to: <strong>{vch.beneficiaryName}</strong> &bull; NID: {vch.beneficiaryNid}
                      </p>
                    </div>

                    {/* Allocated Items List */}
                    <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md space-y-1.5 border border-white/10">
                      <span className="text-[10px] font-bold text-kutir-mint uppercase tracking-wider block">
                        Included Emergency Rations &amp; Kits:
                      </span>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs text-gray-200">
                        {vch.itemsList.map((item, idx) => (
                          <li key={idx} className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Pickup Shelter Point */}
                    <div className="flex items-start gap-2 text-xs text-gray-300">
                      <Building2 className="w-4 h-4 text-kutir-mint shrink-0 mt-0.5" />
                      <div>
                        <strong>Pickup Distribution Point:</strong>
                        <p className="text-gray-300">{vch.pickupShelterName} ({vch.pickupAddress})</p>
                      </div>
                    </div>
                  </div>

                  {/* Right: Digital QR Representation */}
                  <div className="bg-white text-gray-950 p-5 rounded-2xl shadow-lg flex flex-col items-center justify-center shrink-0 w-full sm:w-56 space-y-3">
                    <div className="w-32 h-32 bg-gray-100 rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center relative p-2">
                      <QrCode className="w-24 h-24 text-gray-900" />
                      <span className="text-[8px] font-mono font-bold bg-white px-1.5 py-0.5 rounded shadow-xs mt-1">
                        SCAN AT COUNTER
                      </span>
                    </div>

                    <div className="text-center w-full">
                      <span className="text-[9px] text-gray-400 font-bold block uppercase">Digital Pass Code</span>
                      <span className="font-mono font-black text-xs text-kutir-green block truncate">
                        {vch.voucherCode}
                      </span>
                      <button
                        onClick={() => handleCopy(vch.voucherCode)}
                        className="mt-1.5 w-full py-1 bg-gray-100 hover:bg-gray-200 rounded-lg text-[10px] font-bold text-gray-700 flex items-center justify-center gap-1 transition"
                      >
                        {copiedCode === vch.voucherCode ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedCode === vch.voucherCode ? 'Copied' : 'Copy Code'}</span>
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        /* Cash Aid Grants Pipeline */
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {cashAid.map((csh) => {
              const isDisbursed = csh.status === 'Disbursed to Wallet';

              return (
                <div
                  key={csh.id}
                  className="p-5 rounded-3xl bg-gray-50 border border-gray-200 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase bg-gray-200 text-gray-700 px-2 py-0.5 rounded-full">
                        {csh.walletProvider} Emergency Transfer
                      </span>
                      <h4 className="text-sm font-black text-gray-900 mt-1">{csh.programName}</h4>
                      <p className="text-xs text-gray-500 font-mono">Mobile: {csh.beneficiaryPhone}</p>
                    </div>

                    <div className="text-right">
                      <span className="text-lg font-black text-kutir-green block">
                        BDT {csh.amount.toLocaleString()}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full inline-block mt-0.5 ${
                          isDisbursed
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {csh.status}
                      </span>
                    </div>
                  </div>

                  {/* Pipeline Step visualizer */}
                  <div className="space-y-1.5 pt-2 border-t border-gray-200">
                    <div className="flex items-center justify-between text-[11px] font-bold text-gray-600">
                      <span>1. Verified</span>
                      <span>2. Allocated</span>
                      <span>3. Disbursed</span>
                    </div>
                    <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                        style={{ width: isDisbursed ? '100%' : '66%' }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] pt-1 text-gray-500">
                    <span>{csh.estimatedDisbursementDate}</span>
                    {csh.transactionRef && (
                      <span className="font-mono text-gray-700 font-bold">
                        Trx: {csh.transactionRef}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
};
