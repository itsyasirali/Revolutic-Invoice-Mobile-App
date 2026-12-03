import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import axios from '@/lib/api';
import { showToast } from '@/lib/toast';
import { useCustomerOptions } from '@/hooks/common/useLookups';
import InputField from '@/components/ui/InputField';
import SearchableDropdown from '@/components/ui/SearchableDropdown';
import { FormShell, ChipSelect, ToggleRow } from '@/components/records/FormParts';
import { colors } from '@/lib/colors';
import type { ProjectFormProps } from '@/features/projects/types/props';

const STATUSES = ['Active', 'On Hold', 'Completed'] as const;
const BILLING = ['Hourly', 'Fixed'] as const;


const ProjectForm: React.FC<ProjectFormProps> = ({ project, onCancel, onSuccess }) => {
  const isEditing = !!project?.id;
  const { options } = useCustomerOptions();
  const [name, setName] = useState(project?.name || '');
  const [description, setDescription] = useState(project?.description || '');
  const [customerId, setCustomerId] = useState<string | number>(project?.customerId ?? '');
  const [status, setStatus] = useState<string>(project?.status || 'Active');
  const [billingMethod, setBillingMethod] = useState<string>(project?.billingMethod || 'Hourly');
  const [hourlyRate, setHourlyRate] = useState(String(project?.hourlyRate ?? ''));
  const [fixedAmount, setFixedAmount] = useState(String(project?.fixedAmount ?? ''));
  const [tasks, setTasks] = useState([{ name: '', description: '', billable: true }]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    if (!name.trim()) return setError('Project name is required');
    if (!customerId) return setError('Select a customer');
    setSaving(true);
    setError(null);
    try {
      const body = {
        name: name.trim(),
        description,
        customerId: Number(customerId),
        status,
        billingMethod,
        hourlyRate: Number(hourlyRate) || 0,
        fixedAmount: Number(fixedAmount) || 0,
      };
      if (isEditing) await axios.put(`/api/projects/${project.id}`, body);
      else await axios.post('/api/projects', { ...body, tasks: tasks.filter((t) => t.name.trim()) });
      showToast('success', isEditing ? 'Project updated' : 'Project created');
      onSuccess();
    } catch (e: any) {
      setError(e?.response?.data?.message || 'Failed to save project');
    } finally {
      setSaving(false);
    }
  };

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
        <InputField label="Hourly Rate" value={hourlyRate} onChangeText={setHourlyRate} placeholder="0.00" keyboardType="numeric" />
      ) : (
        <InputField label="Fixed Amount" value={fixedAmount} onChangeText={setFixedAmount} placeholder="0.00" keyboardType="numeric" />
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
