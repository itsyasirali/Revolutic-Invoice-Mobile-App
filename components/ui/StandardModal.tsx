import React from 'react';
import { Modal, View, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import KeyboardLift from '@/components/ui/KeyboardLift';
import { colors } from '@/lib/colors';
import type { StandardModalProps } from '@/types/components/ui';

const StandardModal: React.FC<StandardModalProps> = ({
    visible,
    onClose,
    children,
    animationType = 'slide',
    height = '94%',
}) => {
    const insets = useSafeAreaInsets();

    return (
        <Modal
            visible={visible}
            animationType={animationType}
            onRequestClose={onClose}
            statusBarTranslucent
            navigationBarTranslucent
            transparent={true}
        >
            {/* A Modal is its own window, so it needs its own keyboard provider */}
            <KeyboardProvider statusBarTranslucent navigationBarTranslucent>
                <View style={styles.overlay}>
                    {/* Independent Backdrop: tapping outside closes modal */}
                    <Pressable
                        style={StyleSheet.absoluteFill}
                        onPress={onClose}
                        accessibilityRole="button"
                        accessibilityLabel="Close modal"
                    >
                        <View style={styles.backdrop} />
                    </Pressable>

                    {/* Modal Sheet Container */}
                    <KeyboardLift style={[styles.sheet, height !== 'auto' ? { height } : {}]}>
                        {/* The sheet reaches the screen edge, so keep content above the system navigation bar */}
                        <View style={[styles.content, { paddingBottom: insets.bottom }]}>
                            {children}
                        </View>
                    </KeyboardLift>
                </View>
            </KeyboardProvider>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: colors.overlay,
    },
    sheet: {
        width: '100%',
        backgroundColor: colors.white,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        overflow: 'hidden',
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 16,
    },
    content: {
        flex: 1,
    },
});

export default StandardModal;
