declare global {
  interface Window {
    AndroidDownloader?: {
      saveBase64File: (base64Data: string, mimeType: string, filename: string) => void;
    };
  }
}

export function downloadBlobFile(blob: Blob, filename: string): void {
  if (typeof window !== 'undefined' && window.AndroidDownloader?.saveBase64File) {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      if (base64 && window.AndroidDownloader) {
        window.AndroidDownloader.saveBase64File(
          base64,
          blob.type || 'application/octet-stream',
          filename
        );
      }
    };
    reader.readAsDataURL(blob);
    return;
  }

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
