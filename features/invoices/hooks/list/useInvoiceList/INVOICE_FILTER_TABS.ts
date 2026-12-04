const INVOICE_FILTER_TABS = [
    { key: 'all', label: 'All' },
    { key: 'Draft', label: 'Draft' },
    { key: 'Sent', label: 'Sent' },
    { key: 'Paid', label: 'Paid' },
    { key: 'Partially Paid', label: 'Partially Paid' },
    { key: 'Overdue', label: 'Overdue' },
    { key: 'Cancelled', label: 'Cancelled' },
] as const;

export default INVOICE_FILTER_TABS;
