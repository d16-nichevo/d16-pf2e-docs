// A one-stop macro for rolling common flat checks,
// such as those involved with Concealed, Hidden,
// Grabbed, Stupefied and Dying.

// By default, the flat check dialog is shown privately to:
// 1) The user who clicked the macro.
// 2) If a single token is selected, the owner of that token.
//    (This lets you show it to other people.)
// Set the below to "true" to make it always show to everyone
// instead.
const SHOW_TO_EVERYONE = false;

// You don't need to make any changes to the code below.

let oneTokenSelected = canvas.tokens.controlled.length == 1
let actor = canvas.tokens.controlled[0]?.actor;
let persistent = (actor?.conditions?.filter(c => c.slug === "persistent-damage")?.length ?? 0) > 0;
let grabbed = (actor?.conditions?.filter(c => c.slug === "grabbed")?.length ?? 0) > 0;
let stupefied = actor?.conditions?.find(c => c.slug === "stupefied")?.value ?? 0;
let dying = actor?.conditions?.find(c => c.slug === "dying")?.value ?? 0;

let persistentRow = "";
if ((oneTokenSelected && persistent) || !oneTokenSelected) {
    persistentRow = `
<tr>
<td style="padding:0;"><img src="systems/pf2e/icons/conditions/persistent-damage.webp" style="max-height:50px;"/></td>
<td>Persistent Damage Recovery<br/>@Check[type:Flat|dc:15|showDC:all]</td>
</tr>`;
}

let grabbedRow = "";
if ((oneTokenSelected && grabbed) || !oneTokenSelected) {
    grabbedRow = `
<tr>
<td style="padding:0;"><img src="systems/pf2e/icons/conditions/grabbed.webp" style="max-height:50px;"/></td>
<td>Manipulate when @UUID[Compendium.pf2e.conditionitems.Item.kWc1fhmv9LBiTuei]{Grabbed}<br/>@Check[type:Flat|dc:5|showDC:all]</td>
</tr>`;
}

let stupefiedRow = "";
if (oneTokenSelected && stupefied > 0) {
    stupefiedRow = `
<tr>
<td style="padding:0;"><img src="systems/pf2e/icons/conditions/stupefied.webp" style="max-height:50px;"/></td>
<td>Cast while @UUID[Compendium.pf2e.conditionitems.Item.e1XGnhKNSQIm5IXg]{Stupefied}<br/>@Check[type:Flat|dc:${5 + stupefied}|showDC:all]</td>
</tr>`;
} else if(!oneTokenSelected) {
    stupefiedRow = `
<tr>
<td style="padding:0;"><img src="systems/pf2e/icons/conditions/stupefied.webp" style="max-height:50px;"/></td>
<td>Cast while @UUID[Compendium.pf2e.conditionitems.Item.e1XGnhKNSQIm5IXg]{Stupefied}<br/>5 + Stupefied value [[/r 1d20 # Flat Check Roll, DC 5 + Stupefied value]]</td>
</tr>`;
}

let dyingRow = "";
if (oneTokenSelected && dying > 0) {
    dyingRow = `
<tr>
<td style="padding:0;"><img src="systems/pf2e/icons/conditions/dying.webp" style="max-height:50px;"/></td>
<td>@UUID[Compendium.pf2e.conditionitems.Item.yZRUzMqrMmfLu0V1]{Dying} Recovery Check<br/>@Check[type:Flat|dc:${10 + dying}|showDC:all]</td>
</tr>`;
} else if(!oneTokenSelected) {
    dyingRow = `
<tr>
<td style="padding:0;"><img src="systems/pf2e/icons/conditions/dying.webp" style="max-height:50px;"/></td>
<td>@UUID[Compendium.pf2e.conditionitems.Item.yZRUzMqrMmfLu0V1]{Dying} Recovery Check<br/>10 + Dying value [[/r 1d20 # Flat Check Roll, DC 10 + Dying value]]</td>
</tr>`;
}

let html=`
<h3>Flat Check Roller</h3>
<table class="d16-flat-check-roller">
<tbody>
<tr>
    <td style="padding:0;"><img src="systems/pf2e/icons/conditions/concealed.webp" style="max-height:50px;"/></td>
    <td>Target @UUID[Compendium.pf2e.conditionitems.Item.DmAIPqOBomZ7H95W]{Concealed}<br/>@Check[type:Flat|dc:5|showDC:all]</td>
</tr>
<tr>
    <td style="padding:0;"><img src="systems/pf2e/icons/conditions/hidden.webp" style="max-height:50px;"/></td>
    <td>Target @UUID[Compendium.pf2e.conditionitems.Item.iU0fEDdBp3rXpTMC]{Hidden}<br/>@Check[type:Flat|dc:11|showDC:all]</td>
</tr>
${grabbedRow}
${persistentRow}
${stupefiedRow}
${dyingRow}
</tbody>
</table>`;

if (!oneTokenSelected) {
    html = html + `<small><em>Use this macro with exactly one token selected to have these checks tailored to that character's condtions.</em></small>`;
} else {
    html = html + `<small><em>Checks tailored to ${actor.name}'s conditions.</em></small>`;
}

let chatMessageData = {
content: html
};

if (!SHOW_TO_EVERYONE) {
    let recipients = [game.user.id];

    if (oneTokenSelected && actor) {
        recipients.push(...game.users.filter(user => actor.testUserPermission(user, "OWNER")).map(user => user.id));
    }

    chatMessageData.whisper = [...new Set(recipients)];
}

ChatMessage.create(chatMessageData);