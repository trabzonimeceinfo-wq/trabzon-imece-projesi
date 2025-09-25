import { storage } from "../firebase";
// FIX: Removed v9 imports; using v8 namespaced syntax from storage object.

/**
 * Uploads a file to a specified path in Firebase Storage and returns the download URL.
 * @param file The file object to upload.
 * @param path The path in Firebase Storage where the file should be saved (e.g., 'profile_images').
 * @returns A promise that resolves with the public URL of the uploaded file.
 */
export const uploadFile = async (file: File, path: string): Promise<string> => {
  if (!file) {
    throw new Error("No file provided for upload.");
  }
  
  const fileName = `${path}/${Date.now()}_${file.name}`;
  // FIX: Use v8 namespaced syntax for storage reference and upload.
  const storageRef = storage.ref(fileName);

  try {
    const snapshot = await storageRef.put(file);
    const downloadURL = await snapshot.ref.getDownloadURL();
    return downloadURL;
  } catch (error) {
    console.error("Error uploading file:", error);
    throw new Error("File upload failed.");
  }
};