
[🔙 Back to Main Page](https://github.com/d16-nichevo/d16-pf2e-docs#foundry-resources-for-pf2e)

# Importable JSON

Scroll up 👆 to see the collection of JSON files.

> [!TIP]
> If you can't see any files above, make sure you're in the right place by [clicking here](https://github.com/d16-nichevo/d16-pf2e-docs/tree/main/importable-json).

# Using Importable JSON

Foundry allows you to import JSON files as scenes, actors, items, journals, and more. To do this:

1. Download the JSON file.
1. Follow these steps in Foundry:
   1. Create a blank object of the type shown in the JSON file name.
      * For example, if the JSON file is named `actor-npc-dancing-skritt.json` then you'd go to the Actor tab and make a new Actor with sub-type NPC.
      * > [!IMPORTANT]
        > If the object has a sub-type, such as **Actor (NPC)**, make sure you create an object of the same subtype. If you get the sub-type wrong, the import might work, but the object won't work correctly.
   1. Right-click the item in the sidebar.
   1. From the pop-up menu that appears, select **Import Data**.
   1. Select **Choose file**, select the JSON file you downloaded, and click **Import**.
   1. Your object should now contain the imported data.
   1. For objects with in-built **Notes** fields, consult that field for tips on usage.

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

[![folder-popup](screenshots/harrow-1.png)](rollable-table-harrow-deck.json)
[![folder-popup](screenshots/harrow-2.png)](rollable-table-harrow-deck.json)
[![folder-popup](screenshots/harrow-3.png)](rollable-table-harrow-deck.json)