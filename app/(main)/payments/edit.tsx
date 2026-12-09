import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, SafeAreaView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import PaymentForm from '@/features/payments/components/form/PaymentForm';
import { colors } from '@/lib/colors';
import type { RawPaymentDoc } from '@/features/payments/types/payment/payment';

// We don't need usePayments hook here anymore because PaymentForm handles the API call internally.
// We just need to handle the success navigation.

const PaymentEditScreen = () => {
    const router = useRouter();
    const params = useLocalSearchParams();
    const { paymentData } = params;

    const [payment, setPayment] = useState<RawPaymentDoc | null>(null);

    useEffect(() => {
        if (paymentData) {
            try {
                const parsed = JSON.parse(paymentData as string);
                setPayment(parsed);
            } catch {
                Alert.alert("Error", "Invalid payment data");
                if (router.canGoBack()) {
                    router.back();
                } else {
                    router.replace("/payments");
                }
            }
        } else {
            Alert.alert("Error", "No payment data provided");
            if (router.canGoBack()) {
                router.back();
            } else {
                router.replace("/payments");
            }
        }
    }, [paymentData, router]);

    const handleSave = async (updatedPayment: RawPaymentDoc) => {
        // PaymentForm calls this function when the save is successful internally.
        // It passes the updated payment data (thanks to our fix in usePaymentForm/PaymentForm).
        if (updatedPayment) {
            Alert.alert("Success", "Payment updated successfully", [
                {
                    text: "OK",
                    onPress: () => router.replace({
                        pathname: "/payments/preview",
                        params: {
                            id: String(updatedPayment.id),
                            paymentData: JSON.stringify(updatedPayment)
                        }
                    })
                }
            ]);
        }
        return { success: true };
    };

    if (!payment) {
        return (
            <SafeAreaView className="flex-1 bg-white justify-center items-center">
                <ActivityIndicator size="large" color={colors.blue[600]} />
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-white">
            <PaymentForm
                payment={payment}
                onSave={handleSave}
                onCancel={() => {
                    if (router.canGoBack()) {
                        router.back();
                    } else {
                        router.replace("/payments");
                    }
                }}
            />
        </SafeAreaView>
    );
};

export default PaymentEditScreen;
