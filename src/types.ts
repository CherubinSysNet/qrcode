export type QRType = 'url' | 'text' | 'email' | 'phone' | 'sms' | 'wifi' | 'vcard' | 'location' | 'social';

export interface QRContent {
  url?: string;
  text?: string;
  email?: string;
  subject?: string;
  body?: string;
  phone?: string;
  sms?: string;
  ssid?: string;
  password?: string;
  encryption?: 'WPA' | 'WEP' | 'nopass';
  firstName?: string;
  lastName?: string;
  organization?: string;
  position?: string;
  website?: string;
  latitude?: number;
  longitude?: number;
  platform?: string;
  username?: string;
}

export interface QRDesign {
  width: number;
  height: number;
  margin: number;
  dotsOptions: {
    color: string;
    type: 'rounded' | 'dots' | 'classy' | 'classy-rounded' | 'square' | 'extra-rounded';
  };
  backgroundOptions: {
    color: string;
  };
  cornersSquareOptions: {
    type: 'dot' | 'square' | 'extra-rounded';
    color: string;
  };
  cornersDotOptions: {
    type: 'dot' | 'square';
    color: string;
  };
  image?: string;
  imageOptions: {
    hideBackgroundDots: boolean;
    imageSize: number;
    margin: number;
  };
  qrOptions?: {
    errorCorrectionLevel: 'L' | 'M' | 'Q' | 'H';
  };
}

export interface QRCodeRecord {
  id: string;
  type: QRType;
  content: QRContent;
  design: QRDesign;
  created_at: string;
}
