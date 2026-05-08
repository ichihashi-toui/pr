import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    base: '/pr/', // ←【重要】ここを自分のリポジトリ名に変更してください
});