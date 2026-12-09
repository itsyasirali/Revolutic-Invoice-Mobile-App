import React from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import StandardModal from '@/components/ui/StandardModal';
import useTemplatePicker from '@/features/templates/hooks/useTemplatePicker';
import { colors } from '@/lib/colors';
import type { TemplatePickerProps } from '@/features/templates/types/props';

/** Template field that opens a bottom sheet of template cards. */
const TemplatePicker: React.FC<TemplatePickerProps> = ({ label, value, options, onSelect, disabled }) => {
  const { open, setOpen, selected } = useTemplatePicker(options, value);

  return (
    <View>
      {!!label && <Text className="text-sm font-semibold mb-2 text-ink">{label}</Text>}
      <Pressable
        onPress={() => setOpen(true)}
        disabled={disabled}
        className={`flex-row items-center justify-between px-4 h-14 rounded-md border bg-slate-50 border-slate-200 ${disabled ? 'opacity-50' : 'active:bg-slate-100/70'}`}
      >
        <View className="flex-row items-center flex-1 mr-2">
          <Ionicons name="document-text-outline" size={18} color={colors.primary} />
          <Text className={`text-base flex-1 ml-3 ${selected ? 'text-ink' : 'text-icon'}`} numberOfLines={1}>
            {selected ? selected.label : 'Select'}
          </Text>
        </View>
        <Ionicons name="chevron-down" size={18} color={colors.icon} />
      </Pressable>

      <StandardModal visible={open} onClose={() => setOpen(false)} height="70%">
        <View className="flex-1 bg-white">
          <View className="flex-row items-center justify-between px-5 pt-5 pb-3 border-b border-slate-100">
            <View>
              <Text className="text-lg font-bold text-ink">Select Template</Text>
              <Text className="text-xs text-muted mt-0.5">Choose how the document looks</Text>
            </View>
            <Pressable onPress={() => setOpen(false)} hitSlop={8} className="w-8 h-8 rounded-full bg-slate-100 items-center justify-center">
              <Ionicons name="close" size={18} color={colors.muted} />
            </Pressable>
          </View>

          <ScrollView className="flex-1 bg-white" contentContainerStyle={{ padding: 16, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
            {options.map((o) => {
              const isSelected = String(o.value) === String(value);
              return (
                <Pressable
                  key={String(o.value)}
                  onPress={() => {
                    onSelect(o);
                    setOpen(false);
                  }}
                  className={`flex-row items-center bg-white rounded-md p-4 mb-3 border ${isSelected ? 'border-primary' : 'border-slate-200'}`}
                >
                  <View className="w-12 h-16 rounded border border-slate-200 bg-white overflow-hidden mr-4">
                    <View style={{ height: 12, backgroundColor: o.swatch || colors.primary }} />
                    <View className="p-1.5">
                      <View className="h-1 rounded bg-slate-200 mb-1" />
                      <View className="h-1 rounded bg-slate-200 mb-1 w-3/4" />
                      <View className="h-1 rounded bg-slate-200 w-1/2" />
                    </View>
                  </View>
                  <View className="flex-1">
                    <View className="flex-row items-center">
                      <Text className="text-base font-semibold text-ink flex-shrink" numberOfLines={1}>{o.label}</Text>
                      {!!o.badge && (
                        <View className="ml-2 px-2 py-0.5 rounded-full bg-primary/10">
                          <Text className="text-[11px] font-bold text-primary">{o.badge}</Text>
                        </View>
                      )}
                    </View>
                    {!!o.sublabel && <Text className="text-xs text-muted mt-1">{o.sublabel}</Text>}
                  </View>
                  {isSelected && <Ionicons name="checkmark-circle" size={22} color={colors.primary} />}
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      </StandardModal>
    </View>
  );
};

export default TemplatePicker;
