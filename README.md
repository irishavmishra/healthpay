# Medical Claim Review Dashboard

A React-based dashboard for reviewing medical claims, displaying PDF documents side-by-side with extracted claim data.

> **Note to HR:** The sample data intentionally contains a discrepancy where `status: "NO_CAMOUNT"` (indicating no claimed amount was extracted from the form) coexists with `original_claimed_amount: 450.0`. This demonstrates the system's ability to detect and flag parsing inconsistencies - the claim form didn't have a clear claimed amount field, but the audit analysis extracted $450.00 anyway, creating a data quality issue that reviewers can identify.

## Features

- **Split-screen Layout**: PDF viewer on the left, claim data on the right
- **Claim Summary**: Displays claim ID, type, status, and discrepancy information
- **Patient Information**: Shows patient details, contact info, and bank details
- **Hospitalization Details**: Date of admission, discharge, diagnosis, treating doctor
- **Bills Display**: Lists all bills with itemized charges, highlighting NME (Non-Medical Expenses) in red
- **Audit Issues**: Shows medical legibility flags, policy violations, and extracted ICD codes
- **Document Navigation**: Clickable page numbers to jump to specific PDF pages
- **PDF Controls**: 
  - Navigation with Previous/Next buttons
  - Direct page input for quick navigation
  - Zoom controls (50% - 300%)
  - Keyboard navigation (Arrow keys for page navigation)

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- react-pdf

## Prerequisites

- Node.js 18+ 
- npm or yarn

## Setup Steps

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
frontend/
├── public/
│   ├── data.json              # Claim data
│   └── final.pdf              # Claim document
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── index.tsx      # Shared UI components (Card, Badge, Section, etc.)
│   │   │   └── Icons.tsx      # Reusable icon components
│   │   ├── PdfViewer.tsx      # PDF viewer with navigation
│   │   ├── ClaimSummary.tsx   # Claim summary card
│   │   ├── PatientInfo.tsx    # Patient information card
│   │   ├── Bills.tsx          # Bills list with NME highlighting
│   │   ├── AuditIssues.tsx    # Audit issues panel
│   │   └── DocumentSegments.tsx # Document navigation
│   ├── types/
│   │   └── index.ts           # TypeScript interfaces
│   ├── utils/
│   │   └── format.ts          # Formatting utilities (currency, date, phone)
│   ├── App.tsx                # Main dashboard layout
│   ├── main.tsx               # Entry point
│   └── index.css              # Tailwind CSS imports
├── package.json
├── vite.config.ts
└── README.md
```

## Architecture

### Shared Utilities (`src/utils/format.ts`)
- `formatCurrency()` - Formats numbers as INR currency
- `formatDate()` - Formats date strings to readable format
- `formatPhoneNumber()` - Formats phone numbers
- `getStatusColor()` - Returns Tailwind classes for status badges

### Shared UI Components (`src/components/ui/`)
- `Card` - Reusable card container
- `Badge` - Status badges with variants (success, warning, error, info)
- `Section` - Section wrapper with title
- `InfoRow` - Label-value row display
- `StatusIcon` - Checkmark/X icon for boolean states
- `LoadingSpinner` - Loading state component

### Custom Hooks
- `useClaimData()` - Fetches and manages claim data state

## Data Structure

The dashboard expects a `data.json` file with the following structure:

- `claim_id`, `claim_type`, `status`: Basic claim information
- `edited_data.nme_analysis.bills`: Array of bills with items
- `edited_data.patient_summary`: Patient and hospitalization details
- `audit_analysis`: Audit findings including discrepancies, policy violations
- `segments.aggregated_segments`: Document page mappings

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Keyboard Shortcuts

- `←` (Left Arrow) - Previous page
- `→` (Right Arrow) - Next page

## Notes

- NME (Non-Medical Expenses) items are highlighted in red in the bills table
- Click on page numbers to navigate to specific pages in the PDF
- Type a page number in the input field and press Enter for direct navigation
- The dashboard handles loading and error states gracefully
