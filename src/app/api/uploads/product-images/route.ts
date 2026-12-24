import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const MAX_FILES = 10;
const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

const getR2Config = () => {
  const config = {
    accountId: process.env.R2_ACCOUNT_ID,
    accessKeyId: process.env.R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
    bucketName: process.env.R2_BUCKET_NAME,
    publicUrl: process.env.R2_PUBLIC_URL,
  };

  const missingVariables = Object.entries(config)
    .filter(([, value]) => !value)
    .map(([name]) => name);

  if (missingVariables.length > 0) {
    throw new Error(
      `Missing R2 configuration: ${missingVariables.join(", ")}`,
    );
  }

  return config as Record<keyof typeof config, string>;
};

const createObjectKey = (file: File) => {
  const extensionByType: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
  };
  const now = new Date();

  return [
    "products",
    now.getUTCFullYear(),
    String(now.getUTCMonth() + 1).padStart(2, "0"),
    `${crypto.randomUUID()}.${extensionByType[file.type]}`,
  ].join("/");
};

const createPublicUrl = (baseUrl: string, objectKey: string) => {
  const normalizedBaseUrl = baseUrl.replace(/\/+$/, "");
  const encodedKey = objectKey.split("/").map(encodeURIComponent).join("/");

  return `${normalizedBaseUrl}/${encodedKey}`;
};

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const images = formData
      .getAll("images")
      .filter((entry): entry is File => entry instanceof File);

    if (images.length === 0) {
      return Response.json(
        { error: "Select at least one image to upload." },
        { status: 400 },
      );
    }

    if (images.length > MAX_FILES) {
      return Response.json(
        { error: `You can upload up to ${MAX_FILES} images at once.` },
        { status: 400 },
      );
    }

    for (const image of images) {
      if (!ALLOWED_IMAGE_TYPES.has(image.type)) {
        return Response.json(
          { error: `${image.name} must be a JPG, PNG, or WebP image.` },
          { status: 400 },
        );
      }

      if (image.size > MAX_FILE_SIZE) {
        return Response.json(
          { error: `${image.name} is larger than 5 MB.` },
          { status: 400 },
        );
      }
    }

    const config = getR2Config();
    const r2 = new S3Client({
      region: "auto",
      endpoint: `https://${config.accountId}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId: config.accessKeyId,
        secretAccessKey: config.secretAccessKey,
      },
    });

    const urls = await Promise.all(
      images.map(async (image) => {
        const key = createObjectKey(image);

        await r2.send(
          new PutObjectCommand({
            Bucket: config.bucketName,
            Key: key,
            Body: new Uint8Array(await image.arrayBuffer()),
            ContentType: image.type,
            CacheControl: "public, max-age=31536000, immutable",
          }),
        );

        return createPublicUrl(config.publicUrl, key);
      }),
    );

    return Response.json({ urls });
  } catch (error) {
    console.error("R2 image upload failed:", error);

    return Response.json(
      { error: "The images could not be uploaded. Please try again." },
      { status: 500 },
    );
  }
}
