const { createTransformer } = require('next/dist/build/swc/jest-transformer.js');
const fs = require('fs');

const config = {
  modularizeImports: {},
  compilerOptions: { removeConsole: false },
  jsConfig: {
    compilerOptions: {
      allowJs: true,
      isolatedModules: true,
      incremental: true,
      jsx: 'react-jsx',
      lib: ['dom', 'dom.iterable', 'esnext'],
      module: 'esnext',
      moduleResolution: 'bundler',
      noEmit: true,
      paths: { '@/*': ['./src/*'] },
      resolveJsonModule: true,
      skipLibCheck: true,
      strict: false,
      target: 'es2022',
      types: ['jest', '@testing-library/jest-dom'],
      esModuleInterop: true,
      preserveConstEnums: true,
      pathsBasePath: '/app'
    }
  },
  resolvedBaseUrl: { baseUrl: '/app', isImplicit: true },
  serverComponents: true,
  isEsmProject: false,
  imageConfig: {},
  configDir: './',
  transpilePackages: []
};

const transformer = createTransformer(config);
const code = fs.readFileSync('src/app/projects/clients/_comp/__tests__/NFTWalletView.test.tsx', 'utf8');

try {
  const result = transformer.process(code, 'src/app/projects/clients/_comp/__tests__/NFTWalletView.test.tsx', {
    testEnvironment: 'jsdom',
    extensionsToTreatAsEsm: []
  });
  console.log('SUCCESS:', result.code.slice(0, 500));
} catch (e) {
  console.log('ERROR:', e.message);
  console.log(e.stack);
}