import { useState, useMemo, useCallback, useEffect } from 'react';
import { Keyboard, useWindowDimensions } from 'react-native';
import type { GestureResponderEvent } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { DropdownOption } from '@/types/components/ui';

interface Options {
  value?: string | number | null;
  options: DropdownOption[];
  disabled: boolean;
  onSelect: (item: DropdownOption) => void;
  onClear?: () => void;
}

/** Open state, search, keyboard-aware sizes and handlers for the searchable dropdown */
const useSearchableDropdown = ({ value, options, disabled, onSelect, onClear }: Options) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();

  // Keyboard height only limits the sheet size; KeyboardLift moves the sheet
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      setKeyboardHeight(0);
      return;
    }
    const showSub = Keyboard.addListener("keyboardDidShow", (e) => setKeyboardHeight(e.endCoordinates?.height || 0));
    const hideSub = Keyboard.addListener("keyboardDidHide", () => setKeyboardHeight(0));
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, [isOpen]);

  // Calculate dynamic heights so the sheet and search bar never get pushed off-screen or overlapped
  const maxSheetHeight = useMemo(() => {
    if (keyboardHeight > 0) {
      return Math.max(windowHeight - insets.top - keyboardHeight - 16, 260);
    }
    return Math.round(windowHeight * 0.82);
  }, [windowHeight, insets.top, keyboardHeight]);

  const maxListHeight = useMemo(() => {
    if (keyboardHeight > 0) {
      return Math.max(maxSheetHeight - 128, 140);
    }
    return Math.min(Math.round(windowHeight * 0.5), 380);
  }, [maxSheetHeight, keyboardHeight, windowHeight]);

  // Find currently selected option
  const selectedOption = useMemo(() => {
    if (value === undefined || value === null || value === "") return null;
    return options.find((opt) => String(opt.value) === String(value)) || null;
  }, [value, options]);

  // Filter options based on search query
  const filteredOptions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return options;

    return options.filter((opt) => {
      const matchLabel = opt.label?.toLowerCase().includes(q);
      const matchSub = opt.sublabel?.toLowerCase().includes(q);
      const matchBadge = opt.badge?.toLowerCase().includes(q);
      const matchVal = String(opt.value).toLowerCase().includes(q);
      return matchLabel || matchSub || matchBadge || matchVal;
    });
  }, [options, searchQuery]);

  const handleOpen = useCallback(() => {
    if (disabled) return;
    setSearchQuery("");
    setIsOpen(true);
  }, [disabled]);

  const handleClose = useCallback(() => {
    Keyboard.dismiss();
    setIsOpen(false);
    setSearchQuery("");
  }, []);

  const handleSelectItem = useCallback(
    (item: DropdownOption) => {
      Keyboard.dismiss();
      onSelect(item);
      handleClose();
    },
    [onSelect, handleClose],
  );

  const newTerm = searchQuery.trim();
  const canCreate =
    Boolean(newTerm) && !options.some((o) => o.label.toLowerCase() === newTerm.toLowerCase());

  const handleClear = useCallback(
    (e?: GestureResponderEvent) => {
      e?.stopPropagation?.();
      if (onClear) {
        onClear();
      }
    },
    [onClear],
  );


  return {
    isOpen, searchQuery, setSearchQuery, insets, keyboardHeight, maxSheetHeight, maxListHeight,
    selectedOption, filteredOptions, handleOpen, handleClose, handleSelectItem, newTerm, canCreate, handleClear,
  };
};

export default useSearchableDropdown;
