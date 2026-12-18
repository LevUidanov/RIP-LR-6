import {defineConfig} from 'vite';

export default defineConfig({
    server: {
        proxy: { '/players': 'http://localhost:3000' }
    },
    preview: {
        proxy: { '/players': 'http://localhost:3000' }
    },
    build: {
        outDir: 'dist',
        sourcemap: false
    }
});
