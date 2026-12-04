import * as FileSystem from 'expo-file-system/legacy';
import saveFileToDevice from '@/lib/native/fileSystem/saveFileToDevice';
import toCsv from './toCsv';

/** Writes the rows as a CSV (with a BOM so Excel reads UTF-8) and saves it to Download/InvoiceSmarty. */
const exportCsv = async (filename: string, rows: unknown[][]): Promise<boolean> => {
  const path = `${FileSystem.cacheDirectory}${filename}`;
  await FileSystem.writeAsStringAsync(path, '\uFEFF' + toCsv(rows), { encoding: FileSystem.EncodingType.UTF8 });
  return saveFileToDevice(path, filename, 'text/csv');
};

export default exportCsv;
