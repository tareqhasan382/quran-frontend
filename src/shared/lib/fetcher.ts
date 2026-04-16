import { z } from "zod";
import { apiClient } from "./api-client";

export async function fetchWithValidation<T>(
  endpoint: string,
  schema: z.ZodSchema<T>,
  options: RequestInit = {}
): Promise<T> {
  const data = await apiClient<unknown>(endpoint, options);
  
  const result = schema.safeParse(data);
  
  if (!result.success) {
    console.error("Zod Validation Error:", result.error.format());
    console.error("Data received:", JSON.stringify(data, null, 2));
    if (process.env.NODE_ENV === "production") {
      throw new Error(`Data validation failed for ${endpoint}`);
    }
    return data as T;
  }
  
  return result.data;
}
