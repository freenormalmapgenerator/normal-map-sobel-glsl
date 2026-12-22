# Sobel Normal Map Reference (OpenGL +Y / DirectX -Y)

Lightweight JavaScript reference implementation for converting seamless grayscale heightmaps into tangent-space RGB normal maps with Sobel gradients and OpenGL/DirectX green-channel conversion.

## Online WebGL Tool
For instant 4K GPU-accelerated baking of Normal, Displacement, Roughness, and Ambient Occlusion maps directly in your browser (zero server uploads):
- **Full PBR Generator**: https://freenormalmapgenerator.com/
- **Ambient Occlusion Map Generator**: https://freenormalmapgenerator.com/ambient-occlusion-map-generator

## Usage
```js
import { heightToNormalRGB, flipGreenChannel } from './sobel-normal.js';
const rgba = heightToNormalRGB(heightData, 512, 512, { strength: 2.5, format: 'opengl' });
const dxRgba = flipGreenChannel(rgba);
```

## License
MIT
