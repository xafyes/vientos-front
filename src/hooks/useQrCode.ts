import { useAsync } from './useAsync';

/** QR code of `url` as a data URL; the encoder is loaded only on pages that show one. */
export function useQrCode(url: string | null): string | null {
  const { data } = useAsync(async () => {
    if (!url) return null;
    const { toDataURL } = await import('qrcode');
    return toDataURL(url, { margin: 1, width: 360, color: { dark: '#21403E', light: '#FFFCF6' } });
  }, [url]);
  return data;
}
