export interface PaymentFormProps {
  payment?: any;
  onSave: (data: any) => Promise<any>;
  onCancel: () => void;
  loading?: boolean;
}
