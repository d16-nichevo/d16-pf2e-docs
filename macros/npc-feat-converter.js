// Sometimes I like to add PC feats to NPCs, but Foundry
// doesn't let you drag-and-drop PC feats onto NPC Actors.
// This macro acts as a "converter", turning a PC feat into
// something that can be dropped or added to an NPC actor.

// Be aware it creates temporary items in the Items area.
// There's a button in the macro to to clean up your most
// recent conversion. But if you forget, they're all kept
// in a folder called "NPC Feat Conversions" so they're
// easy to manually clean up.

// You don't need to change any code below.

const ACTION_ICONS = {
    action: {
        1: "OneAction",
        2: "TwoActions",
        3: "ThreeActions"
    },
    reaction: "Reaction",
    free: "FreeAction",
    passive: "Passive"
};
const content = `
<div class="npc-feat-converter" style="padding-right:8px;">
    <div id="npc-feat-drop"
         style="border:2px dashed var(--color-border-light-2);
                border-radius:8px; padding:28px 12px;
                text-align:center; margin-bottom:12px;">
        <i class="fa-solid fa-download"
           style="font-size:24px; margin-bottom:10px;"></i>
        <p><strong>Drop a PF2e feat here</strong></p>
        <p class="hint">Drag a feat from a compendium or the Items directory.</p>
    </div>
    <div id="npc-feat-status" style="margin:8px 0;">
        Waiting for feat...
    </div>
    <div id="npc-feat-result" hidden
         style="border:1px solid var(--color-border-light-2);
                border-radius:8px; padding:12px;">
        <h3 id="npc-feat-name"></h3>
        <div style="margin:8px 0;">
            <label>NPC Action Category</label>
            <select id="npc-feat-category" style="width:100%;">
                <option value="offensive">Offensive</option>
                <option value="defensive">Defensive</option>
                <option value="interaction">Interaction</option>
            </select>
        </div>
        <hr>
        <p>
            <i class="fa-solid fa-grip-vertical"></i>
            <a id="npc-feat-drag" draggable="true"
               style="cursor:grab;">
                Drag converted action onto an NPC
            </a>
        </p>
        <button type="button" id="npc-feat-add"
                style="width:100%; margin-top:8px;">
            Add to selected NPC
        </button>
        <button type="button" id="npc-feat-delete"
                style="width:100%; margin-top:5px;">
            Delete world item
        </button>
    </div>
</div>
`;
const dialog = new Dialog({
    title: "NPC Feat Converter",
    content,
    height: "auto",
    resizable: true,
    buttons: {
        close: {
            label: "Close"
        }
    },
    render: html => {
        const root = html[0];
        const dropZone = root.querySelector("#npc-feat-drop");
        const status = root.querySelector("#npc-feat-status");
        const result = root.querySelector("#npc-feat-result");
        const nameDisplay = root.querySelector("#npc-feat-name");
        const dragLink = root.querySelector("#npc-feat-drag");
        const addButton = root.querySelector("#npc-feat-add");
        const deleteButton = root.querySelector("#npc-feat-delete");
        const categorySelect = root.querySelector("#npc-feat-category");
        let convertedItem = null;
        let conversionFolder = null;
        let folderCreatedByMacro = false;
        dropZone.addEventListener("dragover", event => {
            event.preventDefault();
            event.dataTransfer.dropEffect = "copy";
            dropZone.style.background = "var(--color-border-light-1)";
        });
        dropZone.addEventListener("dragleave", () => {
            dropZone.style.background = "";
        });
        dropZone.addEventListener("drop", async event => {
            event.preventDefault();
            dropZone.style.background = "";
            try {
                const raw = event.dataTransfer.getData("text/plain");
                if (!raw) throw new Error("No item data received.");
                const dragData = JSON.parse(raw);
                let uuid = dragData.uuid;
                if (!uuid && dragData.pack && dragData.id) {
                    uuid = `Compendium.${dragData.pack}.Item.${dragData.id}`;
                }
                if (!uuid && dragData.id) {
                    uuid = `Item.${dragData.id}`;
                }
                if (!uuid) {
                    throw new Error("Could not identify the dragged item.");
                }
                const feat = await fromUuid(uuid);
                if (!feat) {
                    throw new Error("Could not find the dragged item.");
                }
                if (feat.type !== "feat") {
                    throw new Error("Please drop a PF2e feat, not another item type.");
                }
                status.textContent = `Converting ${feat.name}...`;
                const system = feat.system;
                const actionType = system.actionType?.value ?? "passive";
                const actionCount = system.actions?.value ?? null;
                const validTraits = CONFIG.PF2E.actionTraits ?? {};
                const traits = (system.traits?.value ?? [])
                    .filter(trait => Object.hasOwn(validTraits, trait));
                const rarity = system.traits?.rarity ?? "common";
                let iconName = ACTION_ICONS[actionType];
                if (typeof iconName === "object") {
                    iconName = iconName[actionCount] ?? "OneAction";
                }
                if (!iconName) iconName = "Passive";
                const image = `systems/pf2e/icons/actions/${iconName}.webp`;
                const description =
                    `@embed[inline ${feat.uuid}]{${feat.name}}`;
                const itemData = {
                    name: feat.name,
                    type: "action",
                    img: image,
                    system: {
                        actionType: {
                            value: actionType
                        },
                        actions: {
                            value: actionCount
                        },
                        category: categorySelect.value,
                        description: {
                            value: description
                        },
                        publication: foundry.utils.deepClone(
                            system.publication ?? {
                                title: "Homebrew",
                                license: "OGL",
                                remaster: false
                            }
                        ),
                        rules: [],
                        traits: {
                            rarity,
                            value: traits
                        }
                    }
                };
                const folderName = "NPC Feat Conversions";
                conversionFolder = game.folders.find(f =>
                    f.type === "Item" && f.name === folderName
                );
                folderCreatedByMacro = !conversionFolder;
                if (!conversionFolder) {
                    conversionFolder = await Folder.create({
                        name: folderName,
                        type: "Item"
                    });
                }
                itemData.folder = conversionFolder.id;
                convertedItem = await Item.create(itemData);
                if (!convertedItem) {
                    throw new Error("Failed to create the converted item.");
                }
                nameDisplay.textContent = feat.name;
                status.textContent = "Conversion successful!";
                result.hidden = false;
                requestAnimationFrame(() => {
                const app = root.closest(".app");
                  if (app) {
                    const position = dialog.position;
                    dialog.setPosition({
                      height: "auto"
                    });
                  }
                });
                ui.notifications.info(
                    `Converted ${feat.name} into an NPC action.`
                );
                dragLink.addEventListener("dragstart", event => {
                    const dragData = convertedItem.toDragData();
                    event.dataTransfer.setData(
                        "text/plain",
                        JSON.stringify(dragData)
                    );
                    event.dataTransfer.effectAllowed = "copy";
                });
            } catch (error) {
                console.error("NPC Feat Converter:", error);
                status.textContent = `Error: ${error.message}`;
                ui.notifications.error(error.message);
            }
        });
        addButton.addEventListener("click", async () => {
            if (!convertedItem) return;
            const token = canvas.tokens.controlled[0];
            const actor = token?.actor;
            if (!actor || actor.type !== "npc") {
                ui.notifications.warn(
                    "Please select an NPC token first."
                );
                return;
            }
            try {
                const itemData = convertedItem.toObject();
                delete itemData._id;
                delete itemData.folder;
                // Apply the currently selected category.
                itemData.system.category = categorySelect.value;
                await actor.createEmbeddedDocuments(
                    "Item",
                    [itemData]
                );
                ui.notifications.info(
                    `Added ${convertedItem.name} to ${actor.name}.`
                );
            } catch (error) {
                console.error("NPC Feat Converter:", error);
                ui.notifications.error(error.message);
            }
        });
        deleteButton.addEventListener("click", async () => {
            if (!convertedItem) return;
            await convertedItem.delete();
            if (folderCreatedByMacro && conversionFolder) {
                const remainingItems = game.items.filter(item =>
                    item.folder?.id === conversionFolder.id
                );
                if (remainingItems.length === 0) {
                    await conversionFolder.delete();
                }
            }
            convertedItem = null;
            result.hidden = true;
            status.textContent = "World item deleted.";
            ui.notifications.info("Converted world item deleted.");
            dialog.setPosition({
              height: "auto"
            });
        });
    }
}).render(true);