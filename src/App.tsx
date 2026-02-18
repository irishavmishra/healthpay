import { useState, useEffect, useMemo } from 'react';
import type { ClaimData } from './types';
import PdfViewer from './components/PdfViewer';
import ClaimSummary from './components/ClaimSummary';
import PatientInfo from './components/PatientInfo';
import Bills from './components/Bills';
import AuditIssues from './components/AuditIssues';
import DocumentSegments from './components/DocumentSegments';
import { LoadingSpinner, Section, Card, InfoRow, Badge } from './components/ui';
import { XIcon } from './components/ui/Icons';
import { formatCurrency, formatDate, getStatusInfo } from './utils/format';

function useClaimData() {
  const [data, setData] = useState<ClaimData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch('/data.json');
        if (!response.ok) {
          throw new Error(`Failed to fetch data: ${response.statusText}`);
        }
        const json: ClaimData = await response.json();
        setData(json);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return { data, loading, error };
}

function App() {
  const { data: claimData, loading, error } = useClaimData();
  const [currentPage, setCurrentPage] = useState<number>(1);

  const patientDetails = useMemo(() => claimData?.edited_data.patient_summary.patient_details, [claimData]);
  const hospitalizationDetails = useMemo(() => claimData?.edited_data.patient_summary.hospitalization_details, [claimData]);
  const bills = useMemo(() => claimData?.edited_data.nme_analysis.bills ?? [], [claimData]);
  const auditAnalysis = claimData?.audit_analysis;

  const handlePageClick = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  if (loading) {
    return <LoadingSpinner message="Loading claim data..." />;
  }

  if (error) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-100">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-4">
            <XIcon className="w-6 h-6 text-red-500" />
          </div>
          <h2 className="text-base font-semibold text-slate-900 mb-1">Unable to Load Data</h2>
          <p className="text-sm text-slate-500">{error}</p>
        </div>
      </div>
    );
  }

  if (!claimData || !patientDetails || !hospitalizationDetails || !auditAnalysis) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-100">
        <p className="text-sm text-slate-400">No claim data available</p>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-slate-100">
      <header className="bg-slate-50/80 backdrop-blur-lg border-b border-slate-200 px-6 py-4 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h1 className="text-lg font-semibold text-slate-900 tracking-tight">Medical Claim Review</h1>
            <div className="h-4 w-px bg-slate-300" />
            <span className="text-sm text-slate-500 font-medium">Claim ID</span>
            <span className="text-sm text-slate-900 font-semibold">{claimData.claim_id}</span>
          </div>
          <Badge variant={getStatusInfo(claimData.status).variant}>
            {getStatusInfo(claimData.status).label}
          </Badge>
        </div>
      </header>
      <div className="flex-1 flex overflow-hidden">
        <div className="w-1/2 border-r border-slate-200 bg-slate-50">
          <PdfViewer file="/final.pdf" pageNumber={currentPage} />
        </div>

        <div className="w-1/2 overflow-y-auto">
          <div className="p-8 space-y-8">
            <Section title="Claim Overview">
              <ClaimSummary
                claimId={claimData.claim_id}
                claimType={claimData.claim_type}
                status={claimData.status}
                originalClaimedAmount={auditAnalysis.original_claimed_amount}
                trueTotalOfBills={auditAnalysis.true_total_of_bills}
                discrepancyAmount={auditAnalysis.discrepancy_amount}
                discrepancyReason={auditAnalysis.discrepancy_reason}
              />
            </Section>

            <Section title="Patient Details">
              <PatientInfo
                patientName={patientDetails.patient_name}
                patientDob={patientDetails.patient_dob}
                patientAge={typeof patientDetails.patient_age === 'string' ? parseInt(patientDetails.patient_age) || 0 : patientDetails.patient_age}
                patientPolicyNo={patientDetails.patient_policy_no}
                patientMobile={patientDetails.patient_mobile}
                patientEmail={patientDetails.patient_email}
                bankAccountNo={patientDetails.patient_bank_account_no}
                bankName={patientDetails.patient_bank_name}
                bankBranchName={patientDetails.patient_bank_branch_name}
                bankAccountType={patientDetails.patient_bank_account_type}
                bankIfscCode={patientDetails.patient_bank_ifsc_code}
              />
            </Section>

            <Section title="Hospitalization">
              <Card className="p-4">
                <div className="grid grid-cols-2 gap-4">
                  <InfoRow label="Date of Admission" value={formatDate(hospitalizationDetails.doa)} />
                  <InfoRow label="Date of Discharge" value={formatDate(hospitalizationDetails.dod)} />
                  <InfoRow label="Length of Stay" value={`${hospitalizationDetails['estimated_days/los'] ?? '-'} days`} />
                  <InfoRow label="Nature of Treatment" value={hospitalizationDetails.nature_of_treatment} />
                  <InfoRow label="Diagnosis" value={hospitalizationDetails.provisional_final_diagnosis} />
                  <InfoRow label="Treating Doctor" value={hospitalizationDetails.treating_doctor_name} />
                  <InfoRow label="Sum Insured" value={formatCurrency(hospitalizationDetails.sum_insured)} />
                  <InfoRow label="Patient Paid Amount" value={formatCurrency(hospitalizationDetails.patient_paid_amount)} />
                </div>
              </Card>
            </Section>

            <Section title="Document Navigation">
              <DocumentSegments
                segments={claimData.segments.aggregated_segments}
                onPageClick={handlePageClick}
              />
            </Section>

            <Section title="Bills">
              <Bills bills={bills} onPageClick={handlePageClick} />
            </Section>

            <Section title="Audit Analysis">
              <AuditIssues
                medicalLegibility={auditAnalysis.medical_legibility}
                policyViolations={auditAnalysis.policy_violations}
                icdCodes={auditAnalysis.icd_codes}
                medicalLegibilityIssuesCount={auditAnalysis.medical_legibility_issues}
                policyViolationsCount={auditAnalysis.policy_violations_count}
              />
            </Section>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
