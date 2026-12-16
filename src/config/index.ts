/* eslint-disable @typescript-eslint/no-non-null-assertion */
import dotenv from 'dotenv';
dotenv.config();

const config = {
  MONGO_URI: process.env.MONGO_URI! as string,
  NODE_ENV: process.env.NODE_ENV! as string,
  REDIS_HOST: process.env.REDIS_HOST! as string,
  REDIS_PORT: process.env.REDIS_PORT! as string,
  REDIS_USERNAME: process.env.REDIS_USERNAME || undefined,
  REDIS_PASSWORD: process.env.REDIS_PASSWORD || undefined,
  PORT: process.env.PORT! as string,
  ADMIN_JWT_SECRET: process.env.ADMIN_JWT_SECRET! as string,
  ACCESS_TOKEN_EXPIRY: process.env.ACCESS_TOKEN_EXPIRY! as string,
  R2_ACCOUNT_ID: process.env.R2_ACCOUNT_ID! as string,
  R2_ACCESS_KEY_ID: process.env.R2_ACCESS_KEY_ID! as string,
  R2_SECRET_ACCESS_KEY: process.env.R2_SECRET_ACCESS_KEY! as string,
  R2_BUCKET_NAME: process.env.R2_BUCKET_NAME! as string,
  R2_PUBLIC_URL: process.env.R2_PUBLIC_URL! as string,


  SERVER_NAME: `${process.env.SERVER_NAME}-${process.env.NODE_ENV}`! as string,
  ADMIN_JWT_CACHE_ENCRYPTION_KEY: process.env.ADMIN_JWT_CACHE_ENCRYPTION_KEY! as string,
  DEFAULT_COUNTRY_CODE: 'IN',
};

export default config;
