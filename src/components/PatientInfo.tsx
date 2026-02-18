import { formatDate, formatPhoneNumber } from '../utils/format';
import { Card } from './ui';

interface PatientInfoProps {
  patientName: string;
  patientDob: string;
  patientAge: number;
  patientPolicyNo: string;
  patientMobile: string;
  patientEmail: string;
  bankAccountNo: string;
  bankName: string;
  bankBranchName: string;
  bankAccountType: string;
  bankIfscCode: string;
}

function InfoGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-3">
      {children}
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-xs text-slate-400 font-medium">{label}</span>
      <span className="text-sm text-slate-900">{value || '-'}</span>
    </div>
  );
}

function SectionDivider() {
  return <div className="border-t border-slate-200 my-4" />;
}

export default function PatientInfo({
  patientName,
  patientDob,
  patientAge,
  patientPolicyNo,
  patientMobile,
  patientEmail,
  bankAccountNo,
  bankName,
  bankBranchName,
  bankAccountType,
  bankIfscCode,
}: PatientInfoProps) {
  return (
    <Card className="p-5">
      <InfoGrid>
        <InfoItem label="Full Name" value={patientName} />
        <InfoItem label="Policy Number" value={patientPolicyNo} />
        <InfoItem label="Date of Birth" value={formatDate(patientDob)} />
        <InfoItem label="Age" value={`${patientAge} years`} />
      </InfoGrid>
      
      <SectionDivider />
      
      <div className="flex items-center gap-4">
        <div className="flex flex-col gap-0.5 flex-1">
          <span className="text-xs text-slate-400 font-medium">Mobile</span>
          <span className="text-sm text-slate-900">{formatPhoneNumber(patientMobile)}</span>
        </div>
        <div className="flex flex-col gap-0.5 flex-1">
          <span className="text-xs text-slate-400 font-medium">Email</span>
          <span className="text-sm text-slate-900">{patientEmail}</span>
        </div>
      </div>
      
      <SectionDivider />
      
      <InfoGrid>
        <InfoItem label="Bank Name" value={bankName} />
        <InfoItem label="Account Number" value={bankAccountNo} />
        <InfoItem label="Branch" value={bankBranchName} />
        <InfoItem label="Account Type" value={bankAccountType} />
        <InfoItem label="IFSC Code" value={bankIfscCode} />
      </InfoGrid>
    </Card>
  );
}
