// Flips the currently-selected token horizontally.
// This can be useful if you've got a token that
// "faces" either left or right, and you want it
// to be "looking" in the right direction on the map.

// Change animate: false to animate: true if you
// want a cool flipping animation. But don't click
// the macro too fast or you'll break your token!
// (Simply delete and re-create it if it happens.)
for (let t of canvas.tokens.controlled) {
    await t.document.update(
        {"texture.scaleX": t.document.texture.scaleX * -1},
        {animate: false, animation: {duration: 100}});
}