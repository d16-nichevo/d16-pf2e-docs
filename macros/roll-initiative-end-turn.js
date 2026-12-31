// This macro combines rolling initiative and ending your turn into
// a single action.

// When one or more eligible, selected combatants (player characters 
// or NPCs) haven't rolled initiative, it displays a dialog allowing
// you to choose an initiative skill and roll for all of them.

// Otherwise it just ends the current turn.

// Holding Shift when clicking Roll Initiative suppresses individual
// roll dialogs, making it easier to roll initiative for multiple NPCs
// at once.

// You don't need to change the code below.

(async () => {
    const SKILLS = ["perception","acrobatics","arcana","athletics","crafting","deception","diplomacy","intimidation","medicine","nature","occultism","performance","religion","society","stealth","survival","thievery"];
    const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
    const ownsActor = actor => game.user.isGM || actor?.isOwner === true;
    const validToken = token => token?.actor && ownsActor(token.actor) && ["character","npc"].includes(token.actor.type);
    let combat = game.combat && (!game.combat.scene || game.combat.scene.id === canvas.scene.id) ? game.combat : null;
    if (!combat && !game.user.isGM) {
        ui.notifications.error("No active encounter.");
        return;
    }
    const getCombatant = token => combat?.combatants.find(c => c.tokenId === token.id);
    const isEligible = token => {
        const combatant = getCombatant(token);
        return !combatant || combatant.initiative === null || combatant.initiative === undefined;
    };
    let tokens = canvas.tokens.controlled.filter(token => validToken(token) && isEligible(token));
    if (tokens.length === 0 && game.user.character) {
        tokens = canvas.tokens.placeables.filter(token => token.actor?.id === game.user.character.id && validToken(token) && isEligible(token));
    }
    if (tokens.length === 0) {
        if (game.user.isGM) {
            if (combat) {
                if (!combat.started) {
                    await combat.startCombat();
                } else {
                    await combat.nextTurn();
                }
            } else {
                ui.notifications.error("Please select at least one owned token.");
            }
        } else if (combat?.started && combat.combatant && ownsActor(combat.combatant.actor)) {
            await combat.nextTurn();
        } else {
            ui.notifications.error("It's not your turn.");
        }
        return;
    }
    const defaultSkill = tokens.length === 1 && tokens[0].actor.type === "character"
        ? tokens[0].actor.system.initiative?.statistic ?? "perception"
        : "perception";
    const options = SKILLS.map(skill => `<option value="${skill}" ${skill === defaultSkill ? "selected" : ""}>${skill.charAt(0).toUpperCase() + skill.slice(1)}</option>`).join("");
    const names = tokens.map(token => escapeHTML(token.name)).join(", ");
    new Dialog({
        title: "Roll Initiative",
        content: `<p>Choose the initiative skill for:</p><p>${names}</p><div class="form-group"><label>Skill:</label> <select id="initiative-skill">${options}</select></div><br/>`,
        buttons: {
            roll: {
                label: "Roll Initiative",
                callback: async html => {
                    const skill = html.find("#initiative-skill").val();
                    const skipDialog = game.keyboard.isModifierActive(KeyboardManager.MODIFIER_KEYS.SHIFT);
                    if (!combat) {
                        try {
                            combat = await Combat.create({scene: canvas.scene.id, active: true});
                        } catch (error) {
                            console.error("Failed to create encounter:", error);
                            ui.notifications.error("Could not create an encounter.");
                            return;
                        }
                    }
                    const missingTokens = tokens.filter(token => !getCombatant(token));
                    if (missingTokens.length) {
                        try {
                            await TokenDocument.createCombatants(missingTokens.map(token => token.document), {combat});
                        } catch (error) {
                            console.error("Failed to add tokens to encounter:", error);
                            ui.notifications.error("Could not add all tokens to the encounter.");
                            return;
                        }
                    }
                    let successes = 0;
                    const failures = [];
                    for (const token of tokens) {
                        const actor = token.actor;
                        const combatant = getCombatant(token);
                        if (!combatant) {
                            failures.push(token.name);
                            continue;
                        }
                        try {
                            if (actor.type === "character") {
                                await actor.update({"system.initiative.statistic": skill});
                                await actor.initiative.roll({combatant, skipDialog});
                            } else {
                                const originalSkill = actor.system.initiative?.statistic ?? "perception";
                                try {
                                    await actor.update({"system.initiative.statistic": skill});
                                    await actor.initiative.roll({combatant, skipDialog});
                                } finally {
                                    await actor.update({"system.initiative.statistic": originalSkill});
                                }
                            }
                            successes++;
                        } catch (error) {
                            console.error(`Initiative roll failed for ${token.name}:`, error);
                            failures.push(token.name);
                        }
                    }
                    if (successes) {
                        ui.notifications.info(`Initiative rolled for ${successes} combatant${successes === 1 ? "" : "s"}.`);
                    }
                    if (failures.length) {
                        ui.notifications.error(`Failed to roll initiative for: ${failures.join(", ")}.`);
                    }
                }
            },
            cancel: {
                label: "Cancel"
            }
        },
        default: "roll"
    }).render(true);
})();