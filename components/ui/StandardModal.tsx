import React, { useState, useEffect } from 'react';
import { Modal, View, Pressable, Keyboard, Platform, StyleSheet } from 'react-native';
import { colors } from '@/lib/colors';
import type { StandardModalProps } from '@/types/components/ui';


const StandardModal: React.FC<StandardModalProps> = ({
    visible,
    onClose,
    children,
    animationType = 'slide',
    height = '94%',
}) => {
    const [keyboardHeight, setKeyboardHeight] = useState(0);

    useEffect(() => {
        const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
        const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

        const showSub = Keyboard.addListener(showEvent, (e) => {
            setKeyboardHeight(e.endCoordinates.height);
        });
        const hideSub = Keyboard.addListener(hideEvent, () => {
            setKeyboardHeight(0);
        });

        return () => {
            showSub.remove();
            hideSub.remove();
        };
    }, []);

    // When keyboard is open, lift content above the keyboard so fields are never overlapped.
    // With no keyboard the content runs to the bottom edge (no white strip under the screen);
    // scrolling screens already keep their own bottom padding.
    const activeBottomPadding = keyboardHeight > 0 ? keyboardHeight : 0;

    return (
        <Modal
            visible={visible}
            animationType={animationType}
            onRequestClose={onClose}
            statusBarTranslucent
            transparent={true}
        >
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
                <View
                    style={[
                        styles.sheet,
                        height !== 'auto' ? { height: height as any } : {},
                        { paddingBottom: activeBottomPadding },
                    ]}
                >
                    <View style={styles.content}>
                        {children}
                    </View>
                </View>
            </View>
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
