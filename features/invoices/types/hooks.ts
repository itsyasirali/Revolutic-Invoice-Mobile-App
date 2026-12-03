export interface EmailData {
    from: string;
    to: string[];
    cc: string[];
    bcc: string[];
    subject: string;
    message: string;
    attachPDF: boolean;
}

// Invoice status colors, mirrored from the web app's Badge component
// (components/ui/Badge.tsx) so both apps show the same colors.
export interface StatusStyle {
  bg: string;
  text: string;
  border: string;
  dot: string;
}
