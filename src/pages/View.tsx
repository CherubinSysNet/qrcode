import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { QRCodeRecord } from '../types';
import { Button } from '../components/ui';
import { Wifi, User, Globe, Mail, Phone, MessageSquare, MapPin, Copy, Check } from 'lucide-react';

const View: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [qr, setQr] = useState<QRCodeRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  // Charge les données du QR code à l'initialisation
  useEffect(() => {
    fetch(`/api/qrcodes/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('QR code introuvable');
        return res.json();
      })
      .then((data) => {
        setQr(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Erreur lors du chargement du QR code:', err);
        setLoading(false);
      });
  }, [id]);

  /**
   * Copie un texte dans le presse-papier
   * Affiche un indicateur de succès temporaire
   */
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // États de chargement et d'erreur
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement du QR code...</p>
        </div>
      </div>
    );
  }
  
  if (!qr) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">QR Code introuvable</p>
          <Button variant="outline" className="mt-4" onClick={() => window.location.href = '/'}>
            Retour à l'accueil
          </Button>
        </div>
      </div>
    );
  }

  /**
   * Rendu du contenu en fonction du type de QR code
   */
  const renderContent = () => {
    const { type, content } = qr;

    switch (type) {
      case 'wifi':
        return (
          <div className="text-center space-y-6">
            {/* Icône WiFi */}
            <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto">
              <Wifi className="w-10 h-10 text-indigo-600" />
            </div>
            
            {/* Titre et description */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Se connecter au Wi-Fi
              </h2>
              <p className="text-gray-500 mt-2">
                Scannez ou copiez les détails ci-dessous
              </p>
            </div>

            {/* Détails du réseau WiFi */}
            <div className="bg-gray-50 p-6 rounded-xl space-y-4 text-left">
              <div>
                <label className="text-xs font-medium text-gray-500 uppercase">
                  Nom du réseau (SSID)
                </label>
                <div className="flex justify-between items-center mt-1">
                  <p className="font-mono font-medium text-gray-900">
                    {content.ssid}
                  </p>
                  <button 
                    onClick={() => copyToClipboard(content.ssid || '')} 
                    className="text-indigo-600 hover:text-indigo-700"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              
              <div>
                <label className="text-xs font-medium text-gray-500 uppercase">
                  Mot de passe
                </label>
                <div className="flex justify-between items-center mt-1">
                  <p className="font-mono font-medium text-gray-900">
                    {content.password}
                  </p>
                  <button 
                    onClick={() => copyToClipboard(content.password || '')} 
                    className="text-indigo-600 hover:text-indigo-700"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'vcard':
        return (
          <div className="text-center space-y-6">
            {/* Avatar avec initiales */}
            <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center mx-auto text-3xl font-bold text-indigo-600">
              {content.firstName?.[0]}{content.lastName?.[0]}
            </div>

            {/* Informations du contact */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {content.firstName} {content.lastName}
              </h2>
              <p className="text-gray-500">
                {content.position} chez {content.organization}
              </p>
            </div>

            {/* Liens de contact */}
            <div className="space-y-3">
              {content.phone && (
                <a 
                  href={`tel:${content.phone}`} 
                  className="flex items-center p-4 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <Phone className="w-5 h-5 text-gray-400 mr-3" />
                  <span className="text-gray-900 font-medium">{content.phone}</span>
                </a>
              )}
              
              {content.email && (
                <a 
                  href={`mailto:${content.email}`} 
                  className="flex items-center p-4 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <Mail className="w-5 h-5 text-gray-400 mr-3" />
                  <span className="text-gray-900 font-medium">{content.email}</span>
                </a>
              )}
              
              {content.website && (
                <a 
                  href={content.website} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center p-4 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <Globe className="w-5 h-5 text-gray-400 mr-3" />
                  <span className="text-gray-900 font-medium">{content.website}</span>
                </a>
              )}
            </div>

            {/* Bouton d'enregistrement du contact */}
            <Button 
              className="w-full" 
              onClick={() => {
                // Génération du fichier vCard
                const vcard = `BEGIN:VCARD
VERSION:3.0
N:${content.lastName};${content.firstName}
FN:${content.firstName} ${content.lastName}
ORG:${content.organization}
TITLE:${content.position}
TEL:${content.phone}
EMAIL:${content.email}
URL:${content.website}
END:VCARD`;
                
                const blob = new Blob([vcard], { type: 'text/vcard' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `${content.firstName}_${content.lastName}.vcf`;
                a.click();
                URL.revokeObjectURL(url);
              }}
            >
              Enregistrer le contact
            </Button>
          </div>
        );

      case 'url':
        return (
          <div className="text-center space-y-6">
            {/* Icône URL */}
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
              <Globe className="w-10 h-10 text-blue-600" />
            </div>

            {/* Informations du lien */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Visiter le site web
              </h2>
              <p className="text-gray-500 mt-2 break-all">
                {content.url}
              </p>
            </div>

            {/* Bouton d'ouverture */}
            <a 
              href={content.url} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="block w-full"
            >
              <Button className="w-full">
                Ouvrir le lien
              </Button>
            </a>
          </div>
        );

      case 'text':
        return (
          <div className="text-center space-y-6">
            {/* Icône Texte */}
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
              <MessageSquare className="w-10 h-10 text-gray-600" />
            </div>

            {/* Contenu texte */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Message texte
              </h2>
              <p className="text-gray-500 mt-2 break-words">
                {content.text}
              </p>
            </div>

            {/* Bouton de copie */}
            <Button 
              className="w-full" 
              onClick={() => copyToClipboard(content.text || '')}
            >
              {copied ? 'Copié !' : 'Copier le texte'}
            </Button>
          </div>
        );

      case 'email':
        return (
          <div className="text-center space-y-6">
            {/* Icône Email */}
            <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto">
              <Mail className="w-10 h-10 text-indigo-600" />
            </div>

            {/* Informations de l'email */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Envoyer un email
              </h2>
              <p className="text-gray-500 mt-2">
                {content.email}
              </p>
            </div>

            {/* Bouton d'envoi */}
            <a 
              href={`mailto:${content.email}?subject=${encodeURIComponent(content.subject || '')}&body=${encodeURIComponent(content.body || '')}`} 
              className="block w-full"
            >
              <Button className="w-full">
                Rédiger un email
              </Button>
            </a>
          </div>
        );

      case 'phone':
        return (
          <div className="text-center space-y-6">
            {/* Icône Téléphone */}
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <Phone className="w-10 h-10 text-green-600" />
            </div>

            {/* Numéro de téléphone */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Appeler le numéro
              </h2>
              <p className="text-gray-500 mt-2">
                {content.phone}
              </p>
            </div>

            {/* Bouton d'appel */}
            <a href={`tel:${content.phone}`} className="block w-full">
              <Button className="w-full">
                Appeler maintenant
              </Button>
            </a>
          </div>
        );

      case 'sms':
        return (
          <div className="text-center space-y-6">
            {/* Icône SMS */}
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
              <MessageSquare className="w-10 h-10 text-blue-600" />
            </div>

            {/* Informations SMS */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Envoyer un SMS
              </h2>
              <p className="text-gray-500 mt-2">
                {content.sms}
              </p>
            </div>

            {/* Bouton d'envoi SMS */}
            <a 
              href={`sms:${content.sms}?body=${encodeURIComponent(content.body || '')}`} 
              className="block w-full"
            >
              <Button className="w-full">
                Envoyer le message
              </Button>
            </a>
          </div>
        );

      default:
        return (
          <div className="text-center">
            <p className="text-gray-600">
              Type de contenu non pris en charge pour l'affichage enrichi pour le moment.
            </p>
            <pre className="mt-4 p-4 bg-gray-100 rounded text-left overflow-auto text-xs">
              {JSON.stringify(content, null, 2)}
            </pre>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">
        
        {/* Contenu principal */}
        <div className="p-8">
          {renderContent()}
        </div>
        
        {/* Pied de page */}
        <div className="bg-gray-50 px-8 py-4 text-center border-t border-gray-100">
          <p className="text-xs text-gray-400">
            Propulsé par QRiva
          </p>
        </div>
      </div>
    </div>
  );
};

export default View;