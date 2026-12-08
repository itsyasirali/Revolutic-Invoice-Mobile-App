import { KeyboardAvoidingView, KeyboardProvider } from 'react-native-keyboard-controller';
import React from 'react';
import { View, Text, Pressable, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import InputField from '@/components/ui/InputField';
import TaskTimer from '@/features/projects/components/details/TaskTimer';
import { colors } from '@/lib/colors';
import type { Task, ProjectTasksProps } from '@/features/projects/types/props';
import useProjectTasks from '@/features/projects/hooks/details/useProjectTasks';

const ProjectTasks: React.FC<ProjectTasksProps> = ({ projectId, tasks, onTasks, onTasksChanged, timerEnabled, onTimerStop }) => {
  const { editing, open, setOpen, name, setName, description, setDescription, saving, doneCount, pct, openAdd, openEdit, save, toggle, remove } = useProjectTasks({ projectId, tasks, onTasks, onTasksChanged });

  return (
    <View className="bg-white rounded-md shadow-sm mb-4 border border-slate-200 overflow-hidden">
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 pt-4">
        <View className="flex-row items-center">
          <Text className="text-lg font-semibold text-ink">Tasks</Text>
          {tasks.length > 0 && (
            <View className="ml-2 px-2 py-0.5 rounded-full bg-slate-100">
              <Text className="text-xs font-bold text-slate-600">
                {doneCount}/{tasks.length}
              </Text>
            </View>
          )}
        </View>
        <Pressable onPress={openAdd} className="flex-row items-center bg-primary/10 rounded-full px-3 py-1.5 active:bg-primary/20">
          <Ionicons name="add" size={16} color={colors.primary} />
          <Text className="text-primary text-xs font-bold ml-0.5">Add Task</Text>
        </Pressable>
      </View>

      {/* Progress */}
      {tasks.length > 0 && (
        <View className="px-4 pt-3">
          <View className="flex-row items-center justify-between mb-1.5">
            <Text className="text-xs text-icon">Progress</Text>
            <Text className="text-xs font-semibold text-slate-600">{pct}%</Text>
          </View>
          <View className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
            <View className="h-full bg-success rounded-full" style={{ width: `${pct}%` }} />
          </View>
        </View>
      )}

      {tasks.length === 0 ? (
        <View className="items-center py-8 px-4">
          <Ionicons name="checkbox-outline" size={32} color={colors.line} />
          <Text className="text-icon mt-2">No tasks yet</Text>
        </View>
      ) : (
        <View className="mt-3">
          {tasks.map((t) => {
            const done = t.status === 'Completed';
            return (
              <View key={t.id} className={`px-4 py-3.5 border-t border-slate-100 ${done ? 'bg-slate-50/70' : ''}`}>
                {/* Title row */}
                <View className="flex-row items-start">
                  <Pressable className="flex-1 pr-2" onPress={() => openEdit(t)}>
                    <Text className={`text-[15px] font-semibold ${done ? 'text-icon line-through' : 'text-ink'}`}>{t.name}</Text>
                    {!!t.description && (
                      <Text className="text-xs text-icon mt-0.5" numberOfLines={2}>
                        {t.description}
                      </Text>
                    )}
                  </Pressable>
                  <View className={`px-2.5 py-1 rounded-full border ${done ? 'bg-emerald-50 border-emerald-200' : 'bg-sky-50 border-sky-200'}`}>
                    <Text className={`text-[11px] font-bold ${done ? 'text-emerald-700' : 'text-sky-700'}`}>{done ? 'Completed' : 'Open'}</Text>
                  </View>
                </View>

                {/* Actions */}
                <View className="flex-row items-center mt-3">
                  {timerEnabled && !done && (
                    <TaskTimer storageKey={`invoicesmarty:time-tracking:timer:project:${projectId}:task:${t.id}`} onStop={(preset) => onTimerStop?.(t, preset)} />
                  )}
                  <Pressable
                    onPress={() => toggle(t)}
                    className={`flex-row items-center rounded-full px-3 py-1.5 border ${done ? 'bg-white border-slate-200' : 'bg-emerald-50 border-emerald-200'}`}
                  >
                    <Ionicons name={done ? 'refresh-outline' : 'checkmark'} size={14} color={done ? colors.slate[600] : colors.emerald[700]} />
                    <Text className={`text-xs font-bold ml-1 ${done ? 'text-slate-600' : 'text-emerald-700'}`}>{done ? 'Reopen' : 'Complete'}</Text>
                  </Pressable>
                  <View className="flex-1" />
                  <Pressable onPress={() => openEdit(t)} hitSlop={8} className="p-1.5">
                    <Ionicons name="create-outline" size={19} color={colors.muted} />
                  </Pressable>
                  <Pressable onPress={() => remove(t)} hitSlop={8} className="p-1.5">
                    <Ionicons name="trash-outline" size={19} color={colors.dangerDark} />
                  </Pressable>
                </View>
              </View>
            );
          })}
        </View>
      )}

      <Modal visible={open} statusBarTranslucent navigationBarTranslucent transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <KeyboardProvider statusBarTranslucent navigationBarTranslucent>
        <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
          <Pressable className="flex-1 bg-black/40 justify-center px-6" onPress={() => setOpen(false)}>
            <Pressable onPress={(e) => e.stopPropagation()} className="bg-white rounded-md p-5">
              <Text className="text-lg font-bold text-ink mb-4">{editing ? 'Edit Task' : 'Add Task'}</Text>
              <InputField label="Task Name *" value={name} onChangeText={setName} placeholder="Enter task name" autoFocus />
              <InputField
                label="Description"
                value={description}
                onChangeText={setDescription}
                placeholder="Enter description (optional)"
                multiline
                numberOfLines={3}
                inputStyle="text-ink text-base flex-1 h-20"
                textAlignVertical="top"
              />
              <View className="flex-row gap-3 mt-1">
                <Pressable onPress={() => setOpen(false)} className="flex-1 py-3 rounded-md border border-slate-200 items-center">
                  <Text className="text-slate-600 font-semibold">Cancel</Text>
                </Pressable>
                <Pressable onPress={save} disabled={saving} className={`flex-1 py-3 rounded-md items-center ${saving ? 'bg-primary/50' : 'bg-primary'}`}>
                  <Text className="text-white font-bold">{saving ? 'Saving...' : 'Save'}</Text>
                </Pressable>
              </View>
            </Pressable>
          </Pressable>
        </KeyboardAvoidingView>
        </KeyboardProvider>
      </Modal>
    </View>
  );
};

export default ProjectTasks;
