/**
 * Image helpers for Rankers Academy
 * Handles Google Drive public file IDs with multiple CDN formats and fallback rendering
 */

export const DRIVE_IDS = {
  javedSir: '1ecMhYI6gQEv0Dm3d1M5b11qjgzhKiKF8',
  class9Glimpse: '1TYXSTxOJ4JsV32oolX3PPFcI2AVkILO4',
  logo: '1Uib2UD2uk-GJk_E56QyRUUhGXZyDm-nf',
};

export function getDriveImageUrl(fileId: string): string {
  // Google's direct CDN image rendering endpoint for shared drive files
  return `https://lh3.googleusercontent.com/d/${fileId}`;
}

export function getDriveThumbnailUrl(fileId: string, size = 1200): string {
  return `https://lh3.googleusercontent.com/d/${fileId}=w${size}`;
}

export function getDriveExportUrl(fileId: string): string {
  return `https://drive.google.com/thumbnail?id=${fileId}&sz=w1200`;
}
