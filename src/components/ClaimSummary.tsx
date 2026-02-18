import { formatCurrency, getStatusInfo } from '../utils/format';
import { Badge } from './ui';
import { AlertIcon } from './ui/Icons';

interface ClaimSummaryProps {
  claimId: string;
  claimType: string;
  status: string;
  originalClaimedAmount: number;
  trueTotalOfBills: number;
  discrepancyAmount: number;
  discrepancyReason: string;
}

export default function ClaimSummary({
  claimId,
  claimType,
  status,
  originalClaimedAmount,
  trueTotalOfBills,
  discrepancyAmount,
  discrepancyReason,
}: ClaimSummaryProps) {
  const hasDiscrepancy = discrepancyAmount > 0;

  return (
    <div className="border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
      {hasDiscrepancy && (
        <div className="px-5 py-3 bg-red-50 border-b border-red-100 flex items-start gap-2">
          <AlertIcon className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-red-700">Discrepancy Detected</p>
            <p className="text-xs text-red-600 mt-0.5">{discrepancyReason}</p>
          </div>
        </div>
      )}
      <div className="p-5">
        <div className="grid grid-cols-2 gap-x-8 gap-y-4">
          <div className="flex flex-col gap-0.5">
            <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">Claim ID</span>
            <span className="text-sm font-semibold text-gray-900">{claimId}</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">Type</span>
            <span className="text-sm text-gray-900">{claimType}</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">Claimed Amount</span>
            <span className="text-sm font-semibold text-gray-900">{formatCurrency(originalClaimedAmount)}</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">Bills Total</span>
            <span className="text-sm text-gray-900">{formatCurrency(trueTotalOfBills)}</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">Discrepancy</span>
            <span className={`text-sm font-semibold ${hasDiscrepancy ? 'text-red-600' : 'text-gray-900'}`}>
              {formatCurrency(discrepancyAmount)}
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">Status</span>
            <Badge variant={getStatusInfo(status).variant} className="mt-0.5 w-fit">{getStatusInfo(status).label}</Badge>
          </div>
        </div>
      </div>
    </div>
  );
}

export type { ClaimSummaryProps };
