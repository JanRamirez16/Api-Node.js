import js from '@eslint/js';
import globals from 'globals';
import { defineConfig } from 'eslint/config';

export default defineConfig([
    { 
        files: ['**/*.{js,mjs,cjs}'], 
        plugins: { js }, 
        extends: ['js/recommended'],
        rules: {
            quotes: ['error', 'single'],     //obliga a usar comillas simples
            semi: ['error', 'always'],       //exige punto y coma
            indent: ['error', 4],           //usa de tab espacios de indentación
        }, 
        languageOptions: { globals: globals.node } 
    },
]);
