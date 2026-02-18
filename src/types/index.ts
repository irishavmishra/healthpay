export interface PageRange {
  start: number;
  end: number;
}

export interface DocumentSegment {
  page_ranges: PageRange[];
}

export interface AggregatedSegments {
  claim_forms: DocumentSegment;
  cheque_or_bank_details: DocumentSegment;
  identity_document: DocumentSegment;
  discharge_summary: DocumentSegment;
  prescription: DocumentSegment;
  investigation_report: DocumentSegment;
  itemized_bill: DocumentSegment;
  other: DocumentSegment;
  consolidated_bill: DocumentSegment;
}

export interface FacilityDetails {
  name: string;
}

export interface BillInfo {
  bill_id: string;
  bill_type: string;
  bill_date: string;
  invoice_number: string;
  net_amount: number;
  total_discount: number;
  facility_details: FacilityDetails;
  page_number: number;
}

export interface BillItem {
  "s.no.": number;
  item_id: string;
  item_name: string;
  category: string;
  final_amount: number;
  is_nme: boolean;
  nme_item_name?: string;
  nme_bill_amount?: number;
  deduction_reason?: string;
}

export interface Bill {
  bill: BillInfo;
  items: BillItem[];
}

export interface NmeAnalysis {
  bills: Bill[];
}

export interface PatientDetails {
  patient_name: string;
  patient_mobile: string;
  patient_bank_account_no: string;
  patient_bank_name: string;
  patient_bank_branch_name: string;
  patient_bank_account_type: string;
  patient_bank_ifsc_code: string;
  patient_email: string;
  patient_age: number | string;
  patient_dob: string;
  patient_policy_no: string;
}

export interface HospitalizationDetails {
  doa: string;
  dod: string;
  claimed_amount: number;
  'estimated_days/los'?: number;
  patient_paid_amount: number;
  type_of_nature_of_treatment: string;
  nature_of_treatment: string;
  provisional_final_diagnosis: string;
  treating_doctor_name: string;
  treating_doctor_registration_number: string;
  claim_registered_mobile_no: string;
  claim_registered_email_id: string;
  sum_insured: number;
}

export interface ClinicalDetails {
  probable_line_of_treatment: string;
  physician_name: string;
}

export interface PatientSummary {
  patient_details: PatientDetails;
  hospitalization_details: HospitalizationDetails;
  clinical_details: ClinicalDetails;
}

export interface EditedData {
  nme_analysis: NmeAnalysis;
  patient_summary: PatientSummary;
}

export interface FlaggedItem {
  item_name: string;
  bill_id: string;
  flag_reason: string;
  recommendation: string;
}

export interface MedicalLegibility {
  prescription_bill_match: boolean;
  diagnosis_treatment_consistent: boolean;
  flagged_items: FlaggedItem[];
  summary: string;
}

export interface PolicyViolation {
  rule_name: string;
  item_name: string;
  bill_id: string;
  item_s_no: number;
  violation_details: string;
  amount_impacted: number;
  recommendation: string;
}

export interface IcdCode {
  code: string;
  description: string;
  source: string;
  type: string;
}

export interface AuditAnalysis {
  original_claimed_amount: number;
  original_total_of_bills: number;
  updated_claimed_amount: number;
  true_total_of_bills: number;
  discrepancy_amount: number;
  status: string;
  discrepancy_reason: string;
  bills_analyzed: number;
  duplicates_found: number;
  bills_with_corrections: number;
  patches_applied: number;
  medical_legibility_issues: number;
  policy_violations_count: number;
  policy_remarks: string;
  medical_legibility: MedicalLegibility;
  policy_violations: PolicyViolation[];
  icd_codes: IcdCode[];
}

export interface ValidationScores {
  bills_score: number;
  claimed_amount_score: number;
  categorization_score: number;
  amount_score: number;
  amount_difference: number;
  is_negative: boolean;
  is_diff_same_as_consol_dis: boolean;
  recalculated_amount_score: number;
  recalculated_difference: number;
  contains_handwritten_bill: boolean;
}

export interface ClaimData {
  session_id: string;
  claim_id: string;
  status: string;
  claim_type: string;
  created_at: string;
  edited_data: EditedData;
  segments: {
    aggregated_segments: AggregatedSegments;
  };
  audit_analysis: AuditAnalysis;
  validation_scores: ValidationScores;
  review_notes: string;
}