import React from 'react';
import {
  Dimensions,
  Linking,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import FastImage from 'react-native-fast-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RootStackParamList } from '../../App';
import type { WaifuTag } from '../types/waifu';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

const SCREEN_WIDTH = Dimensions.get('window').width;

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function TagBadge({ tag }: { tag: WaifuTag }): React.JSX.Element {
  return (
    <View className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 mr-2 mb-2">
      <Text className="text-pink-400 text-xs font-medium">{tag.name}</Text>
    </View>
  );
}

function DetailScreen({ route, navigation }: Props): React.JSX.Element {
  const { image } = route.params;
  const insets = useSafeAreaInsets();

  // Hitung tinggi gambar proporsional berdasarkan lebar layar
  const aspectRatio = image.width && image.height ? image.width / image.height : 1;
  const imageHeight = SCREEN_WIDTH / aspectRatio;

  const handleOpenSource = () => {
    if (image.source) {
      Linking.openURL(image.source).catch(() => null);
    }
  };

  return (
    <View className="flex-1 bg-black">
      <StatusBar barStyle="light-content" backgroundColor="#000000" />

      {/* Tombol Back melayang di pojok kiri atas */}
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={[styles.backButton, { top: insets.top + 12 }]}
        activeOpacity={0.8}>
        <Text className="text-white text-base font-semibold">‹ Kembali</Text>
      </TouchableOpacity>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
        {/* Gambar utama full-width dengan contain */}
        <View
          style={{ width: SCREEN_WIDTH, height: Math.max(imageHeight, 300) }}
          className="bg-black">
          <FastImage
            style={StyleSheet.absoluteFill}
            source={{
              uri: image.url,
              priority: FastImage.priority.high,
            }}
            resizeMode={FastImage.resizeMode.contain}
          />
        </View>

        {/* Panel informasi */}
        <View className="px-5 pt-5">
          {/* Tags */}
          {image.tags.length > 0 && (
            <View className="mb-5">
              <Text className="text-slate-500 text-xs font-semibold uppercase tracking-widest mb-3">
                Tags
              </Text>
              <View className="flex-row flex-wrap">
                {image.tags.map(tag => (
                  <TagBadge key={tag.id} tag={tag} />
                ))}
              </View>
            </View>
          )}

          {/* Divider */}
          <View className="h-px bg-slate-800 mb-5" />

          {/* Tanggal upload */}
          <View className="mb-4">
            <Text className="text-slate-500 text-xs font-semibold uppercase tracking-widest mb-1">
              Diunggah
            </Text>
            <Text className="text-slate-200 text-sm">
              {formatDate(image.uploadedAt)}
            </Text>
          </View>

          {/* Source */}
          {image.source ? (
            <View className="mb-4">
              <Text className="text-slate-500 text-xs font-semibold uppercase tracking-widest mb-1">
                Sumber
              </Text>
              <TouchableOpacity onPress={handleOpenSource} activeOpacity={0.7}>
                <Text
                  className="text-pink-400 text-sm"
                  numberOfLines={2}
                  ellipsizeMode="tail">
                  {image.source}
                </Text>
              </TouchableOpacity>
            </View>
          ) : null}

          {/* Info tambahan: dimensi & ukuran */}
          <View className="mb-2">
            <Text className="text-slate-500 text-xs font-semibold uppercase tracking-widest mb-1">
              Dimensi
            </Text>
            <Text className="text-slate-400 text-sm">
              {image.width} × {image.height} px
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  backButton: {
    position: 'absolute',
    left: 16,
    zIndex: 10,
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
});

export default DetailScreen;
