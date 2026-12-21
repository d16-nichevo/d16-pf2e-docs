// This macro will show all macros in a Macro Folder
// in a nice little menu. I like this macro because
// I can't fit everything I want as GM on the hotbar.
// This basically lets me have sub-menus in the hotbar.

// More info on Macro Folders:
// https://foundryvtt.com/article/macros/

// To use this, change the below folderName in the code
// to the name of your Macro Folder:
const folderName = "Campaign Things";

// You don't need to change anything under this line.

const DIALOG_ID = "d16-macro-folder-popup";
let existing = Object.values(ui.windows).find(w => w.id === DIALOG_ID);
if (existing) {
  existing.close();
  return;
}
const folder = game.folders.find(f => f.name === folderName && f.type === "Macro");
if (!folder) {
  return ui.notifications.error(`Folder "${folderName}" not found.`);
}
let macros = game.macros.filter(m => m.folder?.id === folder.id);
if (!macros.length) {
  return ui.notifications.warn(`No macros found in "${folderName}".`);
}
macros.sort((a, b) => a.name.localeCompare(b.name));
let content = `<div class="macro-grid" style="display:grid; grid-template-columns: repeat(auto-fill, 64px); gap: 10px;">`;
for (let macro of macros) {
  content += `
    <div class="macro-button" data-macro-id="${macro.id}" style="text-align:center; cursor:pointer;">
      <img src="${macro.img}" width="64" height="64" style="border:1px solid #888; border-radius:5px;">
      <div style="font-size:10px;">${macro.name}</div>
    </div>
  `;
}
content += `</div>`;
let dialog = new Dialog({
  title: `Macros: ${folderName}`,
  content: content,
  buttons: {},
  render: html => {
    html.find(".macro-button").click(ev => {
      const macroId = ev.currentTarget.dataset.macroId;
      const macro = game.macros.get(macroId);
      if (macro) macro.execute();
      dialog.close();
    });
  }
}, {
  id: DIALOG_ID
});
dialog.render(true);