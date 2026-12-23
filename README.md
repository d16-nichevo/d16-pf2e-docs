# Foundry Resources for PF2e

This GitHub project contains various notes and references I've gathered for using the [Pathfinder 2e System](https://foundryvtt.com/packages/pf2e) with [Foundry VTT](https://foundryvtt.com/).

Each directory should contain a `README.md` that has more information.

Scroll up 👆 to see the directories. Click on each to see more.

> [!TIP]
> If you can't see any directories above, make sure you're in the right place by [clicking here](https://github.com/d16-nichevo/d16-pf2e-docs).

You can also browse using this list. 👇

* [Importable JSON](https://github.com/d16-nichevo/d16-pf2e-docs/tree/main/importable-json#importable-json)
* [Inline Rolls Cheat Sheet](https://github.com/d16-nichevo/d16-pf2e-docs/tree/main/inline-rolls.md)
* [Macros](https://github.com/d16-nichevo/d16-pf2e-docs/tree/main/macros#macros)
* [Recommended Modules](https://github.com/d16-nichevo/d16-pf2e-docs/tree/main/recommended-modules.md)

# Miscellaneous Notes and Links

This section contains bits of information that didn't fit anywhere else.

## My Other GitHub Projects

General Apps:

* [Bard Afar](https://github.com/d16-nichevo/bard-afar#bard-afar) -- Simple music streaming app

Foundry Modules: 

* [Deck16 PF2e Module](https://github.com/d16-nichevo/d16-pf2e-module) -- A module that contains many of the things in this project.
* [Deck16 Turn Notification](https://github.com/d16-nichevo/foundry-turn-notification#deck16-turn-notification) -- A lightweight turn notification module.
* [Kingmaker Verbal Spell Components](https://github.com/d16-nichevo/foundry-kingmaker-verbal-spell-components#foundry-kingmaker-verbal-spell-components) -- Adds a soundboard to Foundry allowing you to play verbal component "chants" from the Kingmaker CRPG.

Foundry-Adjacent:

* [Foundry Playlist Converter](https://github.com/d16-nichevo/FoundryPlaylistConverter#about-this-tool) -- Turns `*.m3u` or `*.txt` playlists into JSON files that can be imported by Foundry.
* [VTT Icon Download Scripts](https://github.com/d16-nichevo/vtt-icons-download-scripts#about-this-project) -- Scripts to grab icons from website wikis like Guild Wars, Pathfinder: Kingmaker, etc. These can be useful things to use in your VTT!

## Non-Foundry Pathfinder Resources

I maintain a list of useful links [here](https://rpg.deck16.net/).

## Rules Elements

Rules elements are little bits of JSON text that drive the automation in Foundry. You can achieve very powerful effects with these. Read more [here](https://github.com/foundryvtt/pf2e/wiki/Quickstart-guide-for-rule-elements).

> [!NOTE]
> By default players cannot interact with Rules Elements. The GM can allow them to do so in the system settings.

In the future, I might document Rules Elements in more detail.

## `ERR_CACHE_OPERATION_NOT_SUPPORTED` Foundry Error

This seems to be a long-running issue in Foundry. I *think* it affects the Foundry app only, not versions running from a browser.

If you notice that:

1. sound or music sometimes just doesn't play in Foundry
1. you see the error `ERR_CACHE_OPERATION_NOT_SUPPORTED` in the error console (<kbd>F12</kbd>), as shown below

```
foundry.js:53151 GET http://localhost:30000/media/sounds/music/redacted-filename.mp3 net::ERR_CACHE_OPERATION_NOT_SUPPORTED
foundry.js:53473 Uncaught (in promise) TypeError: Failed to fetch
```

Add the command-line argument `--disable-http-cache` to your Foundry launcher.

More information [here](https://www.reddit.com/r/FoundryVTT/comments/nuf92o/err_cache_operation_not_supported_when_playing/).

## Contact the Author

You can contact me [here](https://deck16.net/contact).
