// This macro allows you to select a token image from a
// dialog and apply it to the selected token.
// It is "advanced" because it can also alter token scaling,
// which is useful if you're using Dynamic Token Rings.

// More info on Dynamic Token Rings:
// https://foundryvtt.com/article/dynamic-token-rings/

// You must make some changes to the below code to make
// it work for your tokens.

// Below are the token images you want to choose from.
// This can be any number of tokens (within reason).
// Each line is an array:
// [imagePath, tokenSizeScale, ringSubjectScaleCorrection, tokenOffsetX, tokenOffsetY]
// You can get the values from your token, see: Appearance tab.
// Example:
// let myTokenSettings = [
// ["mypics/token1.webp", 1.0, 1.0, 0.5, 0.5],
// ["mypics/token2.webp", 1.2, 1.2, 0.5, 0.5],
// ];
let myTokenSettings = [
["mypics/token1.webp", 1.0, 1.0, 0.5, 0.5],
["mypics/token2.webp", 1.2, 1.2, 0.5, 0.5],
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
myTokenSettings.forEach(function(myTokenSettings, index) {
    d.data.buttons["image" + index] = {
        icon: '<img src="' + myTokenSettings[0] + '"/><br/>',
        label: "<p style='line-height:1.2;'>Image " + (index + 1) + "</p>",
        callback: () => setTokenImage(myTokenSettings)
    };
});
d.render(true);
function setTokenImage(tokenSettings) {
    const updates = [];
    for (let token of canvas.tokens.controlled) {        
        updates.push({
            _id: token.id,
            texture: { src: tokenSettings[0] },
            ring: { subject: { scale: tokenSettings[2] } }
        });        
        token.document.update({
            "texture.scaleX": tokenSettings[1],
            "texture.scaleY": tokenSettings[1],
            "texture.anchorX": tokenSettings[3],
            "texture.anchorY": tokenSettings[4]
        });
    }    
    canvas.scene.updateEmbeddedDocuments("Token", updates);    
}