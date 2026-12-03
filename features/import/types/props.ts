import type { ImportKind } from '@/features/import/types/hooks';

export interface ImportSheetProps {
  visible: boolean;
  kind: ImportKind;
  title: string;
  onClose: () => void;
  /** Called after records were saved, to refresh the list behind the sheet. */
  onImported: () => void;
}
