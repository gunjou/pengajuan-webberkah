import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createPurchaseRequest,
  deletePurchaseRequest,
  getMySummary,
  getPurchaseRequest,
  getPurchaseRequestHistory,
  getPurchaseRequests,
  updatePurchaseRequest,
} from "../api/purchaseRequests";

export const useMySummary = () =>
  useQuery({ queryKey: ["purchase-requests", "my-summary"], queryFn: getMySummary });

/** Tanpa `id` membuat pengajuan baru; dengan `id` mengubah pengajuan tersebut. */
export const useSavePurchaseRequest = (id, options) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body) => (id ? updatePurchaseRequest(id, body) : createPurchaseRequest(body)),
    ...options,
    onSuccess: (...args) => {
      queryClient.invalidateQueries({ queryKey: ["purchase-requests"] });
      options?.onSuccess?.(...args);
    },
  });
};

export const usePurchaseRequest = (id) =>
  useQuery({
    queryKey: ["purchase-requests", "detail", id],
    queryFn: () => getPurchaseRequest(id),
    enabled: /^\d+$/.test(id),
  });

export const useDeletePurchaseRequest = (id, options) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => deletePurchaseRequest(id),
    ...options,
    onSuccess: (...args) => {
      // Detail dibuang, bukan dimuat ulang: datanya sudah tidak ada.
      queryClient.removeQueries({ queryKey: ["purchase-requests", "detail", id] });
      queryClient.invalidateQueries({ queryKey: ["purchase-requests"] });
      options?.onSuccess?.(...args);
    },
  });
};

export const usePurchaseRequests = (params, options) =>
  useQuery({
    queryKey: ["purchase-requests", "list", params],
    queryFn: () => getPurchaseRequests(params),
    placeholderData: keepPreviousData,
    ...options,
  });

export const usePurchaseRequestHistory = (params, options) =>
  useQuery({
    queryKey: ["purchase-requests", "history", params],
    queryFn: () => getPurchaseRequestHistory(params),
    placeholderData: keepPreviousData,
    ...options,
  });
