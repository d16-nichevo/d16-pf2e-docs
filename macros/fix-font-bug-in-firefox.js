// This tiny macro can fix a font bug in Firefox.
// (This bug may have been fixed long ago, but I
// keep the macro around just in case.)
// https://github.com/foundryvtt/foundryvtt/issues/11070#issuecomment-2198336336

(function(){FontConfig._loadFonts();})();