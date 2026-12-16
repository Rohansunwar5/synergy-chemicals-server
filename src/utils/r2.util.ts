import { S3Client, PutObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import { randomUUID } from 'crypto';
import path from 'path';
import { InternalServerError } from '../errors/internal-server.error';
import config from '../config';

const FOLDER = 'synergy-chemicals';

const r2 = new S3Client({
  region: 'auto',
  endpoint: `https://${config.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: config.R2_ACCESS_KEY_ID,
    secretAccessKey: config.R2_SECRET_ACCESS_KEY,
  },
});

const publicBaseUrl = () => config.R2_PUBLIC_URL.replace(/\/+$/, '');

export const uploadToR2 = async (file: Express.Multer.File): Promise<string> => {
  const ext = path.extname(file.originalname).toLowerCase();
  const key = `${FOLDER}/${Date.now()}-${randomUUID()}${ext}`;

  try {
    await r2.send(
      new PutObjectCommand({
        Bucket: config.R2_BUCKET_NAME,
        Key: key,
        Body: file.buffer,
        ContentType: file.mimetype,
      })
    );
  } catch (error) {
    console.error('R2 upload error:', error);
    throw new InternalServerError('Failed to upload image to R2');
  }

  return `${publicBaseUrl()}/${key}`;
};

export const deleteFromR2 = async (url: string): Promise<void> => {
  const base = `${publicBaseUrl()}/`;
  if (!url.startsWith(base)) return;
  const key = url.slice(base.length);

  try {
    await r2.send(new DeleteObjectCommand({ Bucket: config.R2_BUCKET_NAME, Key: key }));
  } catch (error) {
    console.error('R2 delete error:', error);
    throw new InternalServerError('Failed to delete image from R2');
  }
};
