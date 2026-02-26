import { QRContent, QRType } from '../types';

export const generateQRData = (type: QRType, content: QRContent): string => {
  switch (type) {
    case 'url':
      return content.url || '';
    case 'text':
      return content.text || '';
    case 'email':
      return `mailto:${content.email || ''}?subject=${content.subject || ''}&body=${content.body || ''}`;
    case 'phone':
      return `tel:${content.phone || ''}`;
    case 'sms':
      return `sms:${content.sms || ''}:${content.body || ''}`;
    case 'wifi':
      return `WIFI:S:${content.ssid || ''};T:${content.encryption || 'WPA'};P:${content.password || ''};;`;
    case 'vcard':
      return `BEGIN:VCARD\nVERSION:3.0\nN:${content.lastName || ''};${content.firstName || ''}\nFN:${content.firstName || ''} ${content.lastName || ''}\nORG:${content.organization || ''}\nTITLE:${content.position || ''}\nTEL:${content.phone || ''}\nEMAIL:${content.email || ''}\nURL:${content.website || ''}\nEND:VCARD`;
    default:
      return '';
  }
};
