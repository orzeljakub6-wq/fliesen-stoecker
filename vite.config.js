import base44 from "@base44/vite-plugin"
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Modus "swf": nur die SCHÖNER-WOHNEN-Seite, lauffähig im Unterordner /schoener-wohnen-fliesen/.
export default defineConfig(({ mode }) => ({
  ...(mode === 'swf' && {
    base: '/schoener-wohnen-fliesen/',
    publicDir: false, // benötigte Dateien kopiert scripts/static-pages.mjs
    build: { outDir: 'dist-swf' },
  }),
  plugins: [
    base44({
      // Support for legacy code that imports the base44 SDK with @/integrations, @/entities, etc.
      // can be removed if the code has been updated to use the new SDK imports from @base44/sdk
      legacySDKImports: process.env.BASE44_LEGACY_SDK_IMPORTS === 'true',
      hmrNotifier: true,
      navigationNotifier: true,
      analyticsTracker: false, // statisches Hosting: kein Base44-Tracking
      visualEditAgent: true
    }),
    react(),
  ]
}));
