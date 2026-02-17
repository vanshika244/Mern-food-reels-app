const ImageKit = require("imagekit");
require("dotenv").config();

if (!process.env.IMAGEKIT_PUBLIC_KEY) {
  throw new Error("IMAGEKIT_PUBLIC_KEY missing in .env");
}

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

async function uploadImage(file, fileName) {
  if (!file || !fileName) {
    throw new Error("file and fileName are required for upload");
  }

  const response = await imagekit.upload({
    file: file,
    fileName: fileName
  });

  return response;
}

module.exports = { uploadImage };
