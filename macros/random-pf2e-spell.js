// Randomly select a PF2e spell based on criteria.
// Useful for generating random spells scroll and wands.

// You don't need to make any changes to the code below.

const DIALOG_ID = "pf2e-random-spell-dialog";
const existing = Object.values(ui.windows).find(w => w.id === DIALOG_ID);
if (existing) {
    existing.close();
    return;
}
const PACK_ID = "pf2e.spells-srd";
const CATEGORIES = ["spell", "cantrip", "focus", "ritual"];
const TRADITIONS = ["arcane", "divine", "occult", "primal"];
const RANKS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const RARITIES = ["common", "uncommon", "rare", "unique"];
function makeCheckboxGroup(name, values, labelFn = v => v) {
    return `
    <fieldset style="margin-bottom:8px;">
        <legend><strong>${name}</strong></legend>
        <div style="display:flex; flex-wrap:wrap; gap:8px 12px;">
            ${values.map(v => `
                <label>
                    <input type="checkbox"
                           class="filter-checkbox"
                           data-group="${name}"
                           value="${v}">
                    ${labelFn(v)}
                </label>
            `).join("")}
        </div>
    </fieldset>
    `;
}
const content = `
<style>
.d16-random-spell-filter-dialog fieldset {
    border: 1px solid #777;
    padding: 6px;
}
.d16-random-spell-filter-dialog legend {
    padding: 0 4px;
}
.d16-random-spell-filter-dialog .pool-size {
    margin-top: 10px;
    text-align: center;
    font-weight: bold;
}
.d16-random-spell-filter-dialog label * {
    vertical-align: middle;    
}
</style>
<div class="d16-random-spell-filter-dialog">
    ${makeCheckboxGroup(
        "Category",
        CATEGORIES,
        v => ({
            spell: "Spell",
            cantrip: "Cantrip",
            focus: "Focus",
            ritual: "Ritual"
        })[v]
    )}
    ${makeCheckboxGroup(
        "Tradition",
        TRADITIONS,
        v => v.charAt(0).toUpperCase() + v.slice(1)
    )}
    ${makeCheckboxGroup(
        "Rank",
        RANKS,
        v => `${v}${["st","nd","rd"][v-1] ?? "th"}`
    )}
    ${makeCheckboxGroup(
        "Rarity",
        RARITIES,
        v => v.charAt(0).toUpperCase() + v.slice(1)
    )}
    <div style="text-align:center; margin-top:10px;">
        <button type="button" class="roll-random-spell">
            🎲 Random Spell
        </button>
    </div>
    <div class="pool-size">
        Calculating...
    </div>
</div>
`;
new Dialog({
    title: "Random PF2e Spell",
    content,
    buttons: {},
    render: async (html) => {
        const pack = game.packs.get(PACK_ID);
        if (!pack) {
            ui.notifications.error("PF2e spell compendium not found.");
            return;
        }
        const index = await pack.getIndex({
            fields: [
                "system.level.value",
                "system.category",
                "system.traits.value",
                "system.traits.traditions",
                "system.traits.rarity"
            ]
        });
        function getSelections() {
            const selected = {
                categories: [],
                traditions: [],
                ranks: [],
                rarities: []
            };
            html.find('input[data-group="Category"]:checked').each((_, el) =>
                selected.categories.push(el.value)
            );
            html.find('input[data-group="Tradition"]:checked').each((_, el) =>
                selected.traditions.push(el.value)
            );
            html.find('input[data-group="Rank"]:checked').each((_, el) =>
                selected.ranks.push(Number(el.value))
            );
            html.find('input[data-group="Rarity"]:checked').each((_, el) =>
                selected.rarities.push(el.value)
            );
            return selected;
        }
        function matchesCategory(spell, category) {
            const spellCategory = spell.system.category;
            const traits = spell.system.traits.value ?? [];
            const isRitual = spell.system.ritual != null
            switch (category) {
                case "spell":
                    return !traits.includes("cantrip") && !traits.includes("focus") && !isRitual;
                case "cantrip":
                    return traits.includes("cantrip");
                case "focus":
                    return traits.includes("focus");
                case "ritual":
                    return isRitual;
                default:
                    return false;
            }
        }
        function getMatchingSpells() {
            const filters = getSelections();
            return index.filter(spell => {
                const traits = spell.system.traits.value ?? [];
                const traditions = spell.system.traits.traditions ?? [];
                const rarity = spell.system.traits.rarity ?? "common";
                const rank = spell.system.level.value;
                if (filters.categories.length) {
                    const categoryMatch = filters.categories.some(cat =>
                        matchesCategory(spell, cat)
                    );
                    if (!categoryMatch) return false;
                }
                if (filters.traditions.length) {
                    if (!filters.traditions.some(t => traditions.includes(t))) {
                        return false;
                    }
                }
                if (filters.ranks.length) {
                    if (!filters.ranks.includes(rank)) {
                        return false;
                    }
                }
                if (filters.rarities.length) {
                    if (!filters.rarities.includes(rarity)) {
                        return false;
                    }
                }
                return true;
            });
        }
        async function updatePoolSize() {
            const matches = getMatchingSpells();
            html.find(".pool-size").text(
                `${matches.length} matching spell${matches.length === 1 ? "" : "s"}`
            );
        }
        html.find(".filter-checkbox").on("change", updatePoolSize);
        html.find(".roll-random-spell").on("click", async () => {
            const matches = getMatchingSpells();
            if (!matches.length) {
                ui.notifications.warn("No spells match the selected filters.");
                return;
            }
            const randomEntry = matches[Math.floor(Math.random() * matches.length)];
            const spell = await pack.getDocument(randomEntry._id);
            //await spell.toMessage();
            let message = ` 
	    @UUID[Compendium.pf2e.spells-srd.Item.${spell._id}]{${spell.name}}
	    `;
            let chatData = {
                user: game.user.id,
                content: message,
                speaker: ChatMessage.getSpeaker(),
                emote: false
            }
            ChatMessage.create(chatData, {});
        });
        await updatePoolSize();
    }
}, {
    id: DIALOG_ID,
    width: 400
}).render(true);