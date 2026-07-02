import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useWaifuImages } from '../hooks/useWaifuImages';
import ImageCard from '../components/ImageCard';
import FilterModal, { FilterState } from '../components/FilterModal';
import type { WaifuImage } from '../types/waifu';
import { RootStackParamList } from '../../App';

const CARD_MARGIN = 4;
const COLUMN_COUNT = 2;

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

const DEFAULT_FILTER: FilterState = {
  isNsfw: 'False',
  orientation: 'ALL',
  orderBy: 'Random',
};

function HomeScreen(): React.JSX.Element {
  // --- Local state filter ---
  const [activeFilter, setActiveFilter] = useState<FilterState>(DEFAULT_FILTER);
  const [isFilterVisible, setIsFilterVisible] = useState(false);

  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();

  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useWaifuImages({
    isNsfw: activeFilter.isNsfw,
    orientation: activeFilter.orientation,
    orderBy: activeFilter.orderBy,
  });

  // Flatten semua halaman menjadi satu array flat
  const images = data?.pages.flatMap(page => page.items) ?? [];

  // Hitung jumlah filter aktif (berbeda dari default) untuk badge
  const activeFilterCount = [
    activeFilter.isNsfw !== DEFAULT_FILTER.isNsfw,
    activeFilter.orientation !== DEFAULT_FILTER.orientation,
    activeFilter.orderBy !== DEFAULT_FILTER.orderBy,
  ].filter(Boolean).length;

  const handleApplyFilter = useCallback((newFilter: FilterState) => {
    setActiveFilter(newFilter);
    // TanStack Query otomatis refetch dari halaman pertama
    // karena queryKey berubah saat params berubah
  }, []);

  const handlePressImage = useCallback(
    (item: WaifuImage) => {
      navigation.navigate('Detail', { image: item });
    },
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: { item: WaifuImage }) => (
      <ImageCard item={item} onPress={handlePressImage} />
    ),
    [handlePressImage],
  );

  const keyExtractor = useCallback((item: WaifuImage) => String(item.id), []);

  const onEndReached = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const renderFooter = useCallback(() => {
    if (!isFetchingNextPage) {
      return null;
    }
    return (
      <View className="py-4 items-center">
        <ActivityIndicator color="#f472b6" size="small" />
      </View>
    );
  }, [isFetchingNextPage]);

  // --- State: Loading awal ---
  if (isLoading) {
    return (
      <View
        className="flex-1 bg-slate-950 items-center justify-center"
        style={{ paddingTop: insets.top }}
      >
        <ActivityIndicator color="#f472b6" size="large" />
        <Text className="text-slate-400 text-sm mt-3">Memuat gambar...</Text>
      </View>
    );
  }

  // --- State: Error ---
  if (isError) {
    return (
      <View
        className="flex-1 bg-slate-950 items-center justify-center px-6"
        style={{ paddingTop: insets.top }}
      >
        <Text className="text-pink-400 text-4xl mb-3">⚠️</Text>
        <Text className="text-white text-lg font-semibold text-center">
          Gagal memuat gambar
        </Text>
        <Text className="text-slate-400 text-sm text-center mt-2">
          Periksa koneksi internet kamu dan coba lagi.
        </Text>
      </View>
    );
  }

  // --- State: Empty ---
  if (images.length === 0) {
    return (
      <View
        className="flex-1 bg-slate-950 items-center justify-center"
        style={{ paddingTop: insets.top }}
      >
        <Text className="text-slate-400 text-base">
          Tidak ada gambar ditemukan.
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-slate-950" style={{ paddingTop: insets.top }}>
      <StatusBar barStyle="light-content" backgroundColor="#020617" />

      {/* Header */}
      <View className="px-4 py-3 border-b border-slate-800 flex-row items-center justify-between">
        <Text className="text-pink-400 text-2xl font-bold">Waifu Search</Text>

        {/* Tombol Filter */}
        <TouchableOpacity
          onPress={() => setIsFilterVisible(true)}
          className="flex-row items-center px-3 py-1.5 rounded-lg bg-slate-800"
          activeOpacity={0.7}
        >
          <Text className="text-slate-300 text-sm mr-1">Filter</Text>
          {activeFilterCount > 0 && (
            <View className="w-5 h-5 rounded-full bg-pink-500 items-center justify-center ml-1">
              <Text className="text-white text-xs font-bold">
                {activeFilterCount}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Grid List — Masonry (Pinterest style) */}
      <FlashList
        data={images}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        numColumns={COLUMN_COUNT}
        masonry
        optimizeItemArrangement
        onEndReached={onEndReached}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        contentContainerStyle={{ padding: CARD_MARGIN }}
        showsVerticalScrollIndicator={false}
      />

      {/* Filter Modal */}
      <FilterModal
        visible={isFilterVisible}
        currentFilter={activeFilter}
        onApply={handleApplyFilter}
        onClose={() => setIsFilterVisible(false)}
      />
    </View>
  );
}

export default HomeScreen;
