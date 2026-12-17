import { useEffect } from 'react';

export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.tejavarshith.UniSyncv1';
export const APP_NAME = 'UniSync - AI College Companion';
export const INSTAGRAM_URL = 'https://www.instagram.com/unisyncofficial/';
export const CONTACT_EMAIL = 'hello@unisyncapp.in';

export function useUsPage(title) {
  useEffect(() => {
    const prev = document.title;
    document.title = title;
    document.body.classList.add('us-mode');
    return () => {
      document.title = prev;
      document.body.classList.remove('us-mode');
    };
  }, [title]);
}

