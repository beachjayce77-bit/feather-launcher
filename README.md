# Feather Launcher

A desktop Minecraft Java launcher with a custom, low-key game-library interface.

## Features
- Dark modern launcher UI
- Version dropdown
- Java memory settings
- Game directory input
- Launch logic for local Minecraft jar

## Run

```bash
npm install
npm start
```

`npm start` builds an obfuscated runtime into `dist/` and launches it. Use
`npm run start:dev` to run the readable source directly while developing.

## Windows release

Push a `v*` tag to build and publish a Windows installer and portable executable:

```bash
git tag v1.0.0
git push origin v1.0.0
```

The GitHub Actions release attaches both `.exe` files to the matching GitHub release.

## Notes

The obfuscated build is intended to make casual inspection harder, not to provide
strong source-code protection. The readable source remains in this repository.
Microsoft/Mojang authentication and a full modpack manager are not included.

## License
MIT
