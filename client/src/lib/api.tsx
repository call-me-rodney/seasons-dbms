import axios from "axios";

const baseURL = "http://localhost:8000/api";

export const apiClient = axios.create({
  baseURL: baseURL,
  headers: { "Content-Type": "application/json" },
});

export const fetchCrops = async () => {
    const response = await apiClient.get("/crops/");
    return response.data;
}
export const fetchLivestock = async () => {
    const response = await apiClient.get("/livestock/");
    return response.data;
}
export const fetchSales = async () => {
    const response = await apiClient.get("/sales/");
    return response.data;
}
export const fetchInventory = async () => {
    const response = await apiClient.get("/inventory/");
    return response.data;
}
export const fetchSuppliers = async () => {
    const response = await apiClient.get("/supplier/");
    return response.data;
}
export const fetchEquipment = async () => {
    const response = await apiClient.get("/equipment/");
    return response.data;
}

export const createCrop = (data: any) => apiClient.post("/crops/create/", data);
export const createLivestock = (data: any) => apiClient.post("/livestock/create/", data);
export const createSale = (data: any) => apiClient.post("/sales/create/", data);
export const createInventory = (data: any) => apiClient.post("/inventory/create/", data);
export const createSupplier = (data: any) => apiClient.post("/supplier/create/", data);
export const createEquipment = (data: any) => apiClient.post("/equipment/create/", data);