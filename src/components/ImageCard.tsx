import React, { useState } from 'react';
import { Dimensions, Pressable, StyleSheet, View } from 'react-native';
import FastImage from 'react-native-fast-image';
import type { WaifuImage } from '../types/waifu';

const SCREEN_WIDTH = Dimensions.get('window').width;
const COLUMN_COUNT = 2;
const CARD_MARGIN = 4;
const CARD_WIDTH = (SCREEN_WIDTH - CARD_MARGIN * (COLUMN_COUNT + 1) * 2) / COLUMN_COUNT;

interface ImageCardProps {
  item: WaifuImage;
  onPress: (item: WaifuImage) => void;
}

function ImageCard({ item, onPress }: ImageCardProps): React.JSX.Element {
  const [isLoaded, setIsLoaded] = useState(false);

  // Hitung tinggi card proporsional berdasarkan aspect ratio gambar
  const aspectRatio = item.width && item.height ? item.width / item.height : 1;
  const cardHeight = CARD_WIDTH / aspectRatio;

  return (
    <Pressable
      onPress={() => onPress(item)}
      style={({ pressed }) => [{ opacity: pressed ? 0.85 : 1 }]}>
      <View
        style={[
          styles.card,
          {
            width: CARD_WIDTH,
            height: cardHeight,
            // Skeleton loading: gunakan dominantColor sebagai background placeholder
            backgroundColor: item.dominantColor ?? '#1e293b',
          },
        ]}>
        <FastImage
          style={StyleSheet.absoluteFill}
          source={{
            uri: item.url,
            priority: FastImage.priority.normal,
          }}
          resizeMode={FastImage.resizeMode.cover}
          onLoad={() => setIsLoaded(true)}
        />
        {/* Overlay tipis saat gambar belum selesai dimuat */}
        {!isLoaded && (
          <View
            style={[
              StyleSheet.absoluteFill,
              { backgroundColor: item.dominantColor ?? '#1e293b', opacity: 0.8 },
            ]}
          />
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    margin: CARD_MARGIN,
    borderRadius: 8,
    overflow: 'hidden',
  },
});

export default ImageCard;
