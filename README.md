# Rank Texture Generator

Static Minecraft rank texture generator with a separate pixel editor.

## Run with Docker

```bash
docker compose -p rank-texture-generator up --build
```

Open http://localhost:8080

- Generator: http://localhost:8080/
- Pixel editor: http://localhost:8080/rank-pixel-editor.html

Stop the container:

```bash
docker compose -p rank-texture-generator down
```

The app is fully client-side. Palettes and settings are stored in the browser's local storage.
