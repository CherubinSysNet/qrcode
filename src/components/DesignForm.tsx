import React, { useState } from 'react';
import { Input, Select, Button } from './ui';
import { QRDesign } from '../types';
import { Upload, X } from 'lucide-react';

interface DesignFormProps {
  design: QRDesign;
  onChange: (design: QRDesign) => void;
}

const DesignForm: React.FC<DesignFormProps> = ({ design, onChange }) => {
  const [uploading, setUploading] = useState(false);

  const handleChange = (key: keyof QRDesign, value: any) => {
    onChange({ ...design, [key]: value });
  };

  const handleNestedChange = (parent: keyof QRDesign, key: string, value: any) => {
    onChange({
      ...design,
      [parent]: {
        ...(design[parent] as any),
        [key]: value,
      },
    });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        handleChange('image', data.url);
      } else {
        alert("Échec de l'envoi de l'image");
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      alert("Erreur lors de l'envoi de l'image");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* ... other fields ... */}
      
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-3">Correction d'erreur (Densité)</h3>
        <Select
          label="Niveau"
          options={[
            { value: 'L', label: 'Faible (L) - Moins dense' },
            { value: 'M', label: 'Moyen (M) - Recommandé' },
            { value: 'Q', label: 'Quartile (Q)' },
            { value: 'H', label: 'Haut (H) - Plus dense' },
          ]}
          value={design.qrOptions?.errorCorrectionLevel || 'M'}
          onChange={(e) => handleNestedChange('qrOptions', 'errorCorrectionLevel', e.target.value)}
        />
        <p className="text-xs text-gray-500 mt-1">Un niveau plus faible rend le QR code moins dense et plus facile à scanner, mais moins résistant aux dommages.</p>
      </div>

      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-3">Image / Logo</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Input
                label="URL de l'image"
                placeholder="https://exemple.com/logo.png"
                value={design.image || ''}
                onChange={(e) => handleChange('image', e.target.value)}
            />
            {design.image && (
              <Button 
                variant="ghost" 
                size="sm" 
                className="mt-6"
                onClick={() => handleChange('image', '')}
                title="Supprimer l'image"
              >
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
          
          <div className="relative">
            <input
              type="file"
              accept="image/*"
              className="hidden"
              id="image-upload"
              onChange={handleImageUpload}
              disabled={uploading}
            />
            <label
              htmlFor="image-upload"
              className={`flex items-center justify-center w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <Upload className="w-4 h-4 mr-2" />
              {uploading ? 'Envoi en cours...' : 'Téléverser une image'}
            </label>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-3">Options des points</h3>
        <div className="grid grid-cols-2 gap-4">
          <Select
            label="Style"
            options={[
              { value: 'square', label: 'Carré' },
              { value: 'dots', label: 'Points' },
              { value: 'rounded', label: 'Arrondi' },
              { value: 'extra-rounded', label: 'Très arrondi' },
              { value: 'classy', label: 'Élégant' },
              { value: 'classy-rounded', label: 'Élégant arrondi' },
            ]}
            value={design.dotsOptions.type}
            onChange={(e) => handleNestedChange('dotsOptions', 'type', e.target.value)}
          />
          <Input
            label="Couleur"
            type="color"
            className="h-10 p-1"
            value={design.dotsOptions.color}
            onChange={(e) => handleNestedChange('dotsOptions', 'color', e.target.value)}
          />
        </div>
      </div>

      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-3">Arrière-plan</h3>
        <Input
          label="Couleur"
          type="color"
          className="h-10 p-1"
          value={design.backgroundOptions.color}
          onChange={(e) => handleNestedChange('backgroundOptions', 'color', e.target.value)}
        />
      </div>

      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-3">Coins (Carrés)</h3>
        <div className="grid grid-cols-2 gap-4">
          <Select
            label="Style"
            options={[
              { value: 'square', label: 'Carré' },
              { value: 'dot', label: 'Point' },
              { value: 'extra-rounded', label: 'Très arrondi' },
            ]}
            value={design.cornersSquareOptions.type}
            onChange={(e) => handleNestedChange('cornersSquareOptions', 'type', e.target.value)}
          />
          <Input
            label="Couleur"
            type="color"
            className="h-10 p-1"
            value={design.cornersSquareOptions.color}
            onChange={(e) => handleNestedChange('cornersSquareOptions', 'color', e.target.value)}
          />
        </div>
      </div>

      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-3">Coins (Points)</h3>
        <div className="grid grid-cols-2 gap-4">
          <Select
            label="Style"
            options={[
              { value: 'square', label: 'Carré' },
              { value: 'dot', label: 'Point' },
            ]}
            value={design.cornersDotOptions.type}
            onChange={(e) => handleNestedChange('cornersDotOptions', 'type', e.target.value)}
          />
          <Input
            label="Couleur"
            type="color"
            className="h-10 p-1"
            value={design.cornersDotOptions.color}
            onChange={(e) => handleNestedChange('cornersDotOptions', 'color', e.target.value)}
          />
        </div>
      </div>
      
    </div>
  );
};

export default DesignForm;
