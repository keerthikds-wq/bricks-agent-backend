// the one picture store, set up and loaded on first use (config.js)
const { cloudinary } = require("../config");

/**
 * Upload a file (local path, URL, or base64 data URI) to Cloudinary.
 * Returns { url, id } on success.
 */
const uploads = (file, folder) => {
    return new Promise((resolve, reject) => {
        cloudinary.uploader.upload(file, { resource_type: "auto", folder }, (error, result) => {
            if (error) return reject(error);
            resolve({ url: result.secure_url, id: result.public_id });
        });
    });
};

module.exports = { get uploader() { return cloudinary.uploader; }, uploads };
