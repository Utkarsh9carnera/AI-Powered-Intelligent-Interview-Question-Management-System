import api from "./api";
import type {
  Metadata,
  CreateMetadataRequest,
  UpdateMetadataRequest,
  FilterOptions,
} from "../types/metadata";

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
const getFilterOptions = () =>
  api.get<ApiResponse<FilterOptions>>(
    "/metadata/filter-options"
  );
const getMetadata = () =>
  api.get<ApiResponse<Metadata[]>>("/metadata");

const createMetadata = (
  data: CreateMetadataRequest
) =>
  api.post<ApiResponse<Metadata>>(
    "/metadata",
    data
  );

const updateMetadata = (
  id: string,
  data: UpdateMetadataRequest
) =>
  api.put<ApiResponse<Metadata>>(
    `/metadata/${id}`,
    data
  );

const deleteMetadata = (id: string) =>
  api.delete<ApiResponse<void>>(
    `/metadata/${id}`
  );

export type {
  CreateMetadataRequest,
  UpdateMetadataRequest,
};

export default {
  getMetadata,
  getFilterOptions,
  createMetadata,
  updateMetadata,
  deleteMetadata,
};