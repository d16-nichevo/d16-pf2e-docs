// This macro lets you setup the Dynamic Token Ring module
// for either selected tokens or an Actor's prototype token.

// You don't need to make any changes to the code below.

const DEFAULT_SCALE = 1.22;
const selectedTokens = canvas.tokens.controlled;
let droppedActor = null;
function getSettings(html) {
    const root = html[0] ?? html;
    const scale = Math.min(3, Math.max(
        0.5,
        Number(root.querySelector("#dtr-scale").value)
    ));
    const ringColour = root.querySelector("#dtr-ring-colour").value;
    const backgroundColour = root.querySelector("#dtr-background-colour").value;
    return {
        scale: Math.round(scale * 100) / 100,
        ringColour,
        backgroundColour
    };
}
function getTokenChanges(settings) {
    return {
        "flags.pf2e.autoscale": false,
        "texture.scaleX": settings.scale,
        "texture.scaleY": settings.scale,
        "ring.enabled": true,
        "ring.subject.scale": settings.scale,
        "ring.colors.ring": settings.ringColour,
        "ring.colors.background": settings.backgroundColour
    };
}
const content = `
<div class="dtr-macro">
    <div style="margin-bottom: 6px;">
        <strong>Scale and subject scale correction</strong>
    </div>
    <div style="display: flex; align-items: center; gap: 12px;">
        <input
            type="range"
            id="dtr-scale"
            min="0.5"
            max="3"
            step="0.02"
            value="${DEFAULT_SCALE}"
            style="flex: 1;"
        >
        <input
            type="number"
            id="dtr-scale-number"
            min="0.5"
            max="3"
            step="0.02"
            value="${DEFAULT_SCALE}"
            style="width: 65px;"
        >
    </div>
    <div style="display: flex; justify-content: space-between; font-size: 0.85em; opacity: 0.7;">
        <span>0.5</span>
        <span>3.0</span>
    </div>
    <p style="font-size: 0.85em; margin-top: 8px;">
           target="_blank" rel="noopener noreferrer">
            Feather and Frame
        </a>
        uses values of <strong>1.22</strong> for Standard
        and <strong>2.44</strong> for Oversized.
    </p>
    <hr>
    <div style="margin-bottom: 8px;">
        <strong>Colours</strong>
    </div>
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
        <label for="dtr-ring-colour">Ring colour</label>
        <input
            type="color"
            id="dtr-ring-colour"
            value="#FFFFFF"
        >
    </div>
    <div style="display: flex; align-items: center; justify-content: space-between;">
        <label for="dtr-background-colour">Background colour</label>
        <input
            type="color"
            id="dtr-background-colour"
            value="#ffffff"
        >
    </div>
    <hr>
    <div style="margin-bottom: 8px;">
        <strong>Actor prototype token</strong>
    </div>
    <div
        id="dtr-drop-zone"
        style="
            border: 2px dashed var(--color-border-light-tertiary);
            border-radius: 6px;
            padding: 18px;
            text-align: center;
            margin-bottom: 8px;
        "
    >
        <i class="fas fa-user-plus"
           style="font-size: 24px; margin-bottom: 8px;"></i>
        <div id="dtr-drop-text">
            Drag an Actor here
        </div>
        <div style="font-size: 0.8em; opacity: 0.7; margin-top: 4px;">
            To configure its prototype token
        </div>
    </div>
    <div style="font-size: 0.85em; opacity: 0.7;">
        You can also apply these settings to the currently
        selected canvas tokens.
    </div>
</div>
`;
const dialog = new Dialog({
    title: "Dynamic Token Ring Setup",
    content,
    buttons: {
        selected: {
            icon: '<i class="fas fa-check"></i>',
            label: "Apply to Selected Tokens",
            callback: async (html) => {
                if (!selectedTokens.length) {
                    ui.notifications.warn(
                        "No canvas tokens were selected."
                    );
                    return;
                }
                const settings = getSettings(html);
                const changes = getTokenChanges(settings);
                try {
                    for (const token of selectedTokens) {
                        await token.document.update(changes);
                    }
                    ui.notifications.info(
                        `Dynamic Token Ring settings applied to ${selectedTokens.length} token(s).`
                    );
                } catch (error) {
                    console.error("Dynamic Token Ring Setup:", error);
                    ui.notifications.error(
                        "Could not update the selected tokens. See console for details."
                    );
                }
            }
        },
        actor: {
            icon: '<i class="fas fa-user"></i>',
            label: "Apply to Actor Prototype",
            callback: async (html) => {
                if (!droppedActor) {
                    ui.notifications.warn(
                        "Please drag an Actor into the drop area first."
                    );
                    return;
                }
                const settings = getSettings(html);
                const changes = getTokenChanges(settings);
                const prototypeChanges = {};
                for (const [key, value] of Object.entries(changes)) {
                    prototypeChanges[`prototypeToken.${key}`] = value;
                }
                try {
                    await droppedActor.update(prototypeChanges);
                    ui.notifications.info(
                        `Dynamic Token Ring settings applied to ${droppedActor.name}'s prototype token.`
                    );
                } catch (error) {
                    console.error("Dynamic Token Ring Setup:", error);
                    ui.notifications.error(
                        "Could not update the Actor prototype. Check permissions and console."
                    );
                }
            }
        },
        cancel: {
            icon: '<i class="fas fa-times"></i>',
            label: "Cancel Operation"
        }
    },
    default: "selected",
    render: (html) => {
        const root = html[0] ?? html;
        const slider = root.querySelector("#dtr-scale");
        const number = root.querySelector("#dtr-scale-number");
        slider.addEventListener("input", () => {
            number.value = slider.value;
        });
        number.addEventListener("input", () => {
            const value = Number(number.value);
            if (Number.isFinite(value)) {
                slider.value = Math.min(3, Math.max(0.5, value));
            }
        });
        number.addEventListener("change", () => {
            const value = Math.min(3, Math.max(
                0.5,
                Number(number.value) || DEFAULT_SCALE
            ));
            number.value = value;
            slider.value = value;
        });
        const dropZone = root.querySelector("#dtr-drop-zone");
        const dropText = root.querySelector("#dtr-drop-text");
        dropZone.addEventListener("dragover", event => {
            event.preventDefault();
            dropZone.style.borderColor = "var(--color-border-highlight)";
        });
        dropZone.addEventListener("dragleave", () => {
            dropZone.style.borderColor =
                "var(--color-border-light-tertiary)";
        });
        dropZone.addEventListener("drop", async event => {
            event.preventDefault();
            dropZone.style.borderColor =
                "var(--color-border-light-tertiary)";
            try {
                const rawData =
                    event.dataTransfer.getData("text/plain");
                const data = JSON.parse(rawData);
                if (data.type !== "Actor") {
                    ui.notifications.warn(
                        "Please drop an Actor, not an Item or another document."
                    );
                    return;
                }
                const uuid = data.uuid ??
                    (data.id ? `Actor.${data.id}` : null);
                if (!uuid) {
                    ui.notifications.warn(
                        "Could not identify the dropped Actor."
                    );
                    return;
                }
                const actor = await fromUuid(uuid);
                if (!actor || actor.documentName !== "Actor") {
                    ui.notifications.warn(
                        "Could not find the dropped Actor."
                    );
                    return;
                }
                droppedActor = actor;
                dropText.innerHTML =
                    `<strong>${foundry.utils.escapeHTML(actor.name)}</strong>`;
                ui.notifications.info(
                    `Selected ${actor.name} for prototype token configuration.`
                );
            } catch (error) {
                console.error("Actor drop error:", error);
                ui.notifications.warn(
                    "Could not read the dropped Actor."
                );
            }
        });
    }
});
dialog.render(true);