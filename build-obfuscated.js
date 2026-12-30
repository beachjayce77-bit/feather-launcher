const fs = require('node:fs');
const path = require('node:path');
const JavaScriptObfuscator = require('javascript-obfuscator');

const packageMetadata = require(path.join(__dirname, 'package.json'));
const outputDirectory = path.join(__dirname, 'dist');
const sourceFiles = ['main.js', 'preload.js', 'renderer.js'];

fs.mkdirSync(outputDirectory, { recursive: true });

for (const fileName of sourceFiles) {
  const source = fs.readFileSync(path.join(__dirname, fileName), 'utf8');
  const output = JavaScriptObfuscator.obfuscate(source, {
    compact: true,
    controlFlowFlattening: false,
    deadCodeInjection: false,
    identifierNamesGenerator: 'hexadecimal',
    renameGlobals: false,
    stringArray: true,
    stringArrayEncoding: ['base64'],
    stringArrayThreshold: 0.65
  }).getObfuscatedCode();

  fs.writeFileSync(path.join(outputDirectory, fileName), output);
}

for (const fileName of ['index.html', 'styles.css']) {
  fs.copyFileSync(path.join(__dirname, fileName), path.join(outputDirectory, fileName));
}

fs.writeFileSync(
  path.join(outputDirectory, 'package.json'),
  JSON.stringify({ name: packageMetadata.name, version: packageMetadata.version, main: 'main.js' }, null, 2)
);

console.log(`Obfuscated launcher written to ${outputDirectory}`);
