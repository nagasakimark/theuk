# UK Explorers

Open index.html in Chrome with WebGL 2 enabled. Edinburgh Castle is the default. The top-left button switches to Portland Bill. Switching or reloading restarts the activity. No server, student login or internet connection is needed for gameplay.

Walk with the arrow keys, or use WASD and drag to look around. Q and E tilt the camera. Follow the arrow and approach each star to start a short Japanese quiz. Use the question mark to return to the start if you get lost.

## Edinburgh Castle model

This is a teaching reconstruction of the outdoor upper ward. It covers Crown Square and the walk to the chapel and Mons Meg. It does not reproduce the entire fortress, its interiors, or a surveyed visitor route. Do not use it for wayfinding.

The building outlines in footprints.json and the centre of Mons Meg are adapted from [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under the [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The derived dataset is provided under the same licence. [Download footprints.json](https://github.com/nagasakimark/theuk/blob/main/footprints.json). Local coordinates use x east and z south in approximate metres relative to 55.9485 N, 3.2000 W. Longitude and latitude offsets were multiplied by 62,450 and -111,330 respectively, then rounded to tenths. Rounding precision is not survey accuracy.

The chapel and Great Hall use mapped height values. Other heights, the clock tower, windows, roofs, stonework, artillery details and distant city are illustrative. For accessible navigation the ground is flat, some walls are simplified, and a passage is modelled at the west corner. The official 3D scan is not included.

## Teaching sources

- [Official visitor map](https://www.edinburghcastle.scot/media/hapjhwau/guiding-leaflet.pdf)
- [Royal Palace](https://www.edinburghcastle.scot/see-and-do/highlights/the-royal-palace/)
- [Great Hall](https://www.edinburghcastle.scot/see-and-do/highlights/the-great-hall/)
- [Scottish National War Memorial](https://www.edinburghcastle.scot/see-and-do/highlights/scottish-national-war-memorial/)
- [St Margaret’s Chapel](https://www.edinburghcastle.scot/see-and-do/highlights/st-margarets-chapel/)
- [Mons Meg](https://www.edinburghcastle.scot/see-and-do/highlights/mons-meg/)

## Development

Install with npm install from this repository and run npm run build. Edit template.html, atlas.js and castle.js. The generated index.html embeds all required assets. To test navigation, bundle verify.js with esbuild for Node and run the resulting CommonJS file.
