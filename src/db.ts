import Database from 'better-sqlite3';
import { v4 as uuidv4 } from 'uuid';

// Initialisation de la base de données
const db = new Database('qrcodes.db');

// Création de la table si elle n'existe pas
db.exec(`
  CREATE TABLE IF NOT EXISTS qrcodes (
    id TEXT PRIMARY KEY,
    type TEXT NOT NULL,
    content TEXT NOT NULL,
    design TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

export interface QRCodeData {
  id: string;
  type: string;
  content: any;
  design: any;
  created_at: string;
}

/**
 * Crée un nouveau QR code dans la base de données
 * @param type - Type de QR code (url, texte, email, etc.)
 * @param content - Contenu du QR code
 * @param design - Configuration de design du QR code
 * @returns Les données du QR code créé
 */
export const createQRCode = (type: string, content: any, design: any): QRCodeData => {
  const id = uuidv4();
  const stmt = db.prepare('INSERT INTO qrcodes (id, type, content, design) VALUES (?, ?, ?, ?)');
  stmt.run(id, type, JSON.stringify(content), JSON.stringify(design));
  return { id, type, content, design, created_at: new Date().toISOString() };
};

/**
 * Récupère un QR code par son ID
 * @param id - Identifiant unique du QR code
 * @returns Les données du QR code ou undefined s'il n'existe pas
 */
export const getQRCode = (id: string): QRCodeData | undefined => {
  const stmt = db.prepare('SELECT * FROM qrcodes WHERE id = ?');
  const result = stmt.get(id) as any;
  if (!result) return undefined;
  return {
    ...result,
    content: JSON.parse(result.content),
    design: JSON.parse(result.design),
  };
};

/**
 * Récupère tous les QR codes de la base de données
 * @returns Liste de tous les QR codes triés par date de création (du plus récent au plus ancien)
 */
export const getAllQRCodes = (): QRCodeData[] => {
  const stmt = db.prepare('SELECT * FROM qrcodes ORDER BY created_at DESC');
  const results = stmt.all() as any[];
  return results.map(result => ({
    ...result,
    content: JSON.parse(result.content),
    design: JSON.parse(result.design),
  }));
};