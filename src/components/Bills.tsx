import { formatCurrency, formatDate } from '../utils/format';
import { Card, Badge } from './ui';
import { DocumentIcon } from './ui/Icons';
import type { Bill } from '../types';

interface BillsProps {
  bills: Bill[];
  onPageClick: (pageNumber: number) => void;
}

export default function Bills({ bills, onPageClick }: BillsProps) {
  return (
    <div className="space-y-3">
      {bills.map((billData) => {
        const { bill, items } = billData;

        return (
          <Card
            key={bill.bill_id}
            className="overflow-hidden border border-slate-200/60 shadow-sm"
          >
            <div className="px-6 py-4 border-b border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[15px] font-medium text-slate-900 tracking-tight">
                      {bill.invoice_number}
                    </span>
                    <Badge variant="info">{bill.bill_type}</Badge>
                  </div>
                  <p className="text-xs text-slate-400">{bill.facility_details.name}</p>
                </div>

                <div className="flex flex-wrap items-center gap-6 text-sm">
                  <div className="text-center">
                    <p className="text-[11px] text-slate-400 uppercase tracking-wider">Date</p>
                    <p className="text-[13px] font-medium text-slate-700 mt-0.5">{formatDate(bill.bill_date)}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[11px] text-slate-400 uppercase tracking-wider">Amount</p>
                    <p className="text-lg font-semibold text-slate-900 tracking-tight tabular-nums mt-0.5">
                      {formatCurrency(bill.net_amount)}
                    </p>
                  </div>
                  {bill.total_discount > 0 && (
                    <div className="text-center">
                      <p className="text-[11px] text-slate-400 uppercase tracking-wider">Discount</p>
                      <p className="text-[13px] font-medium text-green-600 mt-0.5 tabular-nums">
                        {formatCurrency(bill.total_discount)}
                      </p>
                    </div>
                  )}
                  <button
                    onClick={() => onPageClick(bill.page_number)}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-blue-500 hover:text-blue-600 hover:bg-blue-50/50 rounded-md transition-colors cursor-pointer"
                  >
                    <DocumentIcon className="w-3.5 h-3.5" />
                    Page {bill.page_number}
                  </button>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="px-6 py-2.5 text-left text-[11px] font-medium text-slate-400 uppercase tracking-wider">S.No</th>
                    <th className="px-6 py-2.5 text-left text-[11px] font-medium text-slate-400 uppercase tracking-wider">Item</th>
                    <th className="px-6 py-2.5 text-left text-[11px] font-medium text-slate-400 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-2.5 text-right text-[11px] font-medium text-slate-400 uppercase tracking-wider">Amount</th>
                    <th className="px-6 py-2.5 text-center text-[11px] font-medium text-slate-400 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr
                      key={item.item_id}
                      className={`border-b border-slate-100 last:border-b-0 ${item.is_nme ? 'bg-red-50/30' : ''}`}
                    >
                      <td className="px-6 py-3 text-[13px] text-slate-400 tabular-nums">
                        {item["s.no."]}
                      </td>
                      <td className="px-6 py-3">
                        <div className={`text-[13px] ${item.is_nme ? 'text-slate-600' : 'text-slate-700'}`}>
                          {item.item_name}
                        </div>
                        {item.is_nme && item.nme_item_name && (
                          <div className="text-xs text-red-400/80 mt-0.5">
                            {item.nme_item_name}
                          </div>
                        )}
                        {item.is_nme && item.deduction_reason && (
                          <div className="text-xs text-red-400/70 mt-0.5">
                            {item.deduction_reason}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-3 text-[13px] text-slate-400">{item.category}</td>
                      <td className="px-6 py-3 text-right">
                        <div className={`text-[13px] font-medium tabular-nums ${item.is_nme ? 'text-slate-600' : 'text-slate-700'}`}>
                          {formatCurrency(item.final_amount)}
                        </div>
                        {item.is_nme && item.nme_bill_amount !== undefined && (
                          <div className="text-xs text-red-400/70 tabular-nums">
                            {formatCurrency(item.nme_bill_amount)}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-3 text-center">
                        {item.is_nme ? (
                          <Badge variant="error">NME</Badge>
                        ) : (
                          <Badge variant="success">Covered</Badge>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
