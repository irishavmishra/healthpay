const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
});

export function formatCurrency(amount: number): string {
  return currencyFormatter.format(amount);
}

export function formatDate(dateStr: string): string {
  try {
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr;
    return date.toLocaleDateString('en-US', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
  }
  return phone;
}

export function getStatusColor(status: string): string {
  const normalizedStatus = status.toLowerCase();
  if (normalizedStatus.includes('success') || normalizedStatus.includes('approved') || normalizedStatus.includes('completed')) {
    return 'bg-green-100 text-green-800';
  }
  if (normalizedStatus.includes('pending') || normalizedStatus.includes('processing') || normalizedStatus.includes('review')) {
    return 'bg-yellow-100 text-yellow-800';
  }
  if (normalizedStatus.includes('rejected') || normalizedStatus.includes('error') || normalizedStatus.includes('failed')) {
    return 'bg-red-100 text-red-800';
  }
  return 'bg-gray-100 text-gray-800';
}

export function getStatusInfo(status: string): { label: string; description: string; variant: 'success' | 'warning' | 'error' | 'default' } {
  const statusMap: Record<string, { label: string; description: string; variant: 'success' | 'warning' | 'error' | 'default' }> = {
    'NO_CAMOUNT': { 
      label: 'No Claimed Amount', 
      description: 'The claim form does not specify a claimed amount',
      variant: 'warning' 
    },
    'UNDERCLAIMED': { 
      label: 'Underclaimed', 
      description: 'Claimed amount is less than the actual bill total',
      variant: 'warning' 
    },
    'OVERCLAIMED': { 
      label: 'Overclaimed', 
      description: 'Claimed amount exceeds the actual bill total',
      variant: 'error' 
    },
    'APPROVED': { 
      label: 'Approved', 
      description: 'Claim has been approved for processing',
      variant: 'success' 
    },
    'REJECTED': { 
      label: 'Rejected', 
      description: 'Claim has been rejected',
      variant: 'error' 
    },
    'PENDING': { 
      label: 'Pending Review', 
      description: 'Claim is awaiting review',
      variant: 'warning' 
    },
    'SUCCESS': { 
      label: 'Success', 
      description: 'Claim processed successfully',
      variant: 'success' 
    },
  };

  const upperStatus = status.toUpperCase();
  return statusMap[upperStatus] || { 
    label: status, 
    description: 'Claim status',
    variant: 'default' 
  };
}
