// src/services/FileService.ts
import axiosInstance from "../utils/AxiosInstance";

export interface UploadResponse {
  file_id: string;
  url: string;
}

export interface FileUrlResponse {
  url: string;
}

const FileService = {
  // Upload file lên server
  uploadPicture: (file: File): Promise<UploadResponse> => {
    const formData = new FormData();
    formData.append("file", file);

    return axiosInstance
      .post("/file/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((res) => res.data as UploadResponse);
  },

  // Lấy URL của file từ file_id
  getFileUrl: (fileId: string): Promise<FileUrlResponse> => {
    return axiosInstance
      .get(`/file/${fileId}`)
      .then((res) => res.data as FileUrlResponse);
  },
};

export default FileService;