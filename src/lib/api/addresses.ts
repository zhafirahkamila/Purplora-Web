import { apiDelete, apiGet, apiPost, apiPut } from "./client";
import { addressToDTO, mapAddress } from "./mappers";
import type { AddressDTO } from "./types";
import type { Address, AddressInput } from "@/lib/types";

export async function list(): Promise<Address[]> {
  const res = await apiGet<AddressDTO[]>("/addresses");
  return (res ?? []).map(mapAddress);
}

export async function get(id: number): Promise<Address> {
  return mapAddress(await apiGet<AddressDTO>(`/addresses/${id}`));
}

export async function create(input: AddressInput): Promise<{ id: number }> {
  return apiPost<{ id: number }>("/addresses", {
    ...addressToDTO(input),
    is_default: input.isDefault ?? false,
  });
}

export async function update(id: number, input: AddressInput): Promise<null> {
  return apiPut<null>(`/addresses/${id}`, {
    ...addressToDTO(input),
    is_default: input.isDefault ?? false,
  });
}

export async function remove(id: number): Promise<null> {
  return apiDelete<null>(`/addresses/${id}`);
}

export async function setDefault(id: number): Promise<null> {
  return apiPut<null>(`/addresses/${id}/default`);
}
