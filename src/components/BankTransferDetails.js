import CopyNumberButton from './CopyNumberButton';
import { BANK_ACCOUNT } from '../data/paymentConfig';
import { formatPrice } from '../utils/formatPrice';
import meezanLogo from '../assets/meezan-bank-logo.png';

const DetailRow = ({ label, value, mono = false, copyValue, copyLabel }) => (
  <div>
    <p className="text-sm text-lumora-muted">{label}</p>
    <p className={`text-lumora-cream font-medium mt-0.5 ${mono ? 'font-mono text-base tracking-wide' : ''}`}>
      {value}
    </p>
    {copyValue && (
      <div className="mt-3">
        <CopyNumberButton value={copyValue} label={copyLabel} />
      </div>
    )}
  </div>
);

const BankTransferDetails = ({ total, paymentConfirmed, onConfirmChange, confirmError, confirmText }) => (
  <div className="mt-8 space-y-6 animate-in fade-in duration-500">
    <div>
      <h3 className="font-serif text-lg text-lumora-cream mb-2">Pay via Bank Transfer</h3>
      <p className="text-sm text-lumora-muted mb-6">
        Transfer{' '}
        <span className="text-lumora-gold font-medium">{formatPrice(total)}</span> to the account below,
        then send your payment screenshot on WhatsApp.
      </p>

      <div className="p-5 rounded-xl border border-lumora-cream/10 bg-lumora-dark/40 space-y-5">
        <div className="flex items-center gap-4 pb-2 border-b border-lumora-cream/10">
          <img
            src={meezanLogo}
            alt="Meezan Bank Limited"
            className="h-12 w-auto object-contain rounded-md"
          />
          <p className="font-serif text-lg text-lumora-cream">{BANK_ACCOUNT.bankName}</p>
        </div>
        <DetailRow label="Account Title" value={BANK_ACCOUNT.accountName} />
        <DetailRow
          label="Account Number"
          value={BANK_ACCOUNT.accountNumber}
          mono
          copyValue={BANK_ACCOUNT.accountNumber}
          copyLabel="Copy Account Number"
        />
        <DetailRow
          label="IBAN"
          value={BANK_ACCOUNT.iban}
          mono
          copyValue={BANK_ACCOUNT.iban}
          copyLabel="Copy IBAN"
        />
      </div>
    </div>

    <div className="p-5 rounded-xl border border-amber-500/25 bg-amber-500/5">
      <p className="text-sm text-lumora-cream leading-relaxed">
        <span className="font-semibold text-amber-300">Important:</span> Your order stays under{' '}
        <span className="text-amber-300 font-medium">Pending Verification</span> until we confirm your
        transfer. After paying, send your screenshot on WhatsApp with your order number.
      </p>
    </div>

    <label className="flex items-start gap-3 cursor-pointer group">
      <input
        type="checkbox"
        checked={paymentConfirmed}
        onChange={onConfirmChange}
        className="mt-1 accent-lumora-gold shrink-0"
      />
      <span className="text-sm text-lumora-muted group-hover:text-lumora-cream/80 transition-colors leading-relaxed">
        <span className="font-semibold text-lumora-cream">{confirmText}</span>
      </span>
    </label>
    {confirmError && <p className="text-red-400 text-xs">{confirmError}</p>}
  </div>
);

export default BankTransferDetails;
