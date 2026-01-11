import React from 'react';
import AppNavigation from './navigation';
import { StripeProvider } from '@stripe/stripe-react-native';
import AuthProvider from './context/AuthContext';

export default function App() {
    const PKEY =
        'pk_test_51P407aSEpBL9NtFxzegMnujgXOzumhWs3DPnA4eeEsiiI841R4tip89h2y6kUkMP2od8zpSSNdm59bfkIxhAu9zE00YOpU15P8';
    return (
        <AuthProvider>
            <StripeProvider publishableKey={PKEY}>
                <AppNavigation />
            </StripeProvider>
        </AuthProvider>
    );
}
