// Quickly change your token's image to one selected from
// a list.

// You must make some changes to the below code to make
// it work for your tokens.

// A list of images.
// This can be any number of images (within reason):
// You can get this value from your token.
// See: Appearance > Image Path
// All items need to be surrounded in quotes (") 
// and end with a comma (,).
// Example:
// let myTokenImages = [
// "media/pics/mypic1.webp",
// "media/pics/cooltoken.png"
// ];
let myTokenImages = [
"media/pics/mypic1.webp",
"media/pics/cooltoken.png"
];

// Depending on how many token choices you include, you may
// want to adjust the width and height of the dialog:
width = 320;
height = 320;

// You don't need to change anything under this line.

if (canvas.tokens.controlled.length == 0) {
    ui.notifications.warn("Please select at least one token.");
    return;
} 
let d = new Dialog({});
d.data.title = "Choose an Image";
d.position.height = height;
d.position.width = width;
d.data.buttons = {};
myTokenImages.forEach(function(tokenImage, index) {
    d.data.buttons["image" + index] = {
        icon: '<img src="' + tokenImage + '"/><br/>',
        label: "<p style='line-height:1.2;'>Image " + (index + 1) + "</p>",
        callback: () => setTokenImage(tokenImage)
    };
});
d.render(true);
function setTokenImage(imgString) {
    const updates = [];
    for (let token of canvas.tokens.controlled) {
        updates.push({
            _id: token.id,
            texture: {src: imgString}
        });
    }
    canvas.scene.updateEmbeddedDocuments("Token", updates); 
}