// This macro allows you to roll a saving throw
// for multiple selected tokens at once.
// It can either use a DC from a recent chat message
// or you can enter a DC manually. It will roll the
// appropriate saving throw for each token's actor and
// display the results in a chat message, grouped by
// degree of success. Each group will have a button to
// select all tokens that rolled that degree of success.

// You don't need to change any code in this macro.

(async () => {
    const tokens = canvas.tokens.controlled;
    if (!tokens.length) {
        ui.notifications.error("You must select at least one token.");
        return;
    }
    const recentMessages = game.messages.contents
        .slice(-40)
        .reverse();
    const chatButtons = [];
    for (const message of recentMessages) {
        const doc = new DOMParser().parseFromString(
            message.content,
            "text/html"
        );
        const buttons = doc.querySelectorAll(`
            button[data-action="spell-save"][data-save][data-dc],
            a.inline-check[data-pf2-check][data-pf2-dc]
        `);
        buttons.forEach(button => {
            const isSpellSave =
                button.dataset.action === "spell-save";
            const saveType = isSpellSave
                ? button.dataset.save
                : button.dataset.pf2Check;
            const dc = Number(
                isSpellSave
                    ? button.dataset.dc
                    : button.dataset.pf2Dc
            );
            if (
                !["reflex", "fortitude", "will"].includes(saveType) ||
                !Number.isInteger(dc) ||
                dc < 1
            ) return;
            const card = button.closest(
                ".pf2e.chat-card.item-card"
            ) ?? button.closest("[data-actor-id][data-item-id]");
            const speaker =
                message.speaker?.alias ?? "Unknown speaker";
            const label = button.textContent.trim();
            chatButtons.push({
                messageId: message.id,
                label: `${speaker}: ${label}`,
                saveType,
                dc,
                actorId: card?.dataset.actorId ?? null,
                itemId: card?.dataset.itemId ?? null,
                itemUuid: button.dataset.itemUuid ?? null,
                kind: isSpellSave ? "Spell Save" : "Inline Check"
            });
        });
    }
    const escapeHTML = foundry.utils.escapeHTML;
    const chatOptions = chatButtons.length
        ? chatButtons.map((button, index) => `
            <option value="${index}">
                ${escapeHTML(button.label)}
            </option>
        `).join("")
        : `<option value="">No spell-save buttons found</option>`;
    const content = `
        <div class="form-group">
            <label><strong>DC Source</strong></label>
            <select id="mass-save-source" style="width:100%;">
                <option value="chat" ${chatButtons.length ? "" : ""}>
                    Use a chat DC button
                </option>
                <option value="manual" ${chatButtons.length ? "" : "selected"}>
                    Enter DC manually
                </option>
            </select>
        </div>
        <hr>
        <div id="mass-save-chat-fields">
            <div class="form-group">
                <label><strong>Chat DC Button</strong></label>
                <select id="mass-save-chat-button"
                        style="width:100%;"
                        ${chatButtons.length ? "" : "disabled"}>
                    ${chatOptions}
                </select>
            </div>
            <p style="font-size:11px;color:gray;">
                Buttons are collected from the 40 most recent
                chat messages.
            </p>
            <div style="height: 20px;"></div>
        </div>
        <div id="mass-save-manual-fields" style="display:none;">
            <div class="form-group">
                <label><strong>Saving Throw</strong></label>
                <select id="mass-save-type" style="width:100%;">
                    <option value="reflex">Reflex</option>
                    <option value="fortitude">Fortitude</option>
                    <option value="will">Will</option>
                </select>
            </div>
            <div class="form-group">
                <label><strong>Difficulty Class (DC)</strong></label>
                <input id="mass-save-dc"
                       type="number"
                       value="20"
                       min="1"
                       style="width:100%;">
            </div>
        </div>
        <hr>
        <div class="form-group">
            <label>
                <input type="checkbox"
                       id="mass-save-damaging"
                       checked>
                <strong>Damaging effect</strong>
            </label>
            <p style="font-size:11px;color:gray;">
                Adds the damaging-effect roll option,
                enabling Bulwark and similar automation.
            </p>
        </div>
        <p>
            Rolling for <strong>${tokens.length}</strong>
            selected token(s).
        </p>
    `;
    new Dialog({
        title: "Mass Saving Throws",
        content,
        render: html => {
            const root = html[0] ?? html;
            const source = root.querySelector("#mass-save-source");
            const chatMode = source.value === "chat";
            root.querySelector(
                "#mass-save-chat-fields"
            ).style.display = chatMode ? "" : "none";
            root.querySelector(
                "#mass-save-manual-fields"
            ).style.display = chatMode ? "none" : "";
            source.addEventListener("change", () => {
                const chatMode = source.value === "chat";
                root.querySelector(
                    "#mass-save-chat-fields"
                ).style.display = chatMode ? "" : "none";
                root.querySelector(
                    "#mass-save-manual-fields"
                ).style.display = chatMode ? "none" : "";
            });
        },
        buttons: {
            roll: {
                label: "Roll Saves",
                callback: async html => {
                    const root = html[0] ?? html;
                    const source = root.querySelector(
                        "#mass-save-source"
                    ).value;
                    let saveType;
                    let dc;
                    let extraRollOptions = [];
                    let sourceDescription = "";
                    const damaging = root.querySelector(
                        "#mass-save-damaging"
                    ).checked;
                    if (source === "chat") {
                        const index = Number(
                            root.querySelector(
                                "#mass-save-chat-button"
                            ).value
                        );
                        const selected = chatButtons[index];
                        if (!selected) {
                            ui.notifications.error(
                                "Please select a valid chat DC button."
                            );
                            return;
                        }
                        saveType = selected.saveType;
                        dc = selected.dc;
                        sourceDescription = selected.label;
                        let originActor = selected.actorId
                            ? game.actors.get(selected.actorId)
                            : null;
                        let originItem = null;
                        if (selected.itemUuid) {
                            originItem = await fromUuid(selected.itemUuid);
                            if (originItem) {
                                originActor = originItem.actor ?? originItem.parent;
                            }
                        }
                        else if (originActor && selected.itemId) {
                            originItem = originActor.items.get(selected.itemId);
                        }
                        if (originItem) {
                            if (typeof originItem.getRollOptions === "function") {
                                extraRollOptions.push(
                                    ...originItem.getRollOptions("item")
                                );
                            } else {
                                const traits =
                                    originItem.system?.traits?.value ?? [];
                                extraRollOptions.push(
                                    ...traits.map(t => `item:trait:${t}`)
                                );
                            }
                        } else {
                            ui.notifications.warn(
                                "Could not retrieve the originating spell/item. " +
                                "Its traits may not be included."
                            );
                        }
                        if (originActor &&
                            typeof originActor.getRollOptions === "function") {
                            extraRollOptions.push(
                                ...originActor.getRollOptions("origin")
                            );
                        }
                    } else {
                        saveType = root.querySelector(
                            "#mass-save-type"
                        ).value;
                        dc = Number(
                            root.querySelector("#mass-save-dc").value
                        );
                        sourceDescription = "Manual DC";
                    }
                    if (
                        !["reflex", "fortitude", "will"].includes(saveType) ||
                        !Number.isInteger(dc) ||
                        dc < 1
                    ) {
                        ui.notifications.error("Invalid saving throw or DC.");
                        return;
                    }
                    if (damaging) {
                        extraRollOptions.push("damaging-effect");
                    }
                    extraRollOptions = [
                        ...new Set(extraRollOptions)
                    ];
                    const degrees = {
                        3: { label: "Critical Success", tokens: [] },
                        2: { label: "Success", tokens: [] },
                        1: { label: "Failure", tokens: [] },
                        0: { label: "Critical Failure", tokens: [] }
                    };
                    for (const token of tokens) {
                        const actor = token.actor;
                        if (!actor) continue;
                        const save = actor.saves?.[saveType];
                        if (!save) {
                            console.warn(
                                `Mass Save: ${actor.name} has no ${saveType} save.`
                            );
                            continue;
                        }
                        try {
                            const roll = await save.roll({
                                dc: { value: dc },
                                skipDialog: true,
                                extraRollOptions
                            });
                            if (!roll) continue;
                            const degree = roll.degreeOfSuccess;
                            if (degrees[degree]) {
                                degrees[degree].tokens.push(token);
                            }
                        } catch (error) {
                            console.error(
                                `Mass Save: Error rolling for ${actor.name}`,
                                error
                            );
                        }
                    }
                    let messageContent = `
                        <img src="icons/magic/fire/explosion-mushroom-nuke-orange.webp" style="float:right; max-width:64px;"/>
                        <div><h4>Mass Saving Throws</h4></div>
                        <p>
                            <strong>
                                ${saveType.charAt(0).toUpperCase() +
                                  saveType.slice(1)}
                                Save DC ${dc}
                            </strong>
                        </p>
                        <p style="font-size:11px;color:gray;">
                            Source: ${escapeHTML(sourceDescription)}
                        </p>
                        <hr>
                    `;
                    for (const [degree, group] of Object.entries(degrees)) {
                        messageContent += `
                            <div style="margin-bottom:12px;">
                                <h3>${group.label}</h3>
                        `;
                        if (group.tokens.length) {
                            messageContent += "<ul>";
                            for (const token of group.tokens) {
                                messageContent += `
                                    <li>${escapeHTML(token.name)}</li>
                                `;
                            }
                            messageContent += "</ul>";
                            const tokenIds = group.tokens
                                .map(t => t.id)
                                .join(",");
                            messageContent += `
                                <button
                                    type="button"
                                    class="mass-save-select"
                                    data-token-ids="${tokenIds}">
                                    Select ${group.tokens.length} Token(s)
                                </button>
                            `;
                        } else {
                            messageContent += "<p><em>None</em></p>";
                        }
                        messageContent += "</div><hr>";
                    }
                    const batchId = foundry.utils.randomID();
                    messageContent = messageContent.replaceAll(
                        'class="mass-save-select"',
                        `class="mass-save-select" data-batch-id="${batchId}"`
                    );
                    const hookId = Hooks.on(
                        "renderChatMessage",
                        (message, html) => {
                            const root = html[0] ?? html;
                            const buttons = root.querySelectorAll(
                                `.mass-save-select[data-batch-id="${batchId}"]`
                            );
                            if (!buttons.length) return;
                            buttons.forEach(button => {
                                button.addEventListener("click", async () => {
                                    const ids = button.dataset.tokenIds.split(",");
                                    canvas.tokens.releaseAll();
                                    for (const id of ids) {
                                        const token = canvas.tokens.get(id);
                                        if (token) {
                                            token.control({
                                                releaseOthers: false
                                            });
                                        } else {
                                            console.warn(
                                                `Mass Save: Could not find token ${id}`
                                            );
                                        }
                                    }
                                    console.log(
                                        `Mass Save: Selected ${ids.length} token(s).`
                                    );
                                });
                            });
                            Hooks.off("renderChatMessage", hookId);
                        }
                    );
                    await ChatMessage.create({
                        content: messageContent
                    });
                }
            },
            cancel: {
                label: "Cancel"
            }
        },
        default: "roll"
    }).render(true);
})();