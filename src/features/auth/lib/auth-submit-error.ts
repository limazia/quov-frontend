import axios from "axios";

export function getAuthSubmitErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    if (status === 404) {
      return "Endpoint ainda não disponível (404).";
    }
    const data = error.response?.data as { message?: string } | undefined;
    if (data?.message && typeof data.message === "string") {
      return data.message;
    }
    return error.message || "Falha na requisição.";
  }
  if (error instanceof Error) {
    return error.message;
  }
  return "Erro inesperado.";
}
