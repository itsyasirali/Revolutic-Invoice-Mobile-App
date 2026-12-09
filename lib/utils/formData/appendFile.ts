type NativeFile = { uri: string; name: string; type: string };

/** Adds a picked file to a multipart form; React Native reads the uri, name and type object */
const appendFile = (form: FormData, field: string, file: NativeFile) => {
  form.append(field, file as unknown as Blob);
};

export default appendFile;
