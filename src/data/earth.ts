/**
 * Land/ocean mask of the Earth, 128×64 cells in equirectangular projection
 * (row 0 = 90°N, column 0 = 180°W), one bit per cell, 1 = land or ice,
 * packed MSB-first and base64-encoded. Derived from NASA Blue Marble
 * (public domain). Used by `AsciiGlobe`.
 */
export const EARTH_MASK = {
  width: 128,
  height: 64,
  bits: "///////////////////////////////////////////////////////////////////////////vgA/////////////9///gBgAAAH//////////8A//wAAACAH/////gP///vwP/wAAABD//////wP///fvB/4AA/gP///////n////48fgYAf/////////A////yODgAAe/////////gfv//wOAIAAPP///////ngAgP/+D8AAAgz//////8DAAAB//+/gAAcZ//////+BgAAAP//v8AAD////////4AAAAB///5gAAP///////8AAAAAP/7+AAAH///////+AAAAAD//+AAAH+8O/////IAAAAA///AAAB5X/3////AAAAAAP//gAAAcFf9///8RAAAAAB//4AAAD8Af////lwAAAAAP/4AAAB/mP////4gAAAAAA/yAAAA///7///+AAAAAAAHgQAAAf//ff///gAAAAAAA4AAAAP///+P//wAAAAAAAOIgAAD//+/h+fQAAAAAAAB+CAAA///3wPHwAAAAAAAABwAAAP//9wDgeAAAAAAAAAEAAAD///wAYHhAAAAAAAAAnwAAf///AEAQIAAAAAAAAD+AAD///wAgQCAAAAAAAAA/8AAA//4AAKMAAAAAAAAAP/AAAH/8AABnAAAAAAAAAH/8AAB/+AAAJ4QAAAAAAAB//4AAP/AAADADwAAAAAAAP//AAD/wAAAMAeAAAAAAAD//gAAf8AAAAAAgAAAAAAAf/wAAH/gAAAAMgAAAAAAAH/8AAD/zAAAAPsAAAAAAAAf/AAA/4wAAAH/AAAAAAAAH/wAAH+YAAAH/4AAAAAAAB/wAAB/iAAAD//AAAAAAAAf4AAAfwAAAA//4AAAAAAAH8AAAD4AAAAH/+AAAAAAAD+AAAA8AAAAB5/AAAAAAAA/AAAAAAAAAAAHwAAAAAAAPwAAAAAAAAAAA4AgAAAAADwAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAIAAAAAAcAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABIAAAAAAAAAAAA//vJ//x////8////v/P//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////w==",
};

/** Almaty, pinned on the globe. */
export const HOME = { name: "ALMATY", lat: 43.24, lon: 76.89 };
