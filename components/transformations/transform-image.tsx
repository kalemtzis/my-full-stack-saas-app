import {TransformedImageProps} from "@/types";
import {DownloadIcon, Loader} from "lucide-react";
import {dataUrl, debounce, getImageSize} from "@/lib/utils";
import {PlaceholderValue} from "next/dist/shared/lib/get-img-props";
import {CldImage} from "next-cloudinary";

const TransformImage = ({
                          image,
                          type,
                          title,
                          transformationConfig,
                          isTrasforming,
                          setIsTrasforming,
                          hasDownload = false,
                        }: TransformedImageProps) => {
  const downloadHandler = () => {
  };

  return (
    <div className="flex flex-col">
      <div className="flex-between">
        <h3 className="text-white">Transformed</h3>

        {hasDownload && (
          <button className="" onClick={(e) => downloadHandler()}>
            <DownloadIcon className="text-white"/>
          </button>
        )}
      </div>

      {image?.publicId && transformationConfig ? (
        <div className="relative flex items-center justify-center overflow-hidden">
          <CldImage
            width={Math.min(getImageSize(type, image, "width"), 500)}
            height={Math.min(getImageSize(type, image, "height"), 500)}
            src={image.publicId}
            alt={title}
            sizes={"(max-width: 767px) 100vw, 50vw"}
            placeholder={dataUrl as PlaceholderValue}
            className="transformed-image"
            onLoad={() => {
              setIsTrasforming && setIsTrasforming(false);
            }}
            onError={() => {
              debounce(() => {
                setIsTrasforming && setIsTrasforming(false);
              }, 3000);
            }}
            {...transformationConfig}
          />

          {isTrasforming && (
            <div className="transforming-loader">
              <Loader width={50} height={50} className="text-white"/>
            </div>
          )}
        </div>
      ) : (
        <div className="transformed-placeholder">Transformed Image</div>
      )}
    </div>
  );
};

export default TransformImage;
