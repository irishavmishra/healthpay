import { useState } from 'react';
import { formatCurrency } from '../utils/format';
import { StatusIcon } from './ui';
import { ChevronDownIcon } from './ui/Icons';
import type { MedicalLegibility, PolicyViolation, IcdCode, FlaggedItem } from '../types';

interface AuditIssuesProps {
  medicalLegibility: MedicalLegibility;
  policyViolations: PolicyViolation[];
  icdCodes: IcdCode[];
  medicalLegibilityIssuesCount: number;
  policyViolationsCount: number;
}

function CollapsibleSection({
  title,
  count,
  variant,
  children,
  defaultOpen = true,
}: {
  title: string;
  count?: number;
  variant?: 'warning' | 'error' | 'info';
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const variantStyles = {
    warning: 'bg-amber-50 text-amber-700',
    error: 'bg-red-50 text-red-700',
    info: 'bg-gray-100 text-gray-600',
  };

  return (
    <div className="border-b border-slate-100/50 last:border-b-0">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-5 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-slate-900">{title}</span>
          {count !== undefined && count > 0 && (
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${variantStyles[variant || 'info']}`}>
              {count}
            </span>
          )}
        </div>
        <ChevronDownIcon className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && <div className="px-5 pb-5">{children}</div>}
    </div>
  );
}

function FlaggedItemRow({ item }: { item: FlaggedItem }) {
  return (
    <div className="py-3">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-slate-900 truncate">{item.item_name}</p>
          <p className="text-xs text-slate-500 mt-0.5">{item.flag_reason}</p>
        </div>
        <span className="text-xs text-slate-400 font-mono shrink-0">{item.bill_id.slice(0, 8)}</span>
      </div>
      <p className="text-xs text-slate-400 mt-2">{item.recommendation}</p>
    </div>
  );
}

function ViolationRow({ violation }: { violation: PolicyViolation }) {
  return (
    <div className="py-3">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-slate-900">{violation.rule_name}</p>
          <p className="text-xs text-slate-500 mt-0.5">{violation.item_name}</p>
        </div>
        <span className="text-sm font-semibold text-slate-900 shrink-0">
          {formatCurrency(violation.amount_impacted)}
        </span>
      </div>
      <p className="text-xs text-slate-400 mt-2">{violation.violation_details}</p>
    </div>
  );
}

function IcdCodesTable({ codes }: { codes: IcdCode[] }) {
  if (codes.length === 0) {
    return <p className="text-sm text-slate-400">No ICD codes extracted</p>;
  }

  return (
    <div className="overflow-hidden">
      <table className="min-w-full">
        <thead>
          <tr className="bg-slate-50/50">
            <th className="px-4 py-2.5 text-left text-xs font-medium text-slate-500 uppercase tracking-wide">Code</th>
            <th className="px-4 py-2.5 text-left text-xs font-medium text-slate-500 uppercase tracking-wide">Description</th>
            <th className="px-4 py-2.5 text-left text-xs font-medium text-slate-500 uppercase tracking-wide">Source</th>
            <th className="px-4 py-2.5 text-left text-xs font-medium text-slate-500 uppercase tracking-wide">Type</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {codes.map((code, index) => (
            <tr key={`${code.code}-${index}`} className="hover:bg-slate-50/50 transition-colors">
              <td className="px-4 py-3 whitespace-nowrap">
                <span className="text-sm font-medium text-slate-900 font-mono">{code.code}</span>
              </td>
              <td className="px-4 py-3 text-sm text-slate-700">{code.description}</td>
              <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-500">{code.source}</td>
              <td className="px-4 py-3 whitespace-nowrap">
                <span className="text-xs text-slate-500">{code.type}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function AuditIssues({
  medicalLegibility,
  policyViolations,
  icdCodes,
  medicalLegibilityIssuesCount,
  policyViolationsCount,
}: AuditIssuesProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-50">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2.5">
            <StatusIcon status={medicalLegibility.prescription_bill_match} />
            <span className="text-xs text-slate-600">Prescription Match</span>
          </div>
          <div className="flex items-center gap-2.5">
            <StatusIcon status={medicalLegibility.diagnosis_treatment_consistent} />
            <span className="text-xs text-slate-600">Diagnosis Consistent</span>
          </div>
        </div>
      </div>

      <CollapsibleSection
        title="Flagged Items"
        count={medicalLegibilityIssuesCount}
        variant="warning"
        defaultOpen={medicalLegibilityIssuesCount > 0}
      >
        {medicalLegibility.flagged_items.length > 0 ? (
          <div className="space-y-3">
            {medicalLegibility.flagged_items.map((item, i) => (
              <FlaggedItemRow key={i} item={item} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-400">No flagged items</p>
        )}
      </CollapsibleSection>

      <CollapsibleSection
        title="Policy Violations"
        count={policyViolationsCount}
        variant="error"
        defaultOpen={policyViolations.length > 0}
      >
        {policyViolations.length > 0 ? (
          <div className="space-y-3">
            {policyViolations.map((v, i) => (
              <ViolationRow key={i} violation={v} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-400">No policy violations</p>
        )}
      </CollapsibleSection>

      <CollapsibleSection
        title="ICD Codes"
        count={icdCodes.length}
        variant="info"
        defaultOpen={icdCodes.length > 0}
      >
        <IcdCodesTable codes={icdCodes} />
      </CollapsibleSection>
    </div>
  );
}
