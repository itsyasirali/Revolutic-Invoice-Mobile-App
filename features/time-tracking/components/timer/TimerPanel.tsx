import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import SearchableDropdown from '@/components/ui/SearchableDropdown';
import useRunningTimers from '@/features/time-tracking/hooks/timer/useRunningTimers';
import { colors } from '@/lib/colors';

/** Start a timer for a project, and control the running ones. */
const TimerPanel: React.FC<{ onSaved: () => unknown }> = ({ onSaved }) => {
  const { options, running, start, stop, pause, resume } = useRunningTimers(onSaved);

  return (
    <View className="px-4 pt-3 bg-white border-b border-slate-200">
      <SearchableDropdown
        label="Start Timer"
        placeholder="Select a project to start"
        value=""
        options={options}
        onSelect={(o) => start(Number(o.value))}
        containerStyle="mb-2"
      />
      {running.map((t) => (
        <View key={t.projectId} className="flex-row items-center bg-white rounded-md border border-slate-200 px-3 py-2 mb-2">
          <View className="flex-1 pr-2">
            <Text className="text-ink font-semibold" numberOfLines={1}>{t.name}</Text>
            <Text className="text-primary font-bold" style={{ fontVariant: ['tabular-nums'] }}>{t.display}</Text>
          </View>
          <Pressable
            onPress={() => (t.runningSince ? pause(t.projectId) : resume(t.projectId))}
            className="w-9 h-9 rounded-full bg-warning items-center justify-center mr-2"
            accessibilityLabel={t.runningSince ? 'Pause timer' : 'Resume timer'}
          >
            <Ionicons name={t.runningSince ? 'pause' : 'play'} size={16} color={colors.white} />
          </Pressable>
          <Pressable onPress={() => stop(t)} className="w-9 h-9 rounded-full bg-danger items-center justify-center" accessibilityLabel="Stop timer">
            <Ionicons name="stop" size={16} color={colors.white} />
          </Pressable>
        </View>
      ))}
    </View>
  );
};

export default TimerPanel;
