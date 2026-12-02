import api from '../services/api';

/**
 * Returns the current local month formatted as YYYY-MM.
 */
export const getCurrentMonthValue = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
};

const extractFilename = (contentDisposition, fallback) => {
  if (!contentDisposition) return fallback;
  const match = contentDisposition.match(/filename="?([^";]+)"?/i);
  return match?.[1] || fallback;
};

/**
 * Downloads a monthly PDF report from the given API endpoint and triggers a browser file save.
 */
export const downloadMonthlyPdf = async ({ endpoint, month, fallbackFilename }) => {
  try {
    const response = await api.get(endpoint, {
      params: month ? { month } : undefined,
      responseType: 'blob',
    });

    const filename = extractFilename(
      response.headers?.['content-disposition'],
      fallbackFilename
    );

    const url = window.URL.createObjectURL(
      new Blob([response.data], { type: 'application/pdf' })
    );
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    link.parentNode.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (err) {
    // Parse JSON error messages wrapped inside Axios blob responses
    if (err?.response?.data instanceof Blob) {
      try {
        const text = await err.response.data.text();
        const parsed = JSON.parse(text);
        if (parsed?.message) {
          throw new Error(parsed.message);
        }
      } catch (parseErr) {
        if (parseErr instanceof Error && !(parseErr instanceof SyntaxError)) {
          throw parseErr;
        }
      }
    }
    throw new Error(err?.message || 'Failed to download PDF. Please try again.');
  }
};
