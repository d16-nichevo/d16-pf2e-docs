// There is an end-turn button on the Encounters tab,
// but it can be nice to have it in easier reach as a
// macro on your hotbar.

// All credit for this macro goes to "willisrocks"
// Source: https://github.com/foundry-vtt-community/macros/blob/main/token/end_turn.js

// You may prefer a more advanced version of this macro.
// See: roll-initiative-end-turn.js

// You don't need to change the code below.

const isGM = game.user.isGM;
const isOwner = game.combat.combatant.isOwner;
if (isGM || isOwner) {
    game.combat.nextTurn();
} else {
    ui.notifications.info("As a player you can only advance your turn");
}