import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import os from 'os'; // Ajouté pour obtenir l'IP réseau

// Fonction pour obtenir l'IP réseau
function getNetworkIP() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return '0.0.0.0';
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const networkIP = getNetworkIP();
  
  // Afficher les URLs au démarrage
  console.log('\n\x1b[36m🚀 QRiva - Générateur de QR Code\x1b[0m');
  console.log('\x1b[32m   Local:   http://localhost:3001\x1b[0m');
  console.log(`\x1b[32m   Network: http://${networkIP}:3001\x1b[0m\n`);
  
  return {
    plugins: [react(), tailwindcss()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      'process.env.APP_NAME': JSON.stringify('QRiva'),
      'process.env.APP_VERSION': JSON.stringify('1.0.0'),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
        '@components': path.resolve(__dirname, 'src/components'),
        '@assets': path.resolve(__dirname, 'src/assets'),
      },
    },
    server: {
      host: '0.0.0.0', // Expose sur toutes les interfaces réseau
      port: 3001,
      strictPort: true, // Utilise exactement le port 3001
      hmr: process.env.DISABLE_HMR !== 'true',
      // Configuration CORS pour permettre l'accès depuis d'autres appareils
      cors: true,
    },
    // Optimisations pour le build
    build: {
      outDir: 'dist',
      sourcemap: true,
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom'],
          },
        },
      },
    },
  };
});