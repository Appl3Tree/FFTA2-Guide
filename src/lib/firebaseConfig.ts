function configuredValue(value: string | undefined): string | undefined {
    const trimmed = value?.trim();
    // The sample auth domain and storage bucket use dotted placeholders.
    if (!trimmed || /^replace-me(?:\.|$)/i.test(trimmed)) return undefined;
    return trimmed;
}

const env = import.meta.env;
const measurementId = configuredValue(env.VITE_FIREBASE_MEASUREMENT_ID);
export const GUIDE_SLUG = configuredValue(env.VITE_GUIDE_SLUG) ?? "ffta2";

export const firebaseConfig = {
    apiKey: configuredValue(env.VITE_FIREBASE_API_KEY),
    authDomain: configuredValue(env.VITE_FIREBASE_AUTH_DOMAIN),
    projectId: configuredValue(env.VITE_FIREBASE_PROJECT_ID),
    storageBucket: configuredValue(env.VITE_FIREBASE_STORAGE_BUCKET),
    messagingSenderId: configuredValue(env.VITE_FIREBASE_MESSAGING_SENDER_ID),
    appId: configuredValue(env.VITE_FIREBASE_APP_ID),
    ...(measurementId ? { measurementId } : {}),
};

export const firebaseEnabled =
    Boolean(firebaseConfig.apiKey) &&
    Boolean(firebaseConfig.authDomain) &&
    Boolean(firebaseConfig.projectId) &&
    Boolean(firebaseConfig.appId) &&
    /^[a-z0-9-]+$/.test(GUIDE_SLUG);
