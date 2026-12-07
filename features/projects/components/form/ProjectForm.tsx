import sanitizeAmount from '@/lib/utils/money/sanitizeAmount';
import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import InputField from '@/components/ui/InputField';
import SearchableDropdown from '@/components/ui/SearchableDropdown';
import FormShell from '@/components/records/FormParts/FormShell';
import ChipSelect from '@/components/records/FormParts/ChipSelect';
import ToggleRow from '@/components/records/FormParts/ToggleRow';
import { colors } from '@/lib/colors';
import useProjectForm from '@/features/projects/hooks/form/useProjectForm';
import type { ProjectFormProps } from '@/features/projects/types/props';

const STATUSES = ['Active', 'On Hold', 'Completed'] as const;
const BILLING = ['Hourly', 'Fixed'] as const;

const ProjectForm: React.FC<ProjectFormProps> = ({ project, onCancel, onSuccess }) => {
  const { isEditing, options, name, setName, description, setDescription, customerId, setCustomerId, status, setStatus, billingMethod, setBillingMethod, hourlyRate, setHourlyRate, fixedAmount, setFixedAmount, tasks, setTasks, saving, error, handleSave } = useProjectForm({ project, onSuccess });

  return (
    <FormShell title={isEditing ? 'Edit Project' : 'Add Project'} saving={saving} isEditing={isEditing} onCancel={onCancel} onSave={handleSave} error={error}>
      <InputField label="Project Name *" value={name} onChangeText={setName} placeholder="Enter project name" />
      <SearchableDropdown
        label="Customer *"
        value={customerId}
        options={options}
        onSelect={(o) => setCustomerId(o.value)}
        leftIcon={<Ionicons name="person-outline" size={18} color={colors.primary} />}
        containerStyle="mb-5"
      />
      <InputField
        label="Description"
        value={description}
        onChangeText={setDescription}
        placeholder="Enter description"
        multiline
        numberOfLines={3}
        inputStyle="text-ink text-base flex-1 h-24"
        textAlignVertical="top"
      />
      <ChipSelect label="Status" options={STATUSES} value={status} onChange={setStatus} />
      <ChipSelect label="Billing Method" options={BILLING} value={billingMethod} onChange={setBillingMethod} />
      {billingMethod === 'Hourly' ? (
        <InputField label="Hourly Rate" value={Number(hourlyRate) === 0 && !hourlyRate.includes(".") ? "" : hourlyRate} onChangeText={(v) => setHourlyRate(sanitizeAmount(v))} placeholder="0.00" keyboardType="decimal-pad" />
      ) : (
        <InputField label="Fixed Amount" value={Number(fixedAmount) === 0 && !fixedAmount.includes(".") ? "" : fixedAmount} onChangeText={(v) => setFixedAmount(sanitizeAmount(v))} placeholder="0.00" keyboardType="decimal-pad" />
      )}
      {!isEditing && (
        <View className="mb-2">
          <Text className="text-sm font-semibold mb-2 text-ink">Task Details</Text>
          {tasks.map((task, index) => {
            const update = (patch: Partial<typeof task>) =>
              setTasks((rows) => rows.map((r, i) => (i === index ? { ...r, ...patch } : r)));
            return (
              <View key={index} className="bg-white rounded-md border border-slate-200 p-4 mb-3">
                <View className="flex-row items-center justify-between mb-3">
                  <Text className="text-sm font-bold text-slate-600">Task {index + 1}</Text>
                  {tasks.length > 1 && (
                    <Pressable onPress={() => setTasks((rows) => rows.filter((_, i) => i !== index))} hitSlop={8}>
                      <Ionicons name="close" size={20} color={colors.icon} />
                    </Pressable>
                  )}
                </View>
                <InputField label="Task Name" value={task.name} onChangeText={(v: string) => update({ name: v })} placeholder="Task name" />
                <InputField label="Description" value={task.description} onChangeText={(v: string) => update({ description: v })} placeholder="Optional" />
                <ToggleRow label="Billable" value={task.billable} onChange={(v) => update({ billable: v })} />
              </View>
            );
          })}
          <Pressable
            onPress={() => setTasks((rows) => [...rows, { name: '', description: '', billable: true }])}
            className="flex-row items-center justify-center bg-primary/10 border border-primary/30 rounded-md py-3"
          >
            <Ionicons name="add" size={18} color={colors.primary} />
            <Text className="text-primary font-semibold ml-1">Add Task</Text>
          </Pressable>
        </View>
      )}
    </FormShell>
  );
};

export default ProjectForm;
