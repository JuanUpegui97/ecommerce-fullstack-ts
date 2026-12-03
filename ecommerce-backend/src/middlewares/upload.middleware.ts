import upload from "../config/multer.js";

export const uploadImagen = upload.array("imagen", 10);