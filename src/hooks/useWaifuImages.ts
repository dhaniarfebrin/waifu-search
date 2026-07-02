import { useInfiniteQuery } from '@tanstack/react-query';
import axiosClient from '../api/axiosClient';
import type { WaifuImagesResponse, WaifuQueryParams } from '../types/waifu';

const PAGE_SIZE = 30;

async function fetchWaifuImages(
  params: WaifuQueryParams,
  page: number,
): Promise<WaifuImagesResponse> {
  const response = await axiosClient.get<WaifuImagesResponse>('/images', {
    params: {
      isNsfw: params.isNsfw ?? 'False',
      orientation: params.orientation ?? 'ALL',
      orderBy: params.orderBy ?? 'RANDOM',
      page,
      pageSize: params.pageSize ?? PAGE_SIZE,
    },
  });
  return response.data;
}

export function useWaifuImages(params: WaifuQueryParams = {}) {
  return useInfiniteQuery({
    queryKey: ['waifuImages', params],
    queryFn: ({ pageParam }) => fetchWaifuImages(params, pageParam as number),
    initialPageParam: 1,
    getNextPageParam: lastPage => {
      if (lastPage.hasNextPage) {
        return lastPage.pageNumber + 1;
      }
      return undefined;
    },
    staleTime: 1000 * 60 * 5, // 5 menit
  });
}
