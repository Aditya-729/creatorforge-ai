import axios, { AxiosError } from "axios";
import {
  GenerateRequest,
  GenerateResponse,
  RefineRequest,
  RefineResponse,
  StylePreset,
  ApiResponse,
} from "../types";

const api = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
  timeout: 45000,
});

function extractError(err: unknown): string {
  if (err instanceof AxiosError) {
    const data = err.response?.data as ApiResponse<unknown> | undefined;
    if (data?.error?.message) return data.error.message;
    if (err.code === "ECONNABORTED") return "Request timed out. The AI is taking too long — please try again.";
    if (err.code === "ERR_NETWORK") return "Cannot connect to server. Make sure the backend is running.";
    return err.message;
  }
  return "An unexpected error occurred";
}

export async function generateContent(req: GenerateRequest): Promise<GenerateResponse> {
  try {
    const res = await api.post<ApiResponse<GenerateResponse>>("/generate", req);
    if (!res.data.data) throw new Error("Empty response from server");
    return res.data.data;
  } catch (err) {
    throw new Error(extractError(err));
  }
}

export async function refineContent(req: RefineRequest): Promise<RefineResponse> {
  try {
    const res = await api.post<ApiResponse<RefineResponse>>("/refine", req);
    if (!res.data.data) throw new Error("Empty response from server");
    return res.data.data;
  } catch (err) {
    throw new Error(extractError(err));
  }
}

export async function fetchStyles(): Promise<StylePreset[]> {
  try {
    const res = await api.get<ApiResponse<StylePreset[]>>("/styles");
    return res.data.data ?? [];
  } catch (err) {
    throw new Error(extractError(err));
  }
}

export async function checkHealth(): Promise<boolean> {
  try {
    await api.get("/health");
    return true;
  } catch {
    return false;
  }
}
