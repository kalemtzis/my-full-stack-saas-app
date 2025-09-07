"use client";
import {CldImage, CldUploadWidget} from "next-cloudinary";
import toast from "react-hot-toast";
import {PlusIcon} from "lucide-react";
import {dataUrl, getImageSize} from "@/lib/utils";
import {PlaceholderValue} from "next/dist/shared/lib/get-img-props";

interface MediaUploaderProps {
  onValueChange: (value: string) => void;
  setImage: React.Dispatch<any>;
  publicId: string;
  image: any;
  type: string;
}

const MediaUploader = ({
                         onValueChange,
                         setImage,
                         image,
                         publicId,
                         type,
                       }: MediaUploaderProps) => {
  const onUploadSuccessHandler = (result: any) => {
    setImage((prev: any) => ({
      ...prev,
      publicId: result.info.public_id,
      width: result.info.width,
      height: result.info.height,
      secureUrl: result.info.secure_url,
    }));

    onValueChange(result.info.public_id);
    toast.success("Image uploaded successfully");
  };

  const onUploadErrorHandler = () => {
    toast.error("Something went wrong while uploading");
  };

  return (
    <CldUploadWidget
      uploadPreset="ai_power"
      options={{
        multiple: false,
        resourceType: "image",
      }}
      onSuccess={onUploadSuccessHandler}
      onError={onUploadErrorHandler}
    >
      {({open}) => (
        <div className="flex flex-col">
          <h3 className="text-white">Original</h3>

          {publicId ? (
            <div className="cursor-pointer overflow-hidden rounded-[10px] flex items-center justify-center">
              <CldImage
                width={Math.min(getImageSize(type, image, "width"), 500)}
                height={Math.min(getImageSize(type, image, "height"), 500)}
                src={publicId}
                alt="image"
                sizes={"(max-width: 767px) 100vw, 50vw"}
                placeholder={dataUrl as PlaceholderValue}
                className="media-uploader_cldImage"
              />
            </div>
          ) : (
            <div
              className="media-uploader_cta"
              onClick={() => open()}
            >
              <div className="media-uploader_cta-image">
                {/*<Image src="" alt="Add image" width={24} height={24} />*/}
                <PlusIcon className="text-muted-foreground"/>
              </div>
              <p className="p-14 cursor-pointer text-muted-foreground">
                Click here to upload image
              </p>
            </div>
          )}
        </div>
      )}
    </CldUploadWidget>
  );
};

export default MediaUploader;
