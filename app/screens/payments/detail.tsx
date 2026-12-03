import React from 'react';
import { View } from 'react-native';
import PaymentDetail from '@/features/payments/components/PaymentDetail';

export default function Detail() {
    return (
        <View style={{ flex: 1 }}>
            <PaymentDetail />
        </View>
    );
}
