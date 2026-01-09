import React from "react";

type NextImageProps = {
  src: string | { src: string };
  alt?: string;
  width?: number;
  height?: number;
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
  quality?: number;
  placeholder?: string;
  blurDataURL?: string;
} & React.ImgHTMLAttributes<HTMLImageElement>;

const NextImage = ({ src, alt = "", ...rest }: NextImageProps) => {
  const safeSrc = typeof src === "string" ? src : src?.src || "";

  return <img src={safeSrc} alt={alt} {...rest} />;
};

export default NextImage;
