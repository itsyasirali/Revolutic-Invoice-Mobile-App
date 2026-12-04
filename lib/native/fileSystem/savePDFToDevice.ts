import saveFileToDevice from './saveFileToDevice';

const savePDFToDevice = (uri: string, fileName: string) => saveFileToDevice(uri, fileName, 'application/pdf');

export default savePDFToDevice;
