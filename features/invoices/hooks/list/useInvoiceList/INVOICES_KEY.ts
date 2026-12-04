// One shared SWR key: every hook/component that lists invoices (the dashboard
// alone uses it six times) shares a single cached request.
const INVOICES_KEY = '/api/invoices';

export default INVOICES_KEY;
