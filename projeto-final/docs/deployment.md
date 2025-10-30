# Deploy / Otimização para produção

- Execute `npm run build` para gerar assets otimizados em `dist/`.
- Webpack configurado com Terser e splitChunks para minificação JS.
- Recomenda-se adicionar `css-minimizer-webpack-plugin` para minificação de CSS.
- Compressão de imagens: configurar `image-minimizer-webpack-plugin` ou processar imagens offline (imagemin).
- Habilitar compressão (gzip/br) no servidor (Nginx, Cloudflare, etc.).
- Cabeçalhos recomendados: `Cache-Control`, `Content-Encoding`.
