import { View, Text, Pressable, ActivityIndicator, SafeAreaView } from "react-native";
import { WebView } from 'react-native-webview';
import { Ionicons } from '@expo/vector-icons';
import usePaymentPreview from "@/features/payments/hooks/usePaymentPreview";
import { colors } from '@/lib/colors';

const PaymentPreview = () => {
    const {
        payment: displayPayment,
        loading: fetching,
        paymentHTML,
        handleGeneratePDF,
        handleEdit,
        handleSendEmailContext,
        handleSave,
        isDraft,
        goBack
    } = usePaymentPreview();

    if (fetching && !displayPayment) {
        return (
            <View className="flex-1 justify-center items-center bg-white">
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    if (!displayPayment) {
        return (
            <View className="flex-1 justify-center items-center bg-white p-4">
                <Text className="text-danger text-lg">Payment not found.</Text>
                <Pressable onPress={goBack} className="mt-4 bg-gray-200 p-3 rounded-lg">
                    <Text>Go Back</Text>
                </Pressable>
            </View>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-slate-100">
            {/* Header */}
            <View className="bg-white px-4 py-3 pt-8 border-b border-slate-200 flex-row justify-between items-center shadow-sm z-10">
                <Pressable onPress={goBack}>
                    <Ionicons name="arrow-back" size={24} color={colors.black} />
                </Pressable>
                <Text className="font-bold text-lg text-ink">Payment Preview</Text>
                {isDraft ? (
                    <Pressable onPress={handleSave}>
                        <Text className="text-primary font-bold">Save</Text>
                    </Pressable>
                ) : (
                    <Pressable onPress={handleEdit} disabled={isDraft}>
                        <Text className="text-primary font-bold">Edit</Text>
                    </Pressable>
                )}
            </View>

            <View className="flex-1 bg-slate-100 relative">
                <WebView
                    originWhitelist={['*']}
                    source={{ html: paymentHTML }}
                    style={{ flex: 1, backgroundColor: 'transparent' }}
                    scalesPageToFit={true}
                    javaScriptEnabled={true}
                    domStorageEnabled={true}
                />
            </View>

            {/* Footer Actions */}
            <View className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-200 shadow-lg flex-row gap-3">
                <Pressable
                    onPress={handleGeneratePDF}
                    className="flex-1 bg-white border border-line py-3 rounded-md items-center flex-row justify-center"
                >
                    <Ionicons name="share-outline" size={20} color={colors.slate[700]} />
                    <Text className="font-bold text-slate-700 ml-2">PDF</Text>
                </Pressable>

                <Pressable
                    onPress={handleSendEmailContext}
                    className="flex-[2] py-3 rounded-xl items-center flex-row justify-center bg-primary"
                >
                    <Ionicons name="mail" size={20} color="white" />
                    <Text className="font-bold text-white ml-2">Send Receipt</Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
};

export default PaymentPreview;
