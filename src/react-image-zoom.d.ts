// src/types/react-image-zoom.d.ts
declare module "react-image-zoom" {
  import * as React from "react";

  interface ZoomProps {
    width?: number;
    height?: number;
    zoomWidth?: number;
    img: string;
    zoomStyle?: React.CSSProperties;
    className?: string;
  }

  const ReactImageZoom: React.FC<ZoomProps>;
  export default ReactImageZoom;
}
