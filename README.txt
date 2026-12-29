YOU & I — BUILD PACKAGE
======================

Files to upload to the GitHub repository (replace the matching files):
1. index.html
2. more.js
3. sw.js

New file to add beside them:
4. you-and-i-theme-refresh.css

Upload all four in one commit. Do not replace the other JavaScript modules,
database settings, Supabase settings, manifest, icons, or existing data.

WHAT CHANGED
------------
- Dark mode: replaces the plum/rose look with warm graphite, layered charcoal,
  warm ivory, and restrained amber, sage, clay and blue accents.
- Tab identity: keeps the light-mode blush/cream foundation and gives each tab
  its own accent colour.
- After Dark: reorganises the four internal tabs, makes all five intensity
  levels wrap cleanly instead of being clipped, and gives the game tiles a
  more consistent, less crowded hierarchy.
- Us today: the mood buttons now have a persistent delegated click handler,
  explicit button types, selected-state feedback and save feedback.
- Cycle calculator: uses the calendar method's conservative fertile-window
  bounds (shortest cycle minus 18 through longest cycle minus 11). It requires
  six recorded cycle lengths before displaying a lower-estimated-fertility
  phase. With less history it shows uncertainty rather than assuming that
  unobserved days are low risk.
- Cycle day: shows the exact period start date used by the calculation.
  Spotting alone is not treated as Cycle Day 1.
- Service worker: cache version is bumped to v21 and precaches the new CSS.
- Existing notification function name `Push-` and push event handlers are
  preserved.

CHECKS PERFORMED
----------------
- All five inline JavaScript blocks in index.html pass Node syntax checking.
- more.js passes Node syntax checking.
- sw.js passes Node syntax checking.
- No duplicate HTML IDs.
- The new stylesheet is linked from index.html and included in the service
  worker cache.
- A date arithmetic test confirms that 17 Dec -> 29 Dec is Cycle Day 13,
  while 20 Dec -> 29 Dec is Cycle Day 10.

IMPORTANT LIMITATIONS
--------------------
Static checks do not prove real device behaviour. I cannot verify live partner
sync, push delivery, iPhone PWA behaviour, or touch interaction on your actual
phones from this build environment. Test those on both phones after upload.
The cycle estimate is not confirmation of ovulation and must not be used as
contraception. The app should not promise a day is pregnancy-proof.

Before uploading, keep a backup of the four current files. GitHub has not been
modified by this build.
