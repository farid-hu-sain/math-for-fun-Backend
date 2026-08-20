import { BadRequestException } from "@nestjs/common";
import { MulterOptions } from "@nestjs/platform-express/multer/interfaces/multer-options.interface";
import { diskStorage } from "multer";
import { extname } from "path";
import { v4 as uuidv4 } from "uuid"; // "uuid" udah ada di package.json lo, gak perlu install lagi

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 2 MB

export const avatarMulterOptions: MulterOptions = {
  storage: diskStorage({
    // Folder ini dibuat relatif ke root project (tempat lo jalanin "npm run start:dev").
    // Pastikan folder "uploads/avatars" ada, atau Multer akan error kalau foldernya belum dibuat.
    destination: "./uploads/avatars",

    filename: (_req, file, callback) => {
      // Nama file di-generate ulang pakai UUID, BUKAN nama asli dari user.
      // Ini penting: mencegah 2 user upload file dengan nama sama
      // saling menimpa, dan mencegah nama file yang aneh/berbahaya
      // (path traversal, karakter spesial, dll) masuk ke filesystem.
      const uniqueName = `${uuidv4()}${extname(file.originalname)}`;
      callback(null, uniqueName);
    },
  }),

  fileFilter: (_req, file, callback) => {
    if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      callback(
        new BadRequestException(
          "Hanya file gambar (JPEG/PNG/WEBP) yang diperbolehkan.",
        ),
        false,
      );
      return;
    }

    callback(null, true);
  },

  limits: {
    fileSize: MAX_FILE_SIZE_BYTES,
  },
};