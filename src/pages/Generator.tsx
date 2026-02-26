import React, { useState, useEffect, useRef } from 'react';
import { QRType, QRContent, QRDesign } from '../types';
import QRForm from '../components/QRForm';
import DesignForm from '../components/DesignForm';
import QRCodePreview, { QRCodePreviewHandle } from '../components/QRCodePreview';
import { Button } from '../components/ui';
import { Link, Globe, Type, Mail, Phone, MessageSquare, Wifi, User, MapPin, Share2, Download, Save, Palette, Settings } from 'lucide-react';
import { motion } from 'motion/react';
import { generateQRData } from '../lib/qr-utils';

// Design initial par défaut
const initialDesign: QRDesign = {
  width: 300,
  height: 300,
  margin: 10,
  dotsOptions: { color: '#000000', type: 'rounded' },
  backgroundOptions: { color: '#ffffff' },
  cornersSquareOptions: { type: 'extra-rounded', color: '#000000' },
  cornersDotOptions: { type: 'dot', color: '#000000' },
  imageOptions: { hideBackgroundDots: true, imageSize: 0.4, margin: 10 },
  qrOptions: { errorCorrectionLevel: 'M' },
};

const Generator: React.FC = () => {
  // État du formulaire
  const [type, setType] = useState<QRType>('url');
  const [content, setContent] = useState<QRContent>({ url: '' });
  const [design, setDesign] = useState<QRDesign>(initialDesign);
  const [activeTab, setActiveTab] = useState<'content' | 'design'>('content');
  const [qrData, setQrData] = useState<string>('');
  const [isSaving, setIsSaving] = useState(false);
  const qrPreviewRef = useRef<QRCodePreviewHandle>(null);

  // Met à jour les données du QR code quand le type ou le contenu change
  useEffect(() => {
    setQrData(generateQRData(type, content));
  }, [type, content]);

  /**
   * Gère le changement de type de QR code
   * Réinitialise le contenu lors du changement
   */
  const handleTypeChange = (newType: QRType) => {
    setType(newType);
    setContent({}); // Réinitialise le contenu
  };

  /**
   * Sauvegarde le QR code dans la base de données
   */
  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await fetch('/api/qrcodes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, content, design }),
      });
      
      if (response.ok) {
        alert('QR Code enregistré avec succès !');
      } else {
        alert('Échec de l\'enregistrement du QR Code.');
      }
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement du QR code:', error);
      alert('Erreur lors de l\'enregistrement du QR Code.');
    } finally {
      setIsSaving(false);
    }
  };

  /**
   * Télécharge le QR code au format spécifié
   */
  const downloadQR = (ext: 'png' | 'svg' | 'pdf') => {
    if (qrPreviewRef.current) {
      qrPreviewRef.current.download(ext);
    }
  };

  // Configuration des onglets de type de QR code
  const tabs = [
    { id: 'url', icon: Link, label: 'URL' },
    { id: 'text', icon: Type, label: 'Texte' },
    { id: 'email', icon: Mail, label: 'Email' },
    { id: 'phone', icon: Phone, label: 'Tél' },
    { id: 'sms', icon: MessageSquare, label: 'SMS' },
    { id: 'wifi', icon: Wifi, label: 'WiFi' },
    { id: 'vcard', icon: User, label: 'vCard' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Colonne de gauche : Configuration */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            
            {/* En-tête */}
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold text-gray-900">
                Créer un QR Code
              </h1>
              <Link to="/dashboard">
                <Button variant="outline" size="sm">
                  Mes QR Codes
                </Button>
              </Link>
            </div>
            
            {/* Sélection du type de QR code */}
            <div className="flex flex-wrap gap-2 mb-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleTypeChange(tab.id as QRType)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    type === tab.id
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Onglets Contenu/Design */}
            <div className="border-b border-gray-200 mb-6">
              <div className="flex space-x-8">
                <button
                  onClick={() => setActiveTab('content')}
                  className={`pb-4 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === 'content'
                      ? 'border-indigo-600 text-indigo-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Settings className="w-4 h-4" />
                    <span>Contenu</span>
                  </div>
                </button>
                <button
                  onClick={() => setActiveTab('design')}
                  className={`pb-4 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === 'design'
                      ? 'border-indigo-600 text-indigo-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Palette className="w-4 h-4" />
                    <span>Design</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Zone de formulaire avec animation */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'content' ? (
                <QRForm type={type} content={content} onChange={setContent} />
              ) : (
                <DesignForm design={design} onChange={setDesign} />
              )}
            </motion.div>
          </div>
        </div>

        {/* Colonne de droite : Aperçu */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-8">
            
            {/* Titre de l'aperçu */}
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Aperçu
            </h2>
            
            {/* Aperçu du QR code */}
            <div className="flex justify-center mb-6 bg-gray-50 rounded-xl p-8 border border-dashed border-gray-200">
              <QRCodePreview
                ref={qrPreviewRef}
                data={qrData}
                design={design}
              />
            </div>

            {/* Boutons de téléchargement */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <Button variant="outline" onClick={() => downloadQR('png')}>
                <Download className="w-4 h-4 mr-2" />
                PNG
              </Button>
              <Button variant="outline" onClick={() => downloadQR('svg')}>
                <Download className="w-4 h-4 mr-2" />
                SVG
              </Button>
            </div>
            
            {/* Bouton de sauvegarde */}
            <Button 
              variant="primary" 
              className="w-full" 
              onClick={handleSave} 
              isLoading={isSaving}
            >
              <Save className="w-4 h-4 mr-2" />
              Enregistrer
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Generator;