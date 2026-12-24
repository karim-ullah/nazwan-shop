"use client";

import { Button } from "@/components/ui/button";
import { LoaderCircleIcon, UploadIcon, XIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type UploadImagesBoxProps = {
  onImagesChange?: (urls: string[]) => void;
  onUploadingChange?: (isUploading: boolean) => void;
};

type UploadImage = {
  id: string;
  name: string;
  previewUrl: string;
  url?: string;
};

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const MAX_FILES = 10;
const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

const UploadImagesBox = ({
  onImagesChange,
  onUploadingChange,
}: UploadImagesBoxProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const imagesRef = useRef<UploadImage[]>([]);
  const [dragging, setDragging] = useState(false);
  const [images, setImages] = useState<UploadImage[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      imagesRef.current.forEach((image) => URL.revokeObjectURL(image.previewUrl));
    };
  }, []);

  const updateImages = (nextImages: UploadImage[]) => {
    imagesRef.current = nextImages;
    setImages(nextImages);
  };

  const setUploading = (uploading: boolean) => {
    setIsUploading(uploading);
    onUploadingChange?.(uploading);
  };

  const notifyUrlChange = (nextImages: UploadImage[]) => {
    onImagesChange?.(
      nextImages.flatMap((image) => (image.url ? [image.url] : [])),
    );
  };

  const uploadFiles = async (fileList: FileList | File[]) => {
    if (isUploading) return;

    setError("");
    const selectedFiles = Array.from(fileList);
    const invalidTypeFile = selectedFiles.find(
      (file) => !ALLOWED_IMAGE_TYPES.has(file.type),
    );
    const oversizedFile = selectedFiles.find(
      (file) => file.size > MAX_FILE_SIZE,
    );

    if (invalidTypeFile) {
      setError(`${invalidTypeFile.name} must be a JPG, PNG, or WebP image.`);
      return;
    }

    if (oversizedFile) {
      setError(`${oversizedFile.name} is larger than 5 MB.`);
      return;
    }

    if (imagesRef.current.length + selectedFiles.length > MAX_FILES) {
      setError(`You can upload up to ${MAX_FILES} product images.`);
      return;
    }

    if (selectedFiles.length === 0) return;

    const pendingImages = selectedFiles.map((file) => ({
      id: crypto.randomUUID(),
      name: file.name,
      previewUrl: URL.createObjectURL(file),
    }));
    updateImages([...imagesRef.current, ...pendingImages]);

    const body = new FormData();
    selectedFiles.forEach((file) => body.append("images", file));
    setUploading(true);

    try {
      const response = await fetch("/api/uploads/product-images", {
        method: "POST",
        body,
      });
      const result = (await response.json()) as {
        urls?: string[];
        error?: string;
      };

      if (!response.ok || !result.urls) {
        throw new Error(result.error || "Image upload failed.");
      }

      const urlById = new Map(
        pendingImages.map((image, index) => [image.id, result.urls?.[index]]),
      );
      const uploadedImages = imagesRef.current.map((image) => ({
        ...image,
        url: urlById.get(image.id) ?? image.url,
      }));
      updateImages(uploadedImages);
      notifyUrlChange(uploadedImages);
    } catch (uploadError) {
      pendingImages.forEach((image) => URL.revokeObjectURL(image.previewUrl));
      const pendingIds = new Set(pendingImages.map((image) => image.id));
      const remainingImages = imagesRef.current.filter(
        (image) => !pendingIds.has(image.id),
      );
      updateImages(remainingImages);
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "Image upload failed.",
      );
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const removeImage = (imageId: string) => {
    const imageToRemove = imagesRef.current.find(
      (image) => image.id === imageId,
    );
    if (imageToRemove) URL.revokeObjectURL(imageToRemove.previewUrl);

    const nextImages = imagesRef.current.filter(
      (image) => image.id !== imageId,
    );
    updateImages(nextImages);
    notifyUrlChange(nextImages);
  };

  return (
    <div className="space-y-4">
      <div
        onClick={() => !isUploading && inputRef.current?.click()}
        onDragOver={(event) => {
          event.preventDefault();
          if (!isUploading) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          void uploadFiles(event.dataTransfer.files);
        }}
        className={`space-y-5 rounded-xl border border-dashed bg-gray-50 p-5 ${
          isUploading ? "cursor-wait opacity-70" : "cursor-pointer"
        } ${dragging ? "border-primary bg-primary/5" : ""}`}
      >
        <div className="flex-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-accent p-3">
              {isUploading ? (
                <LoaderCircleIcon className="animate-spin" size={28} />
              ) : (
                <UploadIcon size={28} />
              )}
            </div>
            <div className="hidden md:block">
              <h4 className="text-lg">
                {isUploading
                  ? "Uploading images..."
                  : "Drag and drop images here"}
              </h4>
              <p>or browse from your files</p>
            </div>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="cursor-pointer"
            disabled={isUploading}
          >
            Browse Images
          </Button>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          hidden
          disabled={isUploading}
          onChange={(event) => {
            if (event.target.files) void uploadFiles(event.target.files);
          }}
        />
        <p>JPG, PNG or WebP. Up to 5 MB each. Recommended: 1200 × 1200 px.</p>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      {images.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {images.map((image) => (
            <div
              key={image.id}
              className="group relative aspect-square overflow-hidden rounded-lg border bg-muted"
            >
              <Image
                src={image.previewUrl}
                alt={image.name}
                fill
                unoptimized
                className="object-cover"
              />
              {!image.url && (
                <div className="absolute inset-0 grid place-items-center bg-black/35">
                  <LoaderCircleIcon className="animate-spin text-white" />
                </div>
              )}
              <button
                type="button"
                aria-label={`Remove ${image.name}`}
                disabled={isUploading}
                onClick={(event) => {
                  event.stopPropagation();
                  removeImage(image.id);
                }}
                className="absolute right-1.5 top-1.5 rounded-full bg-black/65 p-1 text-white opacity-100 transition-opacity disabled:cursor-not-allowed md:opacity-0 md:group-hover:opacity-100"
              >
                <XIcon className="size-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UploadImagesBox;
