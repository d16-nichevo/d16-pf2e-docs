// This simple macro will set all tokens in the
// current scene to display their names on hover.

// I created this macro to work with Foundry modules
// of Paizo APs, because they routinely have hoverable
// names turned off.

// You don't need to change any code in this macro.

const updates = canvas.tokens.placeables.map(token => ({
  _id: token.id,
  displayName: CONST.TOKEN_DISPLAY_MODES.HOVER  
}));
await canvas.scene.updateEmbeddedDocuments("Token", updates);