import React from 'react';
import { Modal, View, Pressable, StyleSheet } from 'react-native';
import { KeyboardProvider, useReanimatedKeyboardAnimation } from 'react-native-keyboard-controller';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { KeyboardLiftedContext } from '@/components/ui/KeyboardScrollView';
import { colors } from '@/lib/colors';
import type { StandardModalProps } from '@/types/components/ui';

/**
 * Lifts the sheet with the keyboard frame by frame (native animation),
 * instead of waiting for keyboardDidShow / keyboardDidHide to fire.
 */
const KeyboardLift: React.FC<{ style?: object | object[]; children: React.ReactNode }> = ({ style, children }) => {
    const { height } = useReanimatedKeyboardAnimation();
    // height is negative while the keyboard is open
    const lift = useAnimatedStyle(() => ({ paddingBottom: -height.value }));
    return <Animated.View style={[style, lift]}>{children}</Animated.View>;
};

const StandardModal: React.FC<StandardModalProps> = ({
    visible,
    onClose,
    children,
    animationType = 'slide',
    height = '94%',
}) => {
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
                    <KeyboardLift style={[styles.sheet, height !== 'auto' ? { height: height as any } : {}]}>
                        <View style={styles.content}>
                            <KeyboardLiftedContext.Provider value>{children}</KeyboardLiftedContext.Provider>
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
