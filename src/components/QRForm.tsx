import React from 'react';
import { Input, Select } from './ui';
import { QRContent, QRType } from '../types';

interface QRFormProps {
  type: QRType;
  content: QRContent;
  onChange: (content: QRContent) => void;
}

const QRForm: React.FC<QRFormProps> = ({ type, content, onChange }) => {
  const handleChange = (key: keyof QRContent, value: any) => {
    onChange({ ...content, [key]: value });
  };

  switch (type) {
    case 'url':
      return (
        <div className="space-y-4">
          <Input
            label="URL du site web"
            placeholder="https://exemple.com"
            value={content.url || ''}
            onChange={(e) => handleChange('url', e.target.value)}
          />
        </div>
      );
    case 'text':
      return (
        <div className="space-y-4">
          <Input
            label="Texte"
            placeholder="Entrez votre texte ici"
            value={content.text || ''}
            onChange={(e) => handleChange('text', e.target.value)}
          />
        </div>
      );
    case 'email':
      return (
        <div className="space-y-4">
          <Input
            label="Adresse Email"
            placeholder="utilisateur@exemple.com"
            value={content.email || ''}
            onChange={(e) => handleChange('email', e.target.value)}
          />
          <Input
            label="Sujet"
            placeholder="Bonjour !"
            value={content.subject || ''}
            onChange={(e) => handleChange('subject', e.target.value)}
          />
          <Input
            label="Message"
            placeholder="Votre message..."
            value={content.body || ''}
            onChange={(e) => handleChange('body', e.target.value)}
          />
        </div>
      );
    case 'phone':
      return (
        <div className="space-y-4">
          <Input
            label="Numéro de téléphone"
            placeholder="+33 6 12 34 56 78"
            value={content.phone || ''}
            onChange={(e) => handleChange('phone', e.target.value)}
          />
        </div>
      );
    case 'sms':
      return (
        <div className="space-y-4">
          <Input
            label="Numéro de téléphone"
            placeholder="+33 6 12 34 56 78"
            value={content.sms || ''}
            onChange={(e) => handleChange('sms', e.target.value)}
          />
          <Input
            label="Message"
            placeholder="Bonjour !"
            value={content.body || ''}
            onChange={(e) => handleChange('body', e.target.value)}
          />
        </div>
      );
    case 'wifi':
      return (
        <div className="space-y-4">
          <Input
            label="Nom du réseau (SSID)"
            placeholder="MonWiFi"
            value={content.ssid || ''}
            onChange={(e) => handleChange('ssid', e.target.value)}
          />
          <Input
            label="Mot de passe"
            type="password"
            placeholder="motdepasse123"
            value={content.password || ''}
            onChange={(e) => handleChange('password', e.target.value)}
          />
          <Select
            label="Chiffrement"
            options={[
              { value: 'WPA', label: 'WPA/WPA2' },
              { value: 'WEP', label: 'WEP' },
              { value: 'nopass', label: 'Aucun mot de passe' },
            ]}
            value={content.encryption || 'WPA'}
            onChange={(e) => handleChange('encryption', e.target.value)}
          />
        </div>
      );
    case 'vcard':
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Prénom"
              placeholder="Jean"
              value={content.firstName || ''}
              onChange={(e) => handleChange('firstName', e.target.value)}
            />
            <Input
              label="Nom"
              placeholder="Dupont"
              value={content.lastName || ''}
              onChange={(e) => handleChange('lastName', e.target.value)}
            />
          </div>
          <Input
            label="Organisation"
            placeholder="Entreprise SA"
            value={content.organization || ''}
            onChange={(e) => handleChange('organization', e.target.value)}
          />
          <Input
            label="Poste"
            placeholder="Directeur"
            value={content.position || ''}
            onChange={(e) => handleChange('position', e.target.value)}
          />
          <Input
            label="Téléphone"
            placeholder="+33 6 12 34 56 78"
            value={content.phone || ''}
            onChange={(e) => handleChange('phone', e.target.value)}
          />
          <Input
            label="Email"
            placeholder="jean.dupont@exemple.com"
            value={content.email || ''}
            onChange={(e) => handleChange('email', e.target.value)}
          />
          <Input
            label="Site web"
            placeholder="https://exemple.com"
            value={content.website || ''}
            onChange={(e) => handleChange('website', e.target.value)}
          />
        </div>
      );
    default:
      return <div>Sélectionnez un type</div>;
  }
};

export default QRForm;
