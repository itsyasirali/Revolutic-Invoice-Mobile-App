import DateTimeField from '@/components/ui/DateTimeField';
import sanitizeAmount from '@/lib/utils/money/sanitizeAmount';
import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import InputField from '@/components/ui/InputField';
import SearchableDropdown from '@/components/ui/SearchableDropdown';
import FormShell from '@/components/records/FormParts/FormShell';
import ToggleRow from '@/components/records/FormParts/ToggleRow';
import { colors } from '@/lib/colors';
import useTimeEntryForm from '@/features/time-tracking/hooks/form/useTimeEntryForm/useTimeEntryForm';
import type { TimeEntryFormProps } from '@/features/time-tracking/types/props';

/** Manual time entry: project, optional task, date and the start and end time. */

const TimeEntryForm: React.FC<TimeEntryFormProps> = ({ entry, preset, onCancel, onSuccess }) => {
  const { isEditing, projectOptions, projectId, taskId, setTaskId, taskOptions, tasksLoaded, startTime, setStartTime, endTime, setEndTime, timeError, date, setDate, hourlyRate, setHourlyRate, fixedPrice, billable, setBillable, description, setDescription, saving, error, pickProject, handleSave } = useTimeEntryForm({ entry, preset, onSuccess });

  return (
    <FormShell title={isEditing ? 'Edit Time Entry' : 'Add Time Entry'} saving={saving} isEditing={isEditing} onCancel={onCancel} onSave={handleSave} error={error}>
      <SearchableDropdown
        label="Project *"
        value={projectId}
        options={projectOptions}
        onSelect={pickProject}
        leftIcon={<Ionicons name="briefcase-outline" size={18} color={colors.primary} />}
        containerStyle="mb-5"
      />
      <SearchableDropdown
        label="Task"
        placeholder={projectId ? 'Select Task...' : 'Select a project first'}
        value={taskId}
        options={taskOptions}
        onSelect={(o) => setTaskId(o.value)}
        disabled={!projectId}
        clearable
        onClear={() => setTaskId('')}
        emptyMessage="This project has no tasks"
        leftIcon={<Ionicons name="checkbox-outline" size={18} color={colors.primary} />}
        containerStyle="mb-5"
      />
      <DateTimeField label="Date *" value={date} onChange={setDate} />
      <View className="flex-row gap-3">
        <View className="flex-1">
          <DateTimeField label="Start Time *" mode="time" value={startTime} onChange={setStartTime} />
        </View>
        <View className="flex-1">
          <DateTimeField label="End Time *" mode="time" value={endTime} onChange={setEndTime} />
        </View>
      </View>
      {!!timeError && <Text className="text-xs text-danger-dark -mt-3 mb-4">{timeError}</Text>}
      {!fixedPrice && (
        <InputField label="Hourly Rate" value={hourlyRate} onChangeText={(v) => setHourlyRate(sanitizeAmount(v))} placeholder="Defaults to the project rate" keyboardType="decimal-pad" />
      )}
      <ToggleRow label="Billable" value={billable} onChange={setBillable} />
      <InputField
        label="Description"
        value={description}
        onChangeText={setDescription}
        placeholder="What did you work on?"
        multiline
        numberOfLines={3}
        inputStyle="text-ink text-base flex-1 h-20"
        textAlignVertical="top"
      />
    </FormShell>
  );
};

export default TimeEntryForm;
