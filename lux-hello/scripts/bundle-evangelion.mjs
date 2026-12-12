import {fileURLToPath} from 'node:url';
import {build} from 'esbuild';

const project = fileURLToPath(new URL('../', import.meta.url));

// The Lux build does not substitute Node environment checks in React's CJS.
await build({
  stdin: {
    contents: `
      export {createElement, useEffect, useRef, useState} from 'react';
      export {createRoot} from 'react-dom/client';
      export {Button} from '@ui-sdk/react/button';
      export {Input} from '@ui-sdk/react/input';
    `,
    resolveDir: project
  },
  bundle: true,
  platform: 'browser',
  format: 'esm',
  target: 'es2022',
  define: {'process.env.NODE_ENV': '"production"'},
  minify: true,
  legalComments: 'inline',
  outfile: fileURLToPath(
    new URL(
      '../src/lux/pages/monitor/evangelion/react-runtime.generated.js',
      import.meta.url
    )
  )
});
