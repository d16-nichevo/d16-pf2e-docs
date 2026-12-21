// The PF2e system in Foundry has a skill prompt
// generator macro. This one needs fewer clicks.
// That's useful for something used so often. It
// also remembers your last input, which is handy
// should you need to repeatedly prompt for similar
// rolls.

// You don't need to make any changes to the code below.

let showRoll = (name, dc, showDc, isSecret, imgUrl) => {
    let dcText = dc ? `|dc:${dc}` : '';
    let secretText = isSecret ? '|traits:secret' : '';
    let message = `
        <img src="${imgUrl}" style="float: left; max-height: 45px; margin-right: 10px;"/>
        <span style="font-size:130%;">
            Please Roll:</br>
            @Check[type:${name}|showDC:${showDc}${dcText}${secretText}]
        </span>
        `;
    let chatData = {
        user: game.user.id,
        content: message,
    }
    ChatMessage.create(chatData, {});
}

if (window.d16FastCheckPromptDialog && window.d16FastCheckPromptDialog.rendered) {
    window.d16FastCheckPromptDialog.bringToTop();
    return;
}

cancelled = true;
defaultDc = window.d16FastCheckPromptDialogDc ?? "";
defaultShowDc = window.d16FastCheckPromptDialogShowDc  ?? "all";
defaultSkill = window.d16FastCheckPromptDialogSkill ?? "perception";
window.d16FastCheckPromptDialog = new Dialog({
    title: "Fast Check Prompt",
    content: `
        <style>
            form.fast-check-prompt ul  {
                vertical-align: top;
                margin: 0;
                padding: 0;
                list-style-type: none;
            }
            form.fast-check-prompt li:hover:not(.empty),
            form.fast-check-prompt li:hover:not(.empty) > *:hover {
                background-color: yellow;
                cursor: pointer;
            }
            form.fast-check-prompt li {
                display: flex;
            }
            form.fast-check-prompt li > label {
                display: inline-block;
                padding-left: 5px;
                flex-grow: 1;
            }
            form.fast-check-prompt li > input {
                display: inline-block;
                width: 14px;
                margin: 0;
                top: 0;
                flex-grow: 0;
            }
        </style>
        <form class="fast-check-prompt">
            <div class="form-group">
                <label>Check DC</label>
                <input id="fast-prompt-dc" name="fast-prompt-dc" type="number" min="0" step="1" value="${defaultDc}" autofocus/>
            </div>
            <div class="form-group">
                <label></label>
                <small><i>Leave blank to have no set DC.</i></small>
            </div>
            <hr/>
            <div class="form-group">
                <ul>
                    <li>
                        <input type="radio" id="all" name="fast-prompt-show-dc" value="all" ${defaultShowDc == "all" ? "checked" : ""} />
                        <label for="all"><i class="fas fa-eye"></i> Show DC</label>
                    </li>
                </ul>
                <ul>
                    <li>
                        <input type="radio" id="gm" name="fast-prompt-show-dc" value="gm" ${defaultShowDc == "gm" ? "checked" : ""} />
                        <label for="gm"><i class="fas fa-eye-slash"></i> Hide DC</label>
                    </li>
                </ul>
            </div>
            <hr/>
            <div class="form-group">
                <ul>
                    <li>
                        <input type="radio" id="flat" name="fast-prompt-skill" value="flat" ${defaultSkill == "flat" ? "checked" : ""} data-image-url="icons/vtt-512.png" />
                        <label for="flat"><i class="fas fa-horizontal-rule"></i> Flat</label>
                    </li>
                    <li>
                        <input type="radio" id="perception" name="fast-prompt-skill" value="perception" ${defaultSkill == "perception" ? "checked" : ""} data-image-url="icons/magic/perception/eye-ringed-green.webp" />
                        <label for="perception"><i class="fas fa-search"></i> Perception</label>
                    </li>
                    <li class="empty">
                        <label>&nbsp;</label>
                    </li>
                    <li class="empty">
                        <hr/>
                    </li>
                    <li>
                        <input type="radio" id="acrobatics" name="fast-prompt-skill" value="acrobatics" ${defaultSkill == "acrobatics" ? "checked" : ""} data-image-url="icons/skills/movement/figure-running-gray.webp" />
                        <label for="acrobatics"><i class="fas fa-child"></i>‍ Acrobatics</label>
                    </li>
                    <li>
                        <input type="radio" id="arcana" name="fast-prompt-skill" value="arcana" ${defaultSkill == "arcana" ? "checked" : ""}  data-image-url="icons/magic/symbols/runes-star-pentagon-orange-purple.webp" />
                        <label for="arcana"><i class="fas fa-hat-wizard"></i> Arcana</label>
                    </li>
                    <li>
                        <input type="radio" id="athletics" name="fast-prompt-skill" value="athletics" ${defaultSkill == "athletics" ? "checked" : ""} data-image-url="icons/magic/control/buff-strength-muscle-damage-orange.webp" />
                        <label for="athletics"><i class="fas fa-running"></i></i>️ Athletics</label>
                    </li>
                    <li>
                        <input type="radio" id="crafting" name="fast-prompt-skill" value="crafting" ${defaultSkill == "crafting" ? "checked" : ""} data-image-url="icons/skills/trades/construction-carpentry-hammer.webp" />
                        <label for="crafting"><i class="fas fa-pencil-ruler"></i> Crafting</label>
                    </li>
                    <li>
                        <input type="radio" id="deception" name="fast-prompt-skill" value="deception" ${defaultSkill == "deception" ? "checked" : ""} data-image-url="icons/magic/control/mouth-smile-deception-purple.webp" />
                        <label for="deception"><i class="fas fa-smile-wink"></i> Deception</label>
                    </li>
                    <li>
                        <input type="radio" id="diplomacy" name="fast-prompt-skill" value="diplomacy" ${defaultSkill == "diplomacy" ? "checked" : ""} data-image-url="icons/skills/social/diplomacy-handshake.webp" />
                        <label for="diplomacy"><i class="fas fa-kiss-wink-heart"></i> Diplomacy</label>
                    </li>
                    <li>
                        <input type="radio" id="intimidation" name="fast-prompt-skill" value="intimidation" ${defaultSkill == "intimidation" ? "checked" : ""} data-image-url="icons/skills/wounds/injury-face-impact-orange.webp" />
                        <label for="intimidation"><i class="fas fa-tired"></i> Intimidation</label>
                    </li>
                    <li>
                        <input type="radio" id="medicine" name="fast-prompt-skill" value="medicine" ${defaultSkill == "medicine" ? "checked" : ""} data-image-url="icons/magic/life/heart-area-circle-red-green.webp" />
                        <label for="medicine"><i class="fas fa-hand-holding-medical"></i> Medicine</label>
                    </li>
                </ul>
                <ul>
                    <li>
                        <input type="radio" id="fortitude" name="fast-prompt-skill" value="fortitude" ${defaultSkill == "fortitude" ? "checked" : ""} data-image-url="icons/skills/wounds/injury-pain-body-orange.webp" />
                        <label for="fortitude"><i class="fas fa-heartbeat"></i> Fortitude</label>
                    </li>
                    <li>
                        <input type="radio" id="reflex" name="fast-prompt-skill" value="reflex" ${defaultSkill == "reflex" ? "checked" : ""} data-image-url="icons/magic/control/silhouette-fall-slip-prone.webp" />
                        <label for="reflex"><i class="fas fa-rabbit-fast"></i> Reflex</label>
                    </li>
                    <li>
                        <input type="radio" id="will" name="fast-prompt-skill" value="will" ${defaultSkill == "will" ? "checked" : ""} data-image-url="icons/skills/wounds/anatomy-organ-brain-pink-red.webp" />
                        <label for="will"><i class="fas fa-head-side-brain"></i> Will</label>
                    </li>
                    <li class="empty">
                        <hr/>
                    </li>
                    <li>
                        <input type="radio" id="nature" name="fast-prompt-skill" value="nature" ${defaultSkill == "nature" ? "checked" : ""} data-image-url="icons/magic/nature/leaf-juggle-humanoid-green.webp" />
                        <label for="nature"><i class="fas fa-leaf"></i> Nature</label>
                    </li>
                    <li>
                        <input type="radio" id="occultism" name="fast-prompt-skill" value="occultism" ${defaultSkill == "occultism" ? "checked" : ""} data-image-url="icons/magic/symbols/star-yellow.webp" />
                        <label for="occultism"><i class="fas fa-ghost"></i> Occultism</label>
                    </li>
                    <li>
                        <input type="radio" id="performance" name="fast-prompt-skill" value="performance" ${defaultSkill == "performance" ? "checked" : ""} data-image-url="icons/tools/instruments/lute-gold-brown.webp" />
                        <label for="performance"><i class="fas fa-saxophone"></i> Performance</label>
                    </li>
                    <li>
                        <input type="radio" id="religion" name="fast-prompt-skill" value="religion" ${defaultSkill == "religion" ? "checked" : ""} data-image-url="icons/magic/holy/saint-glass-portrait-halo.webp" />
                        <label for="religion"><i class="fas fa-pray"></i> Religion</label>
                    </li>
                    <li>
                        <input type="radio" id="society" name="fast-prompt-skill" value="society" ${defaultSkill == "society" ? "checked" : ""} data-image-url="icons/skills/social/diplomacy-unity-alliance.webp" />
                        <label for="society"><i class="fas fa-users-crown"></i> Society</label>
                    </li>
                    <li>
                        <input type="radio" id="stealth" name="fast-prompt-skill" value="stealth" ${defaultSkill == "stealth" ? "checked" : ""} data-image-url="icons/magic/unholy/silhouette-robe-evil-glow.webp" />
                        <label for="stealth"><i class="fas fa-user-ninja"></i> Stealth</label>
                    </li>
                    <li>
                        <input type="radio" id="survival" name="fast-prompt-skill" value="survival" ${defaultSkill == "survival" ? "checked" : ""} data-image-url="icons/environment/wilderness/terrain-river-road-gray.webp" />
                        <label for="survival"><i class="fas fa-campground"></i> Survival</label>
                    </li>
                    <li>
                        <input type="radio" id="thievery" name="fast-prompt-skill" value="thievery" ${defaultSkill == "thievery" ? "checked" : ""} data-image-url="icons/skills/trades/security-locksmith-key-gray.webp" />
                        <label for="thievery"><i class="fas fa-lock-open"></i> Thievery</label>
                    </li>
                </ul>
            </div>
            <hr/>
        </form>
        `,
    buttons: {
        public: {
            icon: '<i class="fas fa-users"></i>',
            label: "Public",
            callback: () => { cancelled = false; isSecret = false; }
        },
        secret: {
            icon: '<i class="fas fa-user-secret"></i>',
            label: "Secret",
            callback: () => { cancelled = false; isSecret = true; }
        },
        cancel: {
            icon: '<i class="fas fa-ban"></i>',
            label: "Cancel",
            callback: () => { cancelled = true; isSecret = false;  }
        }
    },
    close: html => {
        if(!cancelled) {
            let dc = html.find('[name="fast-prompt-dc"]')[0].value || '';
            window.d16FastCheckPromptDialogDc = dc;
            let showDc = html.find('[name="fast-prompt-show-dc"]:checked')[0].value || "all";
            window.d16FastCheckPromptDialogShowDc = showDc;
            let skill = html.find('[name="fast-prompt-skill"]:checked')[0].value || "flat";
            window.d16FastCheckPromptDialogSkill = skill;
            let imgUrl = html.find('[name="fast-prompt-skill"]:checked')[0].dataset.imageUrl
            showRoll(skill, dc, showDc, isSecret, imgUrl);
        }
    },
    default: 'public',
}).render(true);