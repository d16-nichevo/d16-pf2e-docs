// This macro allows you to attach any inventory item
// to any other inventory item.
// It can be a handy way to track things like talismans,
// spellhearts, or runes.
// (Don't attach things to consumables. That doesn't work.)

// This macro created by u/YellowAfterlife
// For more information:
// https://www.reddit.com/r/Pathfinder2e/comments/1vxz0j9/foundry_attach_anything_to_anything/

const title = "YAL's Simple Item Attacher";

const {HTMLDocumentTagsElement} = foundry.applications.elements;
const {createFormGroup} = foundry.applications.fields;
const content = document.createElement("div");
content.append(createFormGroup({
  label: "Item",
  input: HTMLDocumentTagsElement.create({
    type: "Item",
    single: true,
    name: "item"
  })
}));
content.append(createFormGroup({
  label: "Attachment(s)",
  input: HTMLDocumentTagsElement.create({
    type: "Item",
    single: false,
    name: "attachments"
  })
}));
const result = await foundry.applications.api.Dialog.input({
  window: { title },
  content
});
if (!result) return;
const item = await fromUuid(result.item);
for (const attachmentUuid of result.attachments) {
  const attachment = await fromUuid(attachmentUuid);
  if (item != attachment) await item.attach(attachment);
}