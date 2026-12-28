
[🔙 Back to Main Page](https://github.com/d16-nichevo/d16-pf2e-docs#foundry-resources-for-pf2e)

# Inline Rolls Cheat Sheet

Inline rolls are bits of text that turn into clickable buttons. These can be in in chat, in documents, and in various other places.

* Example button appearance: <kbd>🏃🏼DC 20 Basic Reflex</kbd>
* More info [here](https://foundryvtt.com/article/dice/), for generic Foundry rolls.
* More info [here](https://github.com/foundryvtt/pf2e/wiki/Style-Guide#inline-automation), for PF2e-specific rolls.

## Examples

| Roll Type | Button Appearance | Code
|-|-|-
| Basic Roll | <kbd>🎲1d12 + 8</kbd> | `[[/r 1d12 + 8 # This Text Appears Above Result]]`
| Basic Roll, Pre-rolled  | <kbd>🎲13</kbd> | `[[1d12 + 8]]`
| GM-Only Basic Roll | <kbd>🎲1d12 + 8</kbd> | `[[/gmr 1d12 + 8 # This Text Appears Above Result]]`
| Check | <kbd>🎲Deception</kbd> | `@Check[deception\|dc:20]`
| Check, Show DC | <kbd>🎲DC 20 Deception</kbd> | `@Check[diplomacy\|dc:20\|showDC:all]`
| Check, Secret | <kbd>🎲Society</kbd> | `@Check[society\|dc:20\|traits:secret]`
| Check vs Target's DC | <kbd>👁️Perception</kbd> | `@Check[perception\|against:deception\|rollerRole:origin]`
| Flat Check | <kbd>🎲DC 15 Flat Check</kbd> | `@Check[type:flat\|dc:15\|showDC:all]`
| Saving Throw | <kbd>💗Fortitude</kbd> | `@Check[fortitude\|dc:20]`
| Basic Save | <kbd>🏃🏼Basic Reflex</kbd> | `@Check[reflex\|dc:20\|basic:true]`
| Multiple Things | <kbd>🎲Arcane</kbd><br/><kbd>🎲Occultism</kbd> | `@Check[arcane,occultism\|dc:20]`
| Multiple Things, Different DCs | <kbd>🎲DC 20 Crafting</kbd><br/><kbd>🎲DC 18 Thievery</kbd> | `@Check[crafting,thievery\|dc:20\|adjustment:0,-2\|showDC:all]`
| Custom Label | <kbd>🎲We live in a society?</kbd> | `@Check[society]{We live in a society?}`
| Simple Damage | <kbd>🎲1d8 + 4 slashing</kbd> | `@Damage[(1d8+4)[slashing]]`
| Damage with Bleed  | <kbd>🎲(1d8 + 4) slashing + 1d4 bleed</kbd> | `@Damage[(1d8+4)[slashing],(1d4)[bleed]]`
| Damage with Other Persistent  | <kbd>🎲8d6 fire + 1d6 persistent fire</kbd> | `@Damage[(8d6)[fire],(1d6)[persistent,fire]]`
| Healing | <kbd>🎲4d8 + 32 healing</kbd> | `@Damage[(4d8+32)[healing]]`
| ⚠️ Emanation | <kbd>⭕30-foot emanation</kbd> | `@Template[type:emanation\|distance:30]`
| Cone | <kbd>📐60-foot cone</kbd> | `@Template[type:cone\|distance:60]`
| Burst | <kbd>🔴30-foot burst</kbd> | `@Template[type:burst\|distance:30]`
| Cone | <kbd>🟥10-foot cube</kbd> | `@Template[type:cube\|distance:10]`
| Line | <kbd>📏120-foot line</kbd> | `@Template[type:line\|distance:120]`
| Wide Line (or Rectangle) | <kbd>📏30-foot line</kbd> | `@Template[type:line\|distance:30\|width:30]`


⚠️ Items marked with this symbol don't seem to be working in Foundry at the time of writing.