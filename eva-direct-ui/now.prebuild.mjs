import {rollup, servicenowFrontEndPlugins} from '@servicenow/isomorphic-rollup';

export default async function buildClient({rootDir, config, fs, path, registerExplicitId}) {
  const clientDir = path.join(rootDir, config.clientDir);
  const runtime = path.join(clientDir, 'react-runtime.js');
  const uiCore = path.join(rootDir, 'node_modules', '@ui-sdk', 'core');
  const uiCoreImports = {
    '#dev': 'dist/foundation/kernel/dev-stub.js',
    '#name-check': 'dist/foundation/text/name-check-stub.js'
  };
  const bundle = await rollup({
    fs,
    input: path.join(clientDir, 'index.html'),
    onwarn(warning, warn) {
      if (warning.code === 'UNRESOLVED_IMPORT') throw new Error(warning.message);
      warn(warning);
    },
    plugins: [
      {
        name: 'shared-evangelion-react-runtime',
        resolveId(id, importer) {
          if (id === './react-runtime.generated.js') return runtime;
          // Resolve UI SDK's production imports on Windows, where Rollup can duplicate the drive prefix.
          if (Object.hasOwn(uiCoreImports, id) && importer?.includes('@ui-sdk')) {
            return path.join(uiCore, uiCoreImports[id]);
          }
        }
      },
      servicenowFrontEndPlugins({scope: config.scope, rootDir: clientDir, registerExplicitId})
    ]
  });

  try {
    await bundle.write({dir: path.join(rootDir, config.staticContentDir)});
  } finally {
    await bundle.close();
  }
}
