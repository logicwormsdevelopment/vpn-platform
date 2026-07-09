export interface ApiError {
  code: string;
  message: string | string[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  error: ApiError | null;
  meta: {
    path: string;
    timestamp: string;
  };
}
