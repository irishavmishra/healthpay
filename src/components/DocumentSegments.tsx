import { Card } from './ui';
import type { AggregatedSegments, PageRange } from '../types';

interface DocumentSegmentsProps {
  segments: AggregatedSegments;
  onPageClick: (pageNumber: number) => void;
}

const documentLabels: Record<string, string> = {
  claim_forms: 'Claim Forms',
  cheque_or_bank_details: 'Bank Details',
  identity_document: 'Identity',
  discharge_summary: 'Discharge Summary',
  prescription: 'Prescription',
  investigation_report: 'Investigation',
  itemized_bill: 'Itemized Bill',
  consolidated_bill: 'Consolidated Bill',
  other: 'Other',
};

function getPages(ranges: PageRange[]): number[] {
  const pages: number[] = [];
  for (const r of ranges) {
    for (let i = r.start; i <= r.end; i++) pages.push(i);
  }
  return pages;
}

export default function DocumentSegments({ segments, onPageClick }: DocumentSegmentsProps) {
  const docs = Object.entries(segments).filter(([, d]) => d.page_ranges?.length > 0);

  if (docs.length === 0) {
    return (
      <Card className="p-5">
        <p className="text-sm text-slate-400">No document segments available</p>
      </Card>
    );
  }

  return (
    <Card className="p-5">
      <div className="space-y-3">
        {docs.map(([key, data]) => {
          const pages = getPages(data.page_ranges);
          return (
            <div key={key} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-b-0">
              <span className="text-sm text-slate-600">{documentLabels[key] || key}</span>
              <div className="flex items-center gap-1">
                {pages.map((page) => (
                  <button
                    key={page}
                    onClick={() => onPageClick(page)}
                    className="w-7 h-7 flex items-center justify-center text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-md transition-colors"
                  >
                    {page}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

export type { DocumentSegmentsProps };
