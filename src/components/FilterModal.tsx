import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import type { WaifuOrientation, WaifuOrderBy } from '../types/waifu';

export interface FilterState {
  isNsfw: 'False' | 'True';
  orientation: WaifuOrientation;
  orderBy: WaifuOrderBy;
}

interface FilterModalProps {
  visible: boolean;
  currentFilter: FilterState;
  onApply: (filter: FilterState) => void;
  onClose: () => void;
}

interface ChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
}

function Chip({ label, selected, onPress }: ChipProps): React.JSX.Element {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={`px-4 py-2 rounded-full mr-2 mb-2 border ${
        selected
          ? 'bg-pink-500 border-pink-500'
          : 'bg-slate-800 border-slate-700'
      }`}
      activeOpacity={0.7}
    >
      <Text
        className={`text-sm font-medium ${
          selected ? 'text-white' : 'text-slate-400'
        }`}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

function FilterModal({
  visible,
  currentFilter,
  onApply,
  onClose,
}: FilterModalProps): React.JSX.Element {
  // Draft state — hanya apply saat tombol "Terapkan" ditekan
  const [draft, setDraft] = useState<FilterState>(currentFilter);

  const handleOpen = () => {
    // Reset draft ke filter aktif setiap kali modal dibuka
    setDraft(currentFilter);
  };

  const handleApply = () => {
    onApply(draft);
    onClose();
  };

  const handleReset = () => {
    const defaultFilter: FilterState = {
      isNsfw: 'False',
      orientation: 'ALL',
      orderBy: 'Random',
    };
    setDraft(defaultFilter);
  };

  const orientationOptions: { label: string; value: WaifuOrientation }[] = [
    { label: 'Semua', value: 'ALL' },
    { label: 'Landscape', value: 'LANDSCAPE' },
    { label: 'Portrait', value: 'PORTRAIT' },
  ];

  const orderByOptions: { label: string; value: WaifuOrderBy }[] = [
    { label: 'Random', value: 'Random' },
    { label: 'Popular', value: 'Favorites' },
    { label: 'Newest First', value: 'UploadedAt' },
  ];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
      onShow={handleOpen}
      onRequestClose={onClose}
    >
      {/* Backdrop */}
      <Pressable className="flex-1 bg-black/60" onPress={onClose} />

      {/* Sheet */}
      <View className="bg-slate-900 rounded-t-3xl px-6 pt-4 pb-8">
        {/* Handle bar */}
        <View className="w-10 h-1 bg-slate-600 rounded-full self-center mb-5" />

        <Text className="text-white text-xl font-bold mb-5">Filter</Text>

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* --- Content Rating --- */}
          <Text className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-3">
            Rating Konten
          </Text>
          <View className="flex-row flex-wrap mb-5">
            <Chip
              label="SFW"
              selected={draft.isNsfw === 'False'}
              onPress={() => setDraft(prev => ({ ...prev, isNsfw: 'False' }))}
            />
            <Chip
              label="NSFW"
              selected={draft.isNsfw === 'True'}
              onPress={() => setDraft(prev => ({ ...prev, isNsfw: 'True' }))}
            />
          </View>

          {/* --- Orientasi --- */}
          <Text className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-3">
            Orientasi
          </Text>
          <View className="flex-row flex-wrap mb-5">
            {orientationOptions.map(opt => (
              <Chip
                key={opt.value}
                label={opt.label}
                selected={draft.orientation === opt.value}
                onPress={() =>
                  setDraft(prev => ({ ...prev, orientation: opt.value }))
                }
              />
            ))}
          </View>

          {/* --- Urutan --- */}
          <Text className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-3">
            Urutkan
          </Text>
          <View className="flex-row flex-wrap mb-6">
            {orderByOptions.map(opt => (
              <Chip
                key={opt.value}
                label={opt.label}
                selected={draft.orderBy === opt.value}
                onPress={() =>
                  setDraft(prev => ({ ...prev, orderBy: opt.value }))
                }
              />
            ))}
          </View>
        </ScrollView>

        {/* Action buttons */}
        <View className="flex-row gap-3 mt-2">
          <TouchableOpacity
            onPress={handleReset}
            className="flex-1 py-3 rounded-xl border border-slate-700 items-center"
            activeOpacity={0.7}
          >
            <Text className="text-slate-400 font-semibold">Reset</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleApply}
            className="flex-1 py-3 rounded-xl bg-pink-500 items-center"
            activeOpacity={0.7}
          >
            <Text className="text-white font-semibold">Terapkan</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

export default FilterModal;
