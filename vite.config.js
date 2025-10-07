/** @type {import('vite').UserConfig} */
export default {
  optimizeDeps: {
    noDiscovery: true, // Disable automatic dependency discovery
    include: [], // Explicitly set to empty to skip pre-bundling
  },
};