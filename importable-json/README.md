
[🔙 Back to Main Page](https://github.com/d16-nichevo/d16-pf2e-docs#foundry-resources-for-pf2e)

# Importable JSON

Scroll up 👆 to see the collection of JSON files.

> [!TIP]
> If you can't see any files above, make sure you're in the right place by [clicking here](https://github.com/d16-nichevo/d16-pf2e-docs/tree/main/importable-json).

Foundry allows you to import JSON files as scenes, actors, items, journals, and more. This section contains a selection of those.

# What Are These?

I mostly use this feature for commonly-reused things that aren't part of the default PF2e system.

Examples:

* Actors for common things which can be targeted and struck like an NPC, with correct stats for hardness and Hit Points, and other useful features and information. Examples: 
  * doors (wood, iron, stone, etc)
  * a "dropped torch" that can be dragged onto the map to emit light
  * spell effect "objects" like [*protector tree*](https://2e.aonprd.com/Spells.aspx?ID=2015&Redirected=1) or [*containment*](https://2e.aonprd.com/Spells.aspx?ID=1981)'s barrier.
* Active Effects for tokens. Examples:
  * Generic counters, affliction trackers, and timers.
  * Stat-modifying effects like "Less Armoured" that reduces AC.
  * "Reminder" tokens, such as "Reload Needed" or "Used Reaction". These don't have any automation functionality, but serve as a useful visual reminder.

[![door example](screenshots/door.png)](actor-npc_door-wood-reinforced.json)

> [!TIP]
> I try to self-document every object. After import, you should be able to find information on use in the Notes or Description fields. You can also find this information in the JSON file itself, but it won't be highly human-readable.

# Importing a JSON File into Foundry

1. Download the JSON file.
1. Follow these steps in Foundry:
   1. Create a blank object of the correct type.
      * The type and sub-type of the object is shown in the file name before the underscore character (`_`).
      * For example, if the JSON file is named `actor-npc_dancing-skritt.json` then you'd go to the Actor tab and make a new Actor with sub-type NPC.
      * ⚠️ **NOTE:** If you get the sub-type wrong, the import might succeed, but the object won't work correctly.
   1. Right-click your newly-created item in the sidebar.
   1. From the pop-up menu that appears, select **Import Data**.
   1. Select **Choose file**, select the JSON file you downloaded, and click **Import**.
   1. Your object should now contain the imported data.

# Special Extra Steps

> [!TIP]
> Most of these importable JSON file work with just the instructions above. Some, however, need special extra steps. Check below.

## Harrow Deck

This rollable table requires an official purchase from Paizo and some semi-technical steps.

1. You need to have the official Harrow card art. I got mine from buying [the physical deck here](https://store.paizo.com/pathfinder-harrow-deck-p2/). But I imagine [the digital-only version](https://store.paizo.com/pathfinder-harrow-deck-pdf/) would also work.
1. Download the digital version (as JPGs) and extract the files. You should see files named similar to `PZO2236 Harrow Deck Cards2.jpg`
1. Put these JPG files into your **User data directory** within a directory called harrow.
   * Example: `/Data/harrow/PZO2236 Harrow Deck Cards.jpg`
   * If you need help finding the **User data directory**, consult [this article](https://foundryvtt.com/article/configuration/#where-user-data).
   * On Windows, an easy way to find it is to run Foundry, then right-click on its entry in the Task Bar, and then select Browse User Data. In that location, the Data directory is the User data directory, so you'll want to create harrow inside Data.
   * If you want to put the files in a different location, you can. You'll need to edit the JSON file before importing it and do a find-and-replace on the directory name. Doing that is beyond the scope of these instructions!
1. At this point, import the JSON into a rollable table, as per the instructions above, and if you've done everything right it should just work.

[![harrow example](screenshots/harrow-1.png)](rollable-table-harrow-deck.json)
[![harrow example](screenshots/harrow-2.png)](rollable-table-harrow-deck.json)
[![harrow example](screenshots/harrow-3.png)](rollable-table-harrow-deck.json)