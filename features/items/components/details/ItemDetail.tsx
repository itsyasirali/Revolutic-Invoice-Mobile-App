import React from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  Modal,
  ActivityIndicator,
} from "react-native";
import { MaterialIcons, Ionicons } from "@expo/vector-icons";
import useItemDetails from "@/features/items/hooks/details/useItemDetails";
import ItemForm from "@/features/items/components/form/ItemForm";
import StandardModal from "@/components/ui/StandardModal";
import DetailPageHeader from "@/components/ui/DetailPageHeader";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from '@/lib/colors';
import ItemTransactions from "@/features/items/components/details/ItemTransactions";
import { ITEM_DETAIL_TABS } from "@/features/items/helpers/constants";
import formatDate from "@/lib/utils/money/formatDate";

const ItemDetails: React.FC = () => {
  const insets = useSafeAreaInsets();
  const {
    itemData,
    showEditForm,
    showCloneForm,
    showMenu,
    expandMoreInfo,
    activeTab,
    setActiveTab,
    statusColor,
    statusTextColor,
    handleStatusToggle,
    handleDelete,
    handleOpenEdit,
    handleCloseEdit,
    handleOpenClone,
    handleCloseClone,
    handleOpenMenu,
    handleCloseMenu,
    handleNavigateBack,
    toggleExpandMoreInfo,
    handleSaveSuccess,
    handleCloneSuccess,
  } = useItemDetails();

  if (!itemData) {
    return (
      <View className="flex-1 p-4 bg-slate-100 items-center justify-center">
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      {/* Top Header */}
      <DetailPageHeader
        title={itemData.name}
        onBack={handleNavigateBack}
        onEdit={handleOpenEdit}
        onMenu={handleOpenMenu}
      />

      {/* Header stats section */}
      <View className="bg-slate-100 px-4 py-4 flex-row border-b border-slate-200">
        <View className="flex-1 pl-4">
          <Text className="text-muted text-sm uppercase mb-1">
            Selling Price
          </Text>
          <Text className="text-2xl font-bold text-ink">
            {itemData.sellingPrice || 0}
          </Text>
        </View>
        <View className="flex-1 pr-4 border-l pl-4 border-icon">
          <Text className="text-muted text-sm uppercase mb-1">Unit</Text>
          <Text className="text-2xl font-bold text-ink">
            {itemData.unit || "-"}
          </Text>
        </View>
      </View>

      {/* Tabs */}
      <View className="flex-row bg-white border-b border-slate-200">
        {ITEM_DETAIL_TABS.map((tab) => (
          <Pressable
            key={tab}
            onPress={() => setActiveTab(tab)}
            className={`flex-1 py-3 items-center border-b-2 ${activeTab === tab ? "border-primary" : "border-transparent"}`}
          >
            <Text className={`text-sm font-semibold ${activeTab === tab ? "text-primary" : "text-muted"}`}>{tab}</Text>
          </Pressable>
        ))}
      </View>

      {/* Details tab content */}
      <ScrollView
        className="flex-1 bg-slate-100"
        contentContainerStyle={{ padding: 16 }}
      >
        {activeTab === "Overview" && (
        <>
        {/* Profile Card */}
        <View className="bg-white p-4 rounded-md shadow-sm mb-4 border border-slate-100">
          <View className="flex-row items-center mb-1">
            <Ionicons name="cube-outline" size={20} color={colors.muted} />
            <Text className="ml-2 text-2xl font-normal text-ink">
              {itemData.name}
            </Text>
            <View className={`ml-2 px-3 py-1 rounded-full ${statusColor}`}>
              <Text className={`text-xs font-bold ${statusTextColor}`}>
                {itemData.status || "Active"}
              </Text>
            </View>
          </View>
          {itemData.description && (
            <Text className="ml-7 mt-2 text-base text-muted">
              {itemData.description}
            </Text>
          )}
        </View>

        {/* Accordion: More Information */}
        <View className="bg-white rounded-md shadow-sm mb-4 border border-slate-100 overflow-hidden">
          <Pressable
            onPress={toggleExpandMoreInfo}
            className="flex-row justify-between items-center p-4 bg-white"
          >
            <View className="flex-row items-center">
              <MaterialIcons name="grid-view" size={20} color={colors.slate[600]} />
              <Text className="ml-3 text-lg font-semibold text-ink">
                More Information
              </Text>
            </View>
            <MaterialIcons
              name={expandMoreInfo ? "keyboard-arrow-up" : "keyboard-arrow-down"}
              size={24}
              color={colors.muted}
            />
          </Pressable>
          {expandMoreInfo && (
            <View className="px-4 pb-4 bg-white">
              <View className="flex-row py-2 border-b border-slate-50">
                <Text className="text-muted text-base flex-1">Item Type</Text>
                <Text className="text-ink text-base flex-1 text-right">
                  Sales Items ({itemData.type === "Service" ? "Service" : "Goods"})
                </Text>
              </View>
              <View className="flex-row py-2 border-b border-slate-50">
                <Text className="text-muted flex-1">Unit</Text>
                <Text className="text-ink text-base flex-1 text-right">
                  {itemData.unit || "-"}
                </Text>
              </View>
              <View className="flex-row py-2 border-b border-slate-50">
                <Text className="text-muted flex-1">Selling Price</Text>
                <Text className="text-ink text-base flex-1 text-right">
                  {itemData.sellingPrice || 0}
                </Text>
              </View>
              <View className="flex-row py-2">
                <Text className="text-muted flex-1">Status</Text>
                <Text className="text-ink text-base flex-1 text-right">
                  {itemData.status === "inActive" ? "Inactive" : "Active"}
                </Text>
              </View>
            </View>
          )}
        </View>
        </>
        )}

        {activeTab === "Transactions" && <ItemTransactions itemId={itemData.id} />}

        {activeTab === "History" && (
          <View className="bg-white p-4 rounded-md shadow-sm border border-slate-100">
            <View className="flex-row py-2 border-b border-slate-50">
              <Text className="text-muted flex-1">Created</Text>
              <Text className="text-ink text-base flex-1 text-right">{formatDate(itemData.createdAt) || "-"}</Text>
            </View>
            <View className="flex-row py-2 border-b border-slate-50">
              <Text className="text-muted flex-1">Last modified</Text>
              <Text className="text-ink text-base flex-1 text-right">{formatDate(itemData.updatedAt) || "-"}</Text>
            </View>
            <View className="flex-row py-2">
              <Text className="text-muted flex-1">Status</Text>
              <Text className="text-ink text-base flex-1 text-right">
                {itemData.status === "inActive" ? "Inactive" : "Active"}
              </Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Edit Modal */}
      <StandardModal
        visible={showEditForm}
        onClose={handleCloseEdit}
      >
        <ItemForm
          item={itemData}
          onCancel={handleCloseEdit}
          onSuccess={handleSaveSuccess}
        />
      </StandardModal>

      {/* Clone Modal */}
      <StandardModal
        visible={showCloneForm}
        onClose={handleCloseClone}
      >
        <ItemForm
          item={{ ...itemData, id: "", name: `${itemData.name} - Copy` } as any}
          onCancel={handleCloseClone}
          onSuccess={handleCloneSuccess}
        />
      </StandardModal>

      <Modal
        visible={showMenu}
        transparent
        animationType="fade"
        onRequestClose={handleCloseMenu}
      >
        <Pressable
          style={{ flex: 1, backgroundColor: colors.scrim }}
          onPress={handleCloseMenu}
        >
          <View
            className="absolute right-3 bg-white rounded-md shadow-xl border border-slate-100 py-2 min-w-[280px]"
            style={{ top: insets.top + 8 }}
          >
            <Pressable
              onPress={handleOpenClone}
              className="flex-row items-center justify-between px-4 py-3.5"
            >
              <Text className="text-base text-ink">Clone Item</Text>
              <MaterialIcons name="content-copy" size={20} color={colors.muted} />
            </Pressable>

            <View className="h-[1px] bg-slate-100 my-1" />

            <Pressable onPress={handleStatusToggle} className="px-4 py-3.5">
              <Text className="text-base text-ink">
                Mark as {itemData.status === "Active" ? "Inactive" : "Active"}
              </Text>
            </Pressable>

            <Pressable onPress={handleDelete} className="px-4 py-3.5">
              <Text className="text-base text-ink">Delete</Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

export default ItemDetails;
