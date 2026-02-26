import React, { useEffect, useState } from 'react';
import { QRCodeRecord } from '../types';
import { Button } from '../components/ui';
import { Link } from 'react-router-dom';
import { Plus, Download, ExternalLink } from 'lucide-react';
import QRCodePreview from '../components/QRCodePreview';
import { generateQRData } from '../lib/qr-utils';

const Dashboard: React.FC = () => {
  const [qrcodes, setQrcodes] = useState<QRCodeRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Récupère la liste des QR codes depuis l'API
    fetch('/api/qrcodes')
      .then((res) => res.json())
      .then((data) => {
        setQrcodes(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Erreur lors du chargement des QR codes:', err);
        setLoading(false);
      });
  }, []);

  /**
   * Génère les données du QR code en fonction de son type
   * Pour le WiFi : utilise les données brutes pour permettre le scan natif
   * Pour les autres types : utilise l'URL de visualisation
   */
  const getQRData = (record: QRCodeRecord) => {
    // Pour le WiFi, on utilise les données brutes pour que le scan natif fonctionne
    if (record.type === 'wifi') {
      return generateQRData(record.type, record.content);
    }
    // Pour les autres types, on utilise l'URL de visualisation
    return `${window.location.origin}/view/${record.id}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement de vos QR codes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* En-tête du tableau de bord */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            Mes QR Codes
          </h1>
          <Link to="/">
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Créer nouveau
            </Button>
          </Link>
        </div>

        {/* Affichage conditionnel : aucun QR code ou liste des QR codes */}
        {qrcodes.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl shadow-sm border border-gray-100">
            <p className="text-gray-500 mb-4">
              Aucun QR code trouvé.
            </p>
            <Link to="/">
              <Button variant="outline">
                Créez votre premier QR Code
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {qrcodes.map((qr) => (
              <div 
                key={qr.id} 
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col hover:shadow-md transition-shadow"
              >
                {/* Aperçu du QR code */}
                <div className="flex justify-center mb-4 bg-gray-50 p-4 rounded-lg">
                  <div className="w-32 h-32">
                    {/* Aperçu du QR code - Note: QRCodePreview est lourd pour une liste, 
                        mais acceptable pour un MVP avec peu d'éléments */}
                    <QRCodePreview 
                      data={getQRData(qr)} 
                      design={{...qr.design, width: 128, height: 128}} 
                    />
                  </div>
                </div>

                {/* Informations du QR code */}
                <div className="mb-4 flex-1">
                  <span className="inline-block px-2 py-1 text-xs font-medium bg-indigo-50 text-indigo-700 rounded-full mb-2 uppercase">
                    {qr.type}
                  </span>
                  <p className="text-sm text-gray-500 truncate">
                    {new Date(qr.created_at).toLocaleDateString('fr-FR', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex space-x-2">
                  <Link to={`/view/${qr.id}`} target="_blank" className="flex-1">
                    <Button variant="outline" size="sm" className="w-full">
                      <ExternalLink className="w-3 h-3 mr-2" />
                      Voir la page
                    </Button>
                  </Link>
                  {/* Bouton de téléchargement commenté pour l'instant
                  <Button variant="outline" size="sm">
                    <Download className="w-3 h-3" />
                  </Button>
                  */}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;