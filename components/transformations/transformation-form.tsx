"use client";

import z from "zod";
import {Form} from "../ui/form";
import {useForm} from "react-hook-form";
import {Button} from "../ui/button";
import {zodResolver} from "@hookform/resolvers/zod";
import {
  aspectRatioOptions,
  defaultValues,
  transformationTypes,
} from "@/constants";
import {
  AddImageParams,
  TransformationFormProps,
  Transformations,
} from "@/types";
import CustomFormField from "./custom-form-field";
import {Input} from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {useState, useTransition} from "react";
import {AspectRatioKey, debounce, deepMergeObjects} from "@/lib/utils";
import MediaUploader from "./media-uploader";
import TransformImage from "@/components/transformations/transform-image";
import {getCldImageUrl} from "next-cloudinary";
import {addImage, updateImage} from "@/lib/image.actions";
import {useRouter} from "next/navigation";

export const formSchema = z.object({
  title: z.string(),
  aspectRatio: z.string().optional(),
  color: z.string().optional(),
  prompt: z.string().optional(),
  publicId: z.string(),
});

const TransformationForm = ({
                              action,
                              data = null,
                              userId,
                              type,
                              creditBalance,
                              config = null,
                            }: TransformationFormProps) => {
  const transformationType = transformationTypes[type];
  const [image, setImage] = useState(data);
  const [newTranformation, setNewTransformation] =
    useState<Transformations | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isTransforming, setIsTransforming] = useState(false);
  const [transformationConfig, setTransformationConfig] = useState(config);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const initialValues =
    data && action === "Update"
      ? {
        title: data?.title,
        aspectRatio: data?.aspectRatio,
        color: data?.color,
        prompt: data?.prompt,
        publicId: data?.publicId,
      }
      : defaultValues;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: initialValues,
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);

    if (data || image) {
      const transformationUrl = getCldImageUrl({
        width: image?.width,
        height: image?.height,
        src: image?.publicId || '',
        ...transformationConfig,
      });

      const imageData = {
        title: values.title,
        publicId: image?.publicId || "",
        transformationType: type,
        width: image?.width || 0,
        height: image?.height || 0,
        config: transformationConfig,
        secureUrl: image?.secureUrl || "",
        transformationUrl: transformationUrl,
        aspectRatio: values.aspectRatio,
        prompt: values.prompt,
        color: values.color,
      };

      if (action === "Add") {
        try {
          const newImage = await addImage({
            image: imageData,
            userId: userId,
            path: "/dashboard",
          });

          if (newImage) {
            form.reset();
            setImage(data);
            router.push(`/transformations/${newImage._id}`);
          }
        } catch (error) {
          console.log(error);
        }
      }

      if (action === "Update") {
        try {
          const {updatedImage, id} = await updateImage({
            image: {
              ...imageData,
              _id: data?.id || "",
            },
            userId: userId,
            path: `/transformations/${data?.id}`,
          });

          if (updatedImage) {
            router.push(`/transformations/${id}`);
          }
        } catch (error) {
          console.error(error);
        }
      }
    }

    setIsSubmitting(false);
  };

  const onSelectFieldHandler = (
    value: string,
    onChangeField: (value: string) => void
  ) => {
    const {aspectRatio, width, height} =
      aspectRatioOptions[value as AspectRatioKey];

    setImage((prev: any) => ({
      ...prev,
      aspectRatio: aspectRatio,
      width: width,
      height: height,
    }));

    setNewTransformation(transformationType.config);

    return onChangeField(value);
  };

  const onInputChangeHandler = (
    fieldName: string,
    value: string,
    type: string,
    onChangeField: (value: string) => void
  ) => {
    debounce(() => {
    }, 1000);

    setNewTransformation((prev: any) => ({
      ...prev,
      [type]: {
        ...prev?.[type],
        [fieldName === "prompt" ? "prompt" : "to"]: value,
      },
    }));

    return onChangeField(value);
  };

  // TODO: update user credits
  const onTransformHandler = async () => {
    setIsTransforming(true);
    setTransformationConfig(
      deepMergeObjects(newTranformation, transformationConfig)
    );

    setNewTransformation(null);

    startTransition(async () => {
    });
  };

  return (
    <div
      className="rounded-2xl p-8 shadow-xl max-w-[95vw] md:max-w-[90vw] lg:max-w-[80vw] bg-gray-800/80 max-h-[90vh]">
      <Form {...form}>
        <form className="flex flex-col flex-1 pr-2 overflow-y-auto" onSubmit={form.handleSubmit(onSubmit)}>
          <CustomFormField
            control={form.control}
            name="title"
            formLabel="Image Title"
            className="w-full text-white gap-3"
            render={({field}) => (
              <Input
                {...field}
                className="rounded-md border-muted-foreground"
              />
            )}
          />

          {type === "fill" && (
            <CustomFormField
              control={form.control}
              name="aspectRatio"
              formLabel="Aspect Ratio"
              className="w-full text-white gap-3 mt-4"
              render={({field}) => (
                <Select
                  onValueChange={(value) =>
                    onSelectFieldHandler(value, field.onChange)
                  }
                >
                  <SelectTrigger className="border-muted-foreground">
                    <SelectValue placeholder="Select size"/>
                  </SelectTrigger>
                  <SelectContent className="bg-gray-600 border-none text-white">
                    {Object.keys(aspectRatioOptions).map((key) => (
                      <SelectItem key={key} value={key}>
                        {aspectRatioOptions[key as AspectRatioKey].label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          )}

          {(type === "remove" || type === "recolor") && (
            <div className='space-y-4 text-white'>
              <CustomFormField
                control={form.control}
                name="prompt"
                formLabel={
                  type === "remove" ? "Object to remove" : "Object to recolor"
                }
                className="w-full"
                render={({field}) => (
                  <Input
                    className='border-muted-foreground'
                    value={field.value}
                    onChange={(e) =>
                      onInputChangeHandler(
                        "prompt",
                        e.target.value,
                        type,
                        field.onChange
                      )
                    }
                  />
                )}
              />

              {type === "recolor" && (
                <CustomFormField
                  control={form.control}
                  name="color"
                  formLabel="Replacement Color"
                  className="w-full"
                  render={({field}) => (
                    <Input
                      className='border-muted-foreground'
                      value={field.value}
                      onChange={(e) =>
                        onInputChangeHandler(
                          "color",
                          e.target.value,
                          "recolor",
                          field.onChange
                        )
                      }
                    />
                  )}
                />
              )}
            </div>
          )}

          <div className="media-uploader-field">
            <CustomFormField
              control={form.control}
              name="publicId"
              className="flex flex-row w-full"
              render={({field}) => (
                <MediaUploader
                  onValueChange={field.onChange}
                  setImage={setImage}
                  publicId={field.value}
                  image={image}
                  type={type}
                />
              )}
            />

            <TransformImage
              image={image}
              type={type}
              title={form.getValues().title}
              isTrasforming={isTransforming}
              setIsTrasforming={setIsTransforming}
              transformationConfig={transformationConfig}
            />
          </div>

          <div className="flex flex-col gap-4">
            <Button
              type="button"
              className="capitalize w-full rounded-xl text-white"
              disabled={isTransforming || newTranformation === null}
              onClick={onTransformHandler}
            >
              {isTransforming ? "Transforming..." : "Apply Transformation"}
            </Button>
            <Button
              type="submit"
              className="capitalize w-full rounded-xl text-white"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Save Image"}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default TransformationForm;
