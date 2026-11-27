import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv'
import sharp from 'sharp'
import fs from 'fs/promises';
dotenv.config();
 cloudinary.config({ 
        cloud_name: process.env.cloud_name, 
        api_key: process.env.Api_key, 
        api_secret: process.env.Api_secret
    });
export const single_img_url = async (path) => {
    try{
        const compressPath = `./uploads/compressed-${Date.now()}.webp`;

        await sharp(path).resize({width:1200,withoutEnlargement:true})
           .webp({quality:60}).toFile(compressPath);

         const uploadResult = await cloudinary.uploader.upload(compressPath, {resource_type:"image"});
         await fs.unlink(compressPath);

         console.log("Original:",path);
         console.log("upload Result",uploadResult.secure_url);
         return uploadResult;

    }
    catch (err) {
        console.log(err.mesage)};
};

export const multiple_img_url =async (paths) => {
    try{
        const uploadResult = await Process.all(path.map(async(path) => {
            const compressPath = `./upload/compressed-${Date.now()}-${Math.random().toString(36).substring(2,15)}.webp`

        }));
        return uploadResult;

    }
    catch (err) {
        console.log(err.mesage);
        throw err;

    }
};

export const  delete_img_url =async (publicId) => {
    try{
        const deleteResult = await cloudinary.uploader.destroy(publicId,{resource_type:"image"});
        return deleteResult;
    }
    catch (err) {
        console.log(err.message);
        throw err;
    }
};