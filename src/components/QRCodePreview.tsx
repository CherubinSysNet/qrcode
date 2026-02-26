import React, { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';
import QRCodeStyling from 'qr-code-styling';
import { QRDesign } from '../types';

export interface QRCodePreviewHandle {
  download: (ext: 'png' | 'svg' | 'pdf') => void;
}

interface QRCodePreviewProps {
  data: string;
  design: QRDesign;
}

const QRCodePreview = forwardRef<QRCodePreviewHandle, QRCodePreviewProps>(({ data, design }, ref) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const qrCode = useRef<QRCodeStyling | null>(null);

  useImperativeHandle(ref, () => ({
    download: (ext) => {
      if (qrCode.current) {
        qrCode.current.download({ extension: ext });
      }
    },
  }));

  useEffect(() => {
    qrCode.current = new QRCodeStyling({
      width: design.width,
      height: design.height,
      data: data,
      margin: design.margin,
      dotsOptions: design.dotsOptions,
      backgroundOptions: design.backgroundOptions,
      imageOptions: design.imageOptions,
      cornersSquareOptions: design.cornersSquareOptions,
      cornersDotOptions: design.cornersDotOptions,
      image: design.image,
      qrOptions: design.qrOptions,
    });

    if (containerRef.current) {
      qrCode.current.append(containerRef.current);
    }
  }, []);

  useEffect(() => {
    if (!qrCode.current) return;
    qrCode.current.update({
      data: data,
      width: design.width,
      height: design.height,
      margin: design.margin,
      dotsOptions: design.dotsOptions,
      backgroundOptions: design.backgroundOptions,
      imageOptions: design.imageOptions,
      cornersSquareOptions: design.cornersSquareOptions,
      cornersDotOptions: design.cornersDotOptions,
      image: design.image,
      qrOptions: design.qrOptions,
    });
  }, [data, design]);

  return <div ref={containerRef} className="flex justify-center items-center p-4 bg-white rounded-xl shadow-sm border border-gray-100" />;
});

QRCodePreview.displayName = 'QRCodePreview';

export default QRCodePreview;
