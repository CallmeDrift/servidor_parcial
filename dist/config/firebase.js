import admin from 'firebase-admin';
import fs from 'fs';
import path from 'path';
let initialized = false;
function initializeFirebase() {
    if (initialized) {
        return;
    }
    const base64Credentials = process.env.FIREBASE_SERVICE_ACCOUNT_BASE64;
    const credentialsPath = process.env.GOOGLE_APPLICATION_CREDENTIALS;
    if (base64Credentials) {
        const serviceAccountJson = Buffer.from(base64Credentials, 'base64').toString('utf-8');
        const serviceAccount = JSON.parse(serviceAccountJson);
        admin.initializeApp({
            credential: admin.credential.cert(serviceAccount),
        });
    }
    else if (credentialsPath && fs.existsSync(credentialsPath)) {
        const serviceAccountJson = fs.readFileSync(credentialsPath, 'utf-8');
        const serviceAccount = JSON.parse(serviceAccountJson);
        admin.initializeApp({
            credential: admin.credential.cert(serviceAccount),
        });
    }
    else {
        const localCredentialsPath = path.join(process.cwd(), 'parcial-moviles-9cf7a-firebase-adminsdk-fbsvc-e9262d399a.json');
        if (fs.existsSync(localCredentialsPath)) {
            const serviceAccountJson = fs.readFileSync(localCredentialsPath, 'utf-8');
            const serviceAccount = JSON.parse(serviceAccountJson);
            admin.initializeApp({
                credential: admin.credential.cert(serviceAccount),
            });
        }
        else {
            admin.initializeApp();
        }
    }
    initialized = true;
}
export function getMessaging() {
    initializeFirebase();
    return admin.messaging();
}
//# sourceMappingURL=firebase.js.map