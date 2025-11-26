export class ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;

  constructor(data: T, success = true, message?: string) {
    this.data = data;
    this.success = success;
    this.message = message;
  }

  static success<T>(data: T, message?: string): ApiResponse<T> {
    return new ApiResponse(data, true, message);
  }

  static error<T>(data: T, message: string): ApiResponse<T> {
    return new ApiResponse(data, false, message);
  }
}
