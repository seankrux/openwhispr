import { UPLOAD_AUDIO_EXTENSIONS } from "../constants/uploadAudioFormats.json";

export function isSupportedUploadFile(fileName: string): boolean {
  const dot = fileName.lastIndexOf(".");
  return dot > 0 && UPLOAD_AUDIO_EXTENSIONS.includes(fileName.slice(dot + 1).toLowerCase());
}

export function isSupportedUploadFileUrl(value: string): boolean {
  try {
    const url = new URL(value);
    const fileName = url.pathname.slice(url.pathname.lastIndexOf("/") + 1);
    return url.protocol === "https:" && isSupportedUploadFile(fileName);
  } catch {
    return false;
  }
}
