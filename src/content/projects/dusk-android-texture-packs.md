---
title: Dusk (Twilight Princess) Texture Packs on Android
summary: A setup guide for using texture packs with Dusk, the Twilight Princess port, on Android.
type: guides
platforms: [Android]
areas: [Retro, Emulation]
status: Released
cover: /covers/dusk-android-texture-packs.webp
updated: 2026-05-11
links: []
---

With the release of Dusk, Twilight Princess is now ported to PC, Linux, iOS and Android. As of right now, loading texture packs on Android is not very straightforward, so here is a quick guide to get them going.

*Last updated May 11, 2026, for Dusk v1.0.1.*

## What you need to get started

- A copy of Dusk, version 1.0.1 of the Android APK, from [their repo](https://github.com/TwilitRealm/dusk).
- An Android file manager (NOT Google Files). I used [this one from the Play Store](https://play.google.com/store/apps/details?id=com.marc.files&hl=en_US).
- Your texture pack, for example [Henriko's 4K packs](https://www.henrikomagnifico.com/zelda-twilight-princess-4k).
  - You likely ONLY need the 1080p version for most Android devices.
  - Other texture packs work ONLY if their contents are in .dds format. PNG is not supported as of v1.0.1.
  - Scroll down on Henriko's page until you find the section pictured below.

> I am using Henriko's texture mods here only because they are working for me and are pretty much complete. There are still some missing items, like minimaps. Other texture replacement packs should also work **if** they are in DDS (DirectDraw Surface) format. If your textures are a bunch of .png files, they do not work on Dusk today.
>
> I have only tested this with the US version of the game, so I cannot guarantee everything works on PAL as well.

![Henriko's download list, with the 1080p pack for Dusk circled](/images/dusk/henriko-downloads.webp)

*You likely want this file for Android.*

## Installing your texture pack

1. Unzip the file from Henriko. It should contain a folder called `GZ2`.
2. Copy this folder to your Android device if you haven't already.
3. On your Android device, open your file manager app. Dusk should appear as a "drive" on the left menu.
   - Not every file manager app works! I used "Files" by Marc apps, but others may work.

   ![The Files app on Android with Dusk circled in the left menu](/images/dusk/files-app-dusk.webp)

4. Inside this Dusk section should be a `texture_replacements` folder.
5. Copy the entire `GZ2` folder inside this folder.

## Confirming it works

You should be able to launch Dusk now. Once you get past the start screen, the splash screen should be updated with "4K" (even if you got the 1080p pack).

![The Twilight Princess title screen with 4K next to the logo](/images/dusk/title-screen-4k.webp)

Once you see this screen, you know the textures are loaded in.

![Dusk running with the texture pack](/images/dusk/in-game.webp)

## Troubleshooting and FAQs

**"Grass still looks like crap and/or tiled"**
This is just how the pack works today. It may be updated in the future.

**"I don't see the Dusk icon on the left menu of my file manager"**
Maybe your app or your user profile doesn't have permissions. Sorry. Also make sure you are on v1.0.1 or newer, as this did not work on v1.0.

**"My texture pack is in PNG"**
You need to wait for the author or community to update it, convert it yourself (I don't know how), or wait for Dusk to accept PNG packs.
