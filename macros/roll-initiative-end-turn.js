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
    const SKILLS = [
        { key: "perception", label: "Perception" },
        { key: "acrobatics", label: "Acrobatics" },
        { key: "arcana", label: "Arcana" },
        { key: "athletics", label: "Athletics" },
        { key: "crafting", label: "Crafting" },
        { key: "deception", label: "Deception" },
        { key: "diplomacy", label: "Diplomacy" },
        { key: "intimidation", label: "Intimidation" },
        { key: "medicine", label: "Medicine" },
        { key: "nature", label: "Nature" },
        { key: "occultism", label: "Occultism" },
        { key: "performance", label: "Performance" },
        { key: "religion", label: "Religion" },
        { key: "society", label: "Society" },
        { key: "stealth", label: "Stealth" },
        { key: "survival", label: "Survival" },
        { key: "thievery", label: "Thievery" }
    ];
    const notifyError = message => ui.notifications.error(message);
    const notifyWarn = message => ui.notifications.warn(message);
    const isGM = game.user.isGM;
    const isOwned = actor => isGM || actor?.isOwner === true;
    const canRollInitiative = actor =>
        actor && ["character", "npc"].includes(actor.type);
    const hasRolled = combatant =>
        combatant?.initiative !== null &&
        combatant?.initiative !== undefined;
    const combat = game.combat;
    if (!combat) {
        notifyError("No active combat encounter.");
        return;
    }
    const eligible = [];
    for (const token of canvas.tokens.controlled) {
        const combatant = combat.combatants.find(c => {
            if (c.tokenId !== token.id) return false;
            const sceneId = c.sceneId ?? c.token?.parent?.id;
            return !sceneId || sceneId === canvas.scene.id;
        });
        if (!combatant) continue;
        if (hasRolled(combatant)) continue;
        const actor = combatant.actor;
        if (!canRollInitiative(actor)) continue;
        if (!isOwned(actor)) continue;
        eligible.push({
            combatant,
            actor,
            token
        });
    }
    let candidates = eligible;
    if (candidates.length === 0) {
        if (!combat.started) {
            notifyError("The combat encounter has not begun.");
            return;
        }
        const current = combat.combatant;
        if (!current) {
            notifyError("There is no current combatant.");
            return;
        }
        const actor = current.actor;
        if (!isOwned(actor)) {
            notifyError("It's not your turn.");
            return;
        }
        if (!hasRolled(current)) {
            if (!canRollInitiative(actor)) {
                notifyError("The current combatant cannot roll initiative.");
                return;
            }
            candidates = [{
                combatant: current,
                actor,
                token: current.token?.object ?? null
            }];
        } else {
            await combat.nextTurn();
            return;
        }
    }
    const availableSkills = SKILLS.filter(skill =>
        candidates.every(({ actor }) =>
            typeof actor.getStatistic === "function" &&
            actor.getStatistic(skill.key)
        )
    );
    if (availableSkills.length === 0) {
        notifyError("No suitable initiative statistics were found.");
        return;
    }
    let defaultSkill = "perception";
    if (candidates.length === 1) {
        defaultSkill =
            candidates[0].actor.system.initiative?.statistic ??
            "perception";
    }
    if (!availableSkills.some(s => s.key === defaultSkill)) {
        defaultSkill = availableSkills.some(s => s.key === "perception")
            ? "perception"
            : availableSkills[0].key;
    }
    if (candidates.length > 1) {
        defaultSkill = availableSkills.some(s => s.key === "perception")
            ? "perception"
            : availableSkills[0].key;
    }
    const options = availableSkills.map(skill => `
        <option value="${skill.key}"
            ${skill.key === defaultSkill ? "selected" : ""}>
            ${skill.label}
        </option>
    `).join("");
    const candidateNames = candidates
        .map(c => c.actor.name)
        .join(", ");
    new Dialog({
        title: "Roll Initiative",
        content: `
            <form>
                <div class="form-group">
                    <label>Initiative statistic</label>
                    <select id="initiative-statistic" style="width:100%">
                        ${options}
                    </select>
                </div>
                <p>
                    <small>
                        Rolling initiative for:
                        <br>${candidateNames}
                    </small>
                </p>
            </form>
        `,
        buttons: {
            roll: {
                label: "Roll Initiative",
				callback: async (html, button) => {
					const skill = html.find(
						"#initiative-statistic"
					).val();
					const skipDialog = game.keyboard.isModifierActive(
						KeyboardManager.MODIFIER_KEYS.SHIFT
					);
					await rollInitiative(candidates, skill, skipDialog);
				}
            },
            cancel: {
                label: "Cancel"
            }
        },
        default: "roll"
    }).render(true);
    async function rollInitiative(originalCandidates, skill, skipDialog = false) {
        let successes = 0;
        const failures = [];
        for (const original of originalCandidates) {
            try {
                const combatant = combat.combatants.find(
                    c => c.id === original.combatant.id
                );
                if (!combatant) {
                    throw new Error("Combatant is no longer in combat.");
                }
                if (hasRolled(combatant)) {
                    throw new Error("Initiative has already been rolled.");
                }
                const actor = combatant.actor;
                if (!canRollInitiative(actor)) {
                    throw new Error("Unsupported actor type.");
                }
                if (!isOwned(actor)) {
                    throw new Error("You no longer own this actor.");
                }
                if (!actor.getStatistic(skill)) {
                    throw new Error(
                        `The statistic '${skill}' is unavailable.`
                    );
                }
                if (actor.type === "character") {
                    if (actor.system.initiative?.statistic !== skill) {
                        await actor.update({
                            "system.initiative.statistic": skill
                        });
                    }
                    await actor.initiative.roll({ combatant, skipDialog });
                }
                else if (actor.type === "npc") {
                    const originalStatistic =
                        actor.system.initiative?.statistic ?? "perception";
                    let changed = false;
                    try {
                        await actor.update({
                            "system.initiative.statistic": skill
                        });
                        changed = true;
                        await actor.initiative.roll({ combatant, skipDialog });
                    } finally {
                        if (changed) {
                            await actor.update({
                                "system.initiative.statistic":
                                    originalStatistic
                            });
                        }
                    }
                }
                successes++;
            } catch (error) {
                console.error(
                    "Initiative macro error:",
                    original.actor.name,
                    error
                );
                failures.push(
                    `${original.actor.name}: ${error.message}`
                );
            }
        }
        if (successes > 0) {
            ui.notifications.info(
                `Initiative rolled for ${successes} combatant(s).`
            );
        }
        if (failures.length > 0) {
            notifyWarn(
                `Some initiative rolls failed:\n${failures.join("\n")}`
            );
        }
    }
})();