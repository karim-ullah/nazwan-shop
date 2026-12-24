"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  productFormSchema,
  type ProductFormData,
  type ProductFormInputs,
} from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { PlusIcon, XIcon } from "lucide-react";
import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import UploadImagesBox from "./UploadImagesBox";
import { addProduct } from "@/lib/actions/products/products";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const ProductForm = () => {
  const router = useRouter()
  const [showVariantOptions, setShowVariantOptions] = useState(false);
  const [sizeInput, setSizeInput] = useState("");
  const [colorInput, setColorInput] = useState("");
  const [isUploadingImages, setIsUploadingImages] = useState(false);

  const {
    control,
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ProductFormInputs, unknown, ProductFormData>({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      title: "",
      shortDescription: "",
      description: "",
      images: [],
      price: "",
      comparePrice: "",
      sku: "",
      stock: "",
      status: "draft",
      category: "category",
      sizes: [],
      colors: [],
    },
  });

  const sizes = useWatch({ control, name: "sizes" }) ?? [];
  const colors = useWatch({ control, name: "colors" }) ?? [];

  const addVariantValue = (
    type: "sizes" | "colors",
    value: string,
    clearInput: () => void,
  ) => {
    const trimmedValue = value.trim();
    if (!trimmedValue) return;

    const currentValues = type === "sizes" ? sizes : colors;
    const alreadyExists = currentValues.some(
      (currentValue) =>
        currentValue.toLowerCase() === trimmedValue.toLowerCase(),
    );

    if (!alreadyExists) {
      setValue(type, [...currentValues, trimmedValue], {
        shouldDirty: true,
        shouldValidate: true,
      });
    }

    clearInput();
  };

  const removeVariantValue = (type: "sizes" | "colors", value: string) => {
    const currentValues = type === "sizes" ? sizes : colors;
    setValue(
      type,
      currentValues.filter((currentValue) => currentValue !== value),
      { shouldDirty: true, shouldValidate: true },
    );
  };

  const onSubmit = async(data: ProductFormData) => {
    // console.log("Product form data:", data);
    const res = await addProduct(data)
    console.log(res)
    if(res.success){
      toast.success('Product added')
      router.push('/dashboard/admin/products')

    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-5"
    >
      <div>
        {/* General Info */}
        <Card>
          <CardHeader>
            <CardTitle>General Info</CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <Field>
              <FieldLabel htmlFor="title">Title</FieldLabel>
              <Input
                id="title"
                placeholder="e.g Best panajabi from original cotton"
                aria-invalid={Boolean(errors.title)}
                {...register("title")}
              />
              {errors.title && <FieldError>{errors.title.message}</FieldError>}
            </Field>
            <Field>
              <FieldLabel htmlFor="short-description">
                Short Description
              </FieldLabel>
              <Textarea
                id="short-description"
                aria-invalid={Boolean(errors.shortDescription)}
                {...register("shortDescription")}
              />
              {errors.shortDescription && (
                <FieldError>{errors.shortDescription.message}</FieldError>
              )}
            </Field>
            <Field>
              <FieldLabel htmlFor="description">Description</FieldLabel>
              <Textarea
                id="description"
                aria-invalid={Boolean(errors.description)}
                {...register("description")}
              />
              {errors.description && (
                <FieldError>{errors.description.message}</FieldError>
              )}
            </Field>
          </CardContent>
        </Card>

        {/* Product Media */}

        <Card className="mt-5">
          <CardHeader>
            <CardTitle>Product Media</CardTitle>
            <CardDescription>
              <p>Upload images for the product.</p>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <UploadImagesBox
              onImagesChange={(urls) =>
                setValue("images", urls, {
                  shouldDirty: true,
                  shouldValidate: true,
                })
              }
              onUploadingChange={setIsUploadingImages}
            />
            {errors.images && <FieldError>{errors.images.message}</FieldError>}
          </CardContent>
        </Card>

        {/* Pricing */}
        <Card className="mt-5">
          <CardHeader>
            <CardTitle>Pricing</CardTitle>
            <CardDescription>
              <p>Set the price for the product.</p>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 items-center">
              <Field>
                <Label className="mb-2" htmlFor="price">
                  Price
                </Label>
                <Input
                  type="number"
                  id="price"
                  min="0"
                  step="any"
                  placeholder="Enter price"
                  aria-invalid={Boolean(errors.price)}
                  {...register("price")}
                />
                {errors.price && <FieldError>{errors.price.message}</FieldError>}
              </Field>

              <Field>
                <Label className="mb-2" htmlFor="compare-price">
                  Compare Price
                </Label>
                <Input
                  type="number"
                  id="compare-price"
                  min="0"
                  step="any"
                  placeholder="Enter compare price"
                  aria-invalid={Boolean(errors.comparePrice)}
                  {...register("comparePrice")}
                />
                {errors.comparePrice && (
                  <FieldError>{errors.comparePrice.message}</FieldError>
                )}
              </Field>
            </div>
          </CardContent>
        </Card>

        {/* Inventory */}

        <Card className="mt-5">
          <CardHeader>
            <CardTitle>Inventory</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 items-center">
              <Field>
                <Label className="mb-2" htmlFor="sku">
                  SKU
                </Label>
                <Input
                  type="text"
                  id="sku"
                  placeholder="Enter SKU"
                  aria-invalid={Boolean(errors.sku)}
                  {...register("sku")}
                />
                {errors.sku && <FieldError>{errors.sku.message}</FieldError>}
              </Field>

              <Field>
                <Label className="mb-2" htmlFor="stock">
                  Stock
                </Label>
                <Input
                  type="number"
                  id="stock"
                  min="0"
                  step="1"
                  placeholder="Enter stock quantity"
                  aria-invalid={Boolean(errors.stock)}
                  {...register("stock")}
                />
                {errors.stock && <FieldError>{errors.stock.message}</FieldError>}
              </Field>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right Side */}

      <div>
        {/* Product Status */}

        <Card>
          <CardHeader>
            <CardTitle>Product Status</CardTitle>
          </CardHeader>
          <CardContent>
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger
                    className={"w-full"}
                    aria-invalid={Boolean(errors.status)}
                  >
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              )}
            />
            {errors.status && <FieldError>{errors.status.message}</FieldError>}
          </CardContent>
          <CardFooter>
            <CardDescription>
              <p>
                This product won&apos;t be visible in your store untill you set its
                status to active
              </p>
            </CardDescription>
          </CardFooter>
        </Card>

        {/* Organization */}

        <Card className="mt-5 mb-5">
          <CardHeader>
            <CardTitle>Organization</CardTitle>
          </CardHeader>

          <CardContent>
            <div>
              <div className="w-full">
                <Label className="mb-2" htmlFor="category">
                  Category
                </Label>
                <Controller
                  name="category"
                  control={control}
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger
                        className={"w-full"}
                        aria-invalid={Boolean(errors.category)}
                      >
                        <SelectValue />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="category">Category</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.category && (
                  <FieldError>{errors.category.message}</FieldError>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Variants */}
        <Card>
          <CardHeader>
            <CardTitle>Variants</CardTitle>
            <CardDescription>
              Selling different sizes or colors? Add options for customers to
              choose from.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {showVariantOptions ? (
              <div className="space-y-5">
                <Field>
                  <FieldLabel htmlFor="size-option">Sizes</FieldLabel>
                  <div className="flex gap-2">
                    <Input
                      id="size-option"
                      value={sizeInput}
                      onChange={(event) => setSizeInput(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          event.preventDefault();
                          addVariantValue("sizes", sizeInput, () =>
                            setSizeInput(""),
                          );
                        }
                      }}
                      placeholder="e.g. S, M or XL"
                    />
                    <Button
                      type="button"
                      size="sm"
                      onClick={() =>
                        addVariantValue("sizes", sizeInput, () =>
                          setSizeInput(""),
                        )
                      }
                    >
                      Add
                    </Button>
                  </div>
                  {sizes.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {sizes.map((size) => (
                        <span
                          key={size}
                          className="inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1 text-sm"
                        >
                          {size}
                          <button
                            type="button"
                            onClick={() => removeVariantValue("sizes", size)}
                            aria-label={`Remove size ${size}`}
                            className="rounded-full text-muted-foreground hover:text-foreground"
                          >
                            <XIcon className="size-3.5" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </Field>

                <Field>
                  <FieldLabel htmlFor="color-option">Colors</FieldLabel>
                  <div className="flex gap-2">
                    <Input
                      id="color-option"
                      value={colorInput}
                      onChange={(event) => setColorInput(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          event.preventDefault();
                          addVariantValue("colors", colorInput, () =>
                            setColorInput(""),
                          );
                        }
                      }}
                      placeholder="e.g. Black or Blue"
                    />
                    <Button
                      type="button"
                      size="sm"
                      onClick={() =>
                        addVariantValue("colors", colorInput, () =>
                          setColorInput(""),
                        )
                      }
                    >
                      Add
                    </Button>
                  </div>
                  {colors.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {colors.map((color) => (
                        <span
                          key={color}
                          className="inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1 text-sm"
                        >
                          {color}
                          <button
                            type="button"
                            onClick={() => removeVariantValue("colors", color)}
                            aria-label={`Remove color ${color}`}
                            className="rounded-full text-muted-foreground hover:text-foreground"
                          >
                            <XIcon className="size-3.5" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </Field>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => setShowVariantOptions(false)}
                >
                  Done
                </Button>
              </div>
            ) : (
              <Button
                type="button"
                variant={"outline"}
                className={"w-full space-x-2 rounded-2xl cursor-pointer"}
                onClick={() => setShowVariantOptions(true)}
              >
                <PlusIcon />
                <span>Add option</span>
              </Button>
            )}
          </CardContent>
        </Card>

        <Button
          type="submit"
          className="mt-5 w-full cursor-pointer"
          disabled={isUploadingImages}
        >
          {isUploadingImages ? "Uploading images..." : "Submit"}
        </Button>
      </div>
    </form>
  );
};

export default ProductForm;
