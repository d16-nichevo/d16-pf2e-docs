// This macro allows you (as GM) to track the
// party's XP in a single location. The players
// don't have access to the figure, so they can't
// accidentally change it.

// The macro uses an actor called "Campaign XP Tracker"
// to store the XP. It will create the actor if need be.

// When you use the macro, it will show a dialog where
// you can add XP, set the XP to a specific value, and
// change the amount of XP needed to level up. When you
// apply changes, it will post a message in chat showing
// the old and new XP values, the difference, and the
// percentage towards the next level.

// You don't need to change any code in this macro.

(async () => {
    const TRACKER_NAME = "Campaign XP Tracker";
    let tracker = game.actors.find(
        actor => actor.name === TRACKER_NAME
    );
    if (!tracker) {
        tracker = await Actor.create({
            name: TRACKER_NAME,
            type: "npc",
            img: "modules/d16-pf2e-module/images/xp.webp",
            ownership: { default: 0 }
        });
        if (!tracker) {
            ui.notifications.error("Could not create XP tracker.");
            return;
        }
    }
    const currentXP = tracker.getFlag("world", "currentXP") ?? 0;
    const neededXP = tracker.getFlag("world", "neededToLevelXP") ?? 1000;
    const formatXP = value => Number(value).toLocaleString();
    const percentage = (current, needed) =>
        needed > 0
            ? (current / needed * 100).toFixed(1)
            : "N/A";
    const content = `
        <form>
            <div style="text-align:center; margin-bottom:18px;">
                <div style="font-size:0.9em; opacity:0.7;">
                    CURRENT CAMPAIGN XP
                </div>
                <div style="font-size:2em; font-weight:bold;">
                    ${formatXP(currentXP)}
                </div>
                <div style="font-size:0.9em; opacity:0.7;">
                    ${percentage(currentXP, neededXP)}% towards next level
                </div>
            </div>
            <hr>
            <div class="form-group">
                <label>Operation</label>
                <select name="operation" style="width:100%;">
                    <option value="add">Add XP</option>
                    <option value="set">Set XP</option>
                </select>
            </div>
            <div class="form-group">
                <label>XP Amount</label>
                <input type="number" name="amount"
                    value="100" min="0" step="1">
            </div>
            <hr>
            <div class="form-group">
                <label>XP Needed to Level</label>
                <input type="number" name="neededXP"
                    value="${neededXP}" min="1" step="1">
            </div>
            <p style="font-size:0.85em; opacity:0.7;">
                Changing the level threshold will update
                the displayed progression percentage.
            </p>
        </form>
    `;
    new Dialog({
        title: "Campaign XP Manager",
        content,
        buttons: {
            apply: {
                label: "Apply Changes",
                icon: '<i class="fas fa-check"></i>',
                callback: async html => {
                    const form = html[0].querySelector("form");
                    const operation = form.operation.value;
                    const amount = Number(form.amount.value);
                    const newNeededXP = Number(form.neededXP.value);
                    if (
                        !Number.isSafeInteger(amount) ||
                        amount < 0 ||
                        !Number.isSafeInteger(newNeededXP) ||
                        newNeededXP < 1
                    ) {
                        ui.notifications.error(
                            "Please enter valid whole numbers. The level threshold must be at least 1."
                        );
                        return;
                    }
                    const oldXP = currentXP;
                    const newXP = operation === "add"
                        ? oldXP + amount
                        : amount;
                    if (!Number.isSafeInteger(newXP)) {
                        ui.notifications.error("XP total is too large.");
                        return;
                    }
                    await tracker.setFlag(
                        "world", "currentXP", newXP
                    );
                    await tracker.setFlag(
                        "world", "neededToLevelXP", newNeededXP
                    );
                    if (newXP !== oldXP) {
                        const difference = newXP - oldXP;
                        const changeText = difference > 0
                            ? `+${formatXP(difference)}`
                            : `-${formatXP(Math.abs(difference))}`;
                        const beforePercent = percentage(
                            oldXP, neededXP
                        );
                        const afterPercent = percentage(
                            newXP, newNeededXP
                        );
                        const content = `
                            <div class="pf2e chat-card">
                                <h3>Campaign XP Updated</h3>
                                <p>
                                    <strong>XP:</strong>
                                    ${formatXP(oldXP)} →
                                    <strong>${formatXP(newXP)}</strong>
                                    (${changeText})
                                </p>
                                <hr>
                                <p>
                                    <strong>Progress towards next level:</strong>
                                </p>
                                <div style="display:flex; justify-content:space-between;">
                                    <span>${beforePercent}%</span>
                                    <strong>${afterPercent}%</strong>
                                </div>
                                <div style="
                                    height:12px;
                                    background:#555;
                                    border-radius:6px;
                                    overflow:hidden;
                                    margin:5px 0;
                                ">
                                    <div style="
                                        height:100%;
                                        width:${Math.max(0, Math.min(100, newXP / newNeededXP * 100))}%;
                                        background:#299d69;
                                    "></div>
                                </div>
                                <p style="font-size:0.85em; opacity:0.8;">
                                    ${formatXP(newXP)} /
                                    ${formatXP(newNeededXP)} XP
                                </p>
                            </div>
                        `;
                        await ChatMessage.create({
                            speaker: ChatMessage.getSpeaker({
                                actor: tracker
                            }),
                            content
                        });
                    }
                    ui.notifications.info(
                        "Campaign XP tracker updated."
                    );
                }
            },
            cancel: {
                label: "Cancel"
            }
        },
        default: "apply",
        render: html => {
            const form = html[0].querySelector("form");
            const operation = form.querySelector(
                '[name="operation"]'
            );
            const amount = form.querySelector(
                '[name="amount"]'
            );
            operation.addEventListener("change", () => {
                amount.value = operation.value === "set"
                    ? currentXP
                    : 100;
            });
        }
    }).render(true);
})();