import React, { useCallback } from 'react';
import { View, Text, TextInput, Pressable, Modal, FlatList, Keyboard, StyleSheet } from 'react-native';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { Ionicons } from '@expo/vector-icons';
import KeyboardLift from '@/components/ui/KeyboardLift';
import DropdownItemRow from '@/components/ui/dropdown/DropdownItemRow';
import dropdownStyles from '@/components/ui/dropdown/dropdownStyles';
import useSearchableDropdown from '@/hooks/common/ui/useSearchableDropdown';
import { colors } from '@/lib/colors';
import type { DropdownOption, SearchableDropdownProps } from '@/types/components/ui';

const SearchableDropdown: React.FC<SearchableDropdownProps> = ({
  label,
  placeholder,
  value,
  options = [],
  onSelect,
  error,
  containerStyle = "mb-4",
  disabled = false,
  searchPlaceholder = "Search",
  emptyMessage = "No matches found",
  modalTitle,
  leftIcon,
  clearable = false,
  onClear,
  onCreate,
}) => {
  // "Industry *" -> "Select industry"
  const prompt = placeholder ?? (label ? `Select ${label.replace(/\s*\*$/, "").toLowerCase()}` : "Select");
  const {
    isOpen, searchQuery, setSearchQuery, insets, keyboardHeight, maxSheetHeight, maxListHeight,
    selectedOption, filteredOptions, handleOpen, handleClose, handleSelectItem, newTerm, canCreate, handleClear,
  } = useSearchableDropdown({ value, options, disabled, onSelect, onClear });

  const renderItem = useCallback(
    ({ item }: { item: DropdownOption }) => {
      const isSelected = selectedOption
        ? String(selectedOption.value) === String(item.value)
        : false;
      return (
        <DropdownItemRow
          item={item}
          isSelected={isSelected}
          onPress={handleSelectItem}
        />
      );
    },
    [selectedOption, handleSelectItem],
  );

  const keyExtractor = useCallback(
    (item: DropdownOption, index: number) => String(item.value ?? index),
    [],
  );

  return (
    <View className={containerStyle}>
      {label && (
        <Text className="text-sm font-semibold mb-2 text-ink">
          {label}
        </Text>
      )}

      {/* Trigger Button */}
      <Pressable
        onPress={handleOpen}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={label || prompt}
        className={`flex-row items-center justify-between px-4 h-14 rounded-md border bg-slate-50 ${
          error
            ? "border-danger"
            : isOpen
              ? "border-primary"
              : "border-slate-200"
        } ${disabled ? "opacity-50" : "active:bg-slate-100/70"}`}
      >
        <View className="flex-row items-center flex-1 mr-2">
          {leftIcon && <View className="mr-3">{leftIcon}</View>}
          {selectedOption?.initials ? (
            <View className="w-8 h-8 rounded-full bg-primary/10 items-center justify-center mr-3">
              <Text className="text-sm font-bold text-primary">{selectedOption.initials}</Text>
            </View>
          ) : null}
          <View className="flex-1">
            <Text
              className={`text-base ${
                selectedOption
                  ? "text-ink font-medium"
                  : "text-icon font-normal"
              }`}
              numberOfLines={1}
            >
              {selectedOption ? selectedOption.label : prompt}
            </Text>
            {selectedOption?.initials && selectedOption.sublabel ? (
              <Text className="text-xs text-icon" numberOfLines={1}>{selectedOption.sublabel}</Text>
            ) : null}
          </View>
        </View>

        <View className="flex-row items-center">
          {clearable && selectedOption && onClear && (
            <Pressable onPress={handleClear} hitSlop={8} className="mr-2 p-0.5">
              <Ionicons name="close-circle" size={18} color={colors.icon} />
            </Pressable>
          )}
          <Ionicons
            name="chevron-down"
            size={18}
            color={isOpen ? colors.primary : colors.icon}
          />
        </View>
      </Pressable>

      {error && <Text className="text-danger text-xs mt-1">{error}</Text>}

      {/* Searchable Modal Bottom-Sheet */}
      <Modal
        visible={isOpen}
        animationType="slide"
        transparent={true}
        onRequestClose={handleClose}
        statusBarTranslucent
        navigationBarTranslucent
      >
        <KeyboardProvider statusBarTranslucent navigationBarTranslucent>
        <View style={dropdownStyles.modalRoot}>
          {/* Backdrop */}
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={handleClose}
            accessibilityLabel="Close dropdown"
          >
            <View style={dropdownStyles.backdrop} />
          </Pressable>

          <KeyboardLift style={dropdownStyles.sheetContainer}>
            {/* Bottom Sheet Modal */}
            <View
              style={[
                dropdownStyles.sheet,
                {
                  maxHeight: maxSheetHeight,
                  paddingBottom:
                    keyboardHeight > 0 ? 12 : Math.max(insets.bottom, 16),
                },
              ]}
            >
              {/* Header */}
              <View className="flex-row items-center justify-between px-5 pt-4 pb-3 border-b border-slate-100">
                <View className="flex-row items-center">
                  <Text className="text-lg font-bold text-slate-900">
                    {modalTitle || label || "Select Option"}
                  </Text>
                  <View className="ml-2.5 px-2 py-0.5 rounded-full bg-slate-100">
                    <Text className="text-xs font-bold text-muted">
                      {filteredOptions.length}
                    </Text>
                  </View>
                </View>

                <Pressable
                  onPress={handleClose}
                  hitSlop={8}
                  className="w-8 h-8 rounded-full bg-slate-100 items-center justify-center active:bg-slate-200"
                >
                  <Ionicons name="close" size={18} color={colors.muted} />
                </Pressable>
              </View>

              {/* Search Input Bar */}
              <View className="px-4 py-3 bg-slate-50 border-b border-slate-100">
                <View className="flex-row items-center px-3 py-2 rounded-md bg-white border border-slate-200">
                  <Ionicons name="search" size={18} color={colors.icon} />
                  <TextInput
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    placeholder={searchPlaceholder}
                    placeholderTextColor={colors.icon}
                    autoCorrect={false}
                    autoCapitalize="none"
                    returnKeyType="search"
                    onSubmitEditing={Keyboard.dismiss}
                    clearButtonMode="while-editing"
                    className="flex-1 ml-2.5 text-[15px] text-ink p-0"
                  />
                  {searchQuery.length > 0 && (
                    <Pressable
                      onPress={() => setSearchQuery("")}
                      hitSlop={6}
                      className="mr-1"
                    >
                      <Ionicons name="close-circle" size={16} color={colors.icon} />
                    </Pressable>
                  )}
                  {keyboardHeight > 0 && (
                    <Pressable
                      onPress={Keyboard.dismiss}
                      hitSlop={6}
                      className="ml-1 px-1.5 py-0.5 rounded bg-slate-100 active:bg-slate-200"
                      accessibilityLabel="Hide keyboard"
                    >
                      <Ionicons name="chevron-down" size={16} color={colors.muted} />
                    </Pressable>
                  )}
                </View>
              </View>

              {onCreate && (
                <Pressable
                  disabled={!canCreate}
                  onPress={() => {
                    onCreate(newTerm);
                    handleClose();
                  }}
                  className="flex-row items-center px-4 py-3.5 border-b border-slate-100 active:bg-slate-100"
                >
                  <Ionicons name="add-circle-outline" size={20} color={colors.primary} />
                  <Text className="ml-2 text-[15px] font-semibold text-primary" numberOfLines={1}>
                    {canCreate ? `Add "${newTerm}"` : "Add new (type a name above)"}
                  </Text>
                </Pressable>
              )}

              {/* Options List */}
              <FlatList
                data={filteredOptions}
                keyExtractor={keyExtractor}
                renderItem={renderItem}
                keyboardShouldPersistTaps="always"
                keyboardDismissMode="none"
                showsVerticalScrollIndicator={true}
                initialNumToRender={12}
                maxToRenderPerBatch={12}
                windowSize={5}
                style={{ maxHeight: maxListHeight }}
                ListEmptyComponent={
                  <View className="py-12 items-center justify-center px-4">
                    <Ionicons name="search-outline" size={40} color={colors.line} />
                    <Text className="text-muted text-sm font-medium mt-2 text-center">
                      {emptyMessage}
                    </Text>
                    {searchQuery ? (
                      <Text className="text-icon text-xs mt-1 text-center">
                        Try searching with a different term
                      </Text>
                    ) : null}
                  </View>
                }
              />
            </View>
          </KeyboardLift>
        </View>
        </KeyboardProvider>
      </Modal>
    </View>
  );
};

export default React.memo(SearchableDropdown);
