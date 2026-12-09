import React, { useEffect } from 'react';
import { Modal, View, Pressable, StyleSheet } from 'react-native';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import KeyboardLift from '@/components/ui/KeyboardLift';
import { colors } from '@/lib/colors';
import type { StandardModalProps } from '@/types/components/ui';

const DISMISS_DISTANCE = 120;
const DISMISS_VELOCITY = 800;

const StandardModal: React.FC<StandardModalProps> = ({
    visible,
    onClose,
    children,
    animationType = 'slide',
    height = '94%',
}) => {
    const insets = useSafeAreaInsets();
    const translateY = useSharedValue(0);

    useEffect(() => {
        if (visible) translateY.value = 0;
    }, [visible, translateY]);

    // Swiping the top handle down closes the sheet; a short drag springs back
    const swipeDown = Gesture.Pan()
        .activeOffsetY(8)
        .onUpdate((event) => {
            translateY.value = Math.max(0, event.translationY);
        })
        .onEnd((event) => {
            if (event.translationY > DISMISS_DISTANCE || event.velocityY > DISMISS_VELOCITY) {
                runOnJS(onClose)();
                return;
            }
            translateY.value = withSpring(0);
        });

    const sheetMotion = useAnimatedStyle(() => ({ transform: [{ translateY: translateY.value }] }));

    return (
        <Modal
            visible={visible}
            animationType={animationType}
            onRequestClose={onClose}
            statusBarTranslucent
            navigationBarTranslucent
            transparent={true}
        >
            {/* A Modal is its own window, so it needs its own gesture root and keyboard provider */}
            <GestureHandlerRootView style={styles.root}>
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

                        <Animated.View style={[styles.motion, height !== 'auto' ? { height } : {}, sheetMotion]}>
                            <KeyboardLift style={[styles.sheet, height === 'auto' ? {} : styles.fill]}>
                                {/* The sheet reaches the screen edge, so keep content above the system navigation bar */}
                                <View style={[styles.content, height === 'auto' ? {} : styles.fill, { paddingBottom: insets.bottom }]}>
                                    {children}
                                </View>
                                <GestureDetector gesture={swipeDown}>
                                    <View style={styles.handleZone} accessibilityLabel="Swipe down to close">
                                        <View style={styles.handle} />
                                    </View>
                                </GestureDetector>
                            </KeyboardLift>
                        </Animated.View>
                    </View>
                </KeyboardProvider>
            </GestureHandlerRootView>
        </Modal>
    );
};

const styles = StyleSheet.create({
    root: {
        flex: 1,
    },
    overlay: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: colors.overlay,
    },
    motion: {
        width: '100%',
    },
    fill: {
        flex: 1,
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
    content: {},
    handleZone: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 28,
        alignItems: 'center',
        paddingTop: 8,
    },
    handle: {
        width: 40,
        height: 4,
        borderRadius: 2,
        backgroundColor: colors.line,
    },
});

export default StandardModal;
