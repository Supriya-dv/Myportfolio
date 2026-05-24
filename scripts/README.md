# Photo Transform Script

This script uses `sharp` to apply a subtle portrait design: color grade, vignette, gentle background blur, and sharpening.

Usage:

```bash
# install dependency
npm install sharp

# run (default style: cool)
node scripts/transform-photo.js public/photo-original.jpg public/photo-designed.jpg cool

# styles: cool | warm | natural
```

Output will be written to the second argument path (e.g. `public/photo-designed.jpg`).

Notes:
- Place your original image at `public/photo-original.jpg` before running.
- The script is lightweight and aims for a professional web-avatar look, not heavy retouching.
