'use client'
import {CldImage, CldUploadWidget} from "next-cloudinary";
import toast from "react-hot-toast";
import {ImageIcon} from "lucide-react";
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
    }))

    onValueChange(result.info.public_id)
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
      {({ open }) => (
        <div className="flex flex-col gap-4">
          <h3 className="text-white">Original</h3>

          {publicId ? (
            <div className='cursor-pointer overflow-hidden rounded-[10px]'>
              <CldImage
                width={getImageSize(type, image, 'width')}
                height={getImageSize(type, image, 'height')}
                src={publicId}
                alt='image'
                sizes={'(max-width: 767px) 100vw, 50vw'}
                placeholder={dataUrl as PlaceholderValue}
                className='media-uploader_cldImage'
              />
            </div>
          ) : (
            <div className="border-1 border-muted-foreground p-4 rounded-md" onClick={() => open()}>
              <div className="">
                {/*<Image src="" alt="Add image" width={24} height={24} />*/}
                <ImageIcon className='text-muted-foreground' />
              </div>
              <p className="p-14 cursor-pointer text-muted-foreground">Click here to upload image</p>
            </div>
          )}
        </div>
      )}
    </CldUploadWidget>
  );
};

export default MediaUploader;
