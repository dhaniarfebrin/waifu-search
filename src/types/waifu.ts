export interface WaifuArtist {
  creatorId: number | null;
  deviantArt: string | null;
  id: number;
  imageCount: number;
  name: string;
  patreon: string | null;
  pixiv: string | null;
  reviewStatus: string;
  twitter: string | null;
}

export interface WaifuTag {
  creatorId: number | null;
  description: string;
  id: number;
  imageCount: number;
  name: string;
  reviewStatus: string;
  slug: string;
}

export interface WaifuImage {
  addedToAlbumAt: string | null;
  albums: string[];
  artists: WaifuArtist[];
  byteSize: number;
  dominantColor: string;
  extension: string;
  favorites: number;
  height: number;
  id: number;
  isAnimated: boolean;
  isNsfw: boolean;
  likedAt: string | null;
  perceptualHash: string;
  reviewStatus: string;
  source: string;
  tags: WaifuTag[];
  uploadedAt: string;
  uploaderId: number | null;
  url: string;
  width: number;
}

export interface WaifuImagesResponse {
  defaultPageSize: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  items: WaifuImage[];
  maxPageSize: number;
  pageNumber: number;
  totalCount: number;
  totalPages: number;
}

export type WaifuOrientation = 'ALL' | 'LANDSCAPE' | 'PORTRAIT';
export type WaifuOrderBy = 'Random' | 'Favorites' | 'UploadedAt';

export interface WaifuQueryParams {
  isNsfw?: 'False' | 'True';
  orientation?: WaifuOrientation;
  orderBy?: WaifuOrderBy;
  pageSize?: number;
}
