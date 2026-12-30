---
title: Freelancer HD Edition on GameNative (AYN Thor)
summary: A setup guide for running Freelancer HD Edition through GameNative on the AYN Thor.
type: guides
platforms: [AYN Thor, Android, PC]
areas: [Modern]
status: Released
cover: /covers/freelancer-hd-gamenative.webp
updated: 2026-04-20
links: []
---

One of the best space exploration and mission-based space games is finally available to port to Android handhelds like the AYN Thor, thanks to the good folks at GameNative. With some tweaking, I was able to load up and run Freelancer HD Edition at 60 FPS and with all the great textures from the modded version.

**Disclaimer:** Freelancer was built from the ground up with MOUSE and KEYBOARD controls in mind. This guide is for people who can plug a mouse and keyboard into their device and play that way, either on the device or connected to an external TV or monitor.

*Last updated April 20, 2026.*

## What you need to get started

First of all, you need an Android device and a PC (maybe possible on Mac?). You will need a copy of the game itself, which you can get as abandonware [here](https://www.myabandonware.com/freelancer-bbb).

Second, you need ISO mounting software for your PC. Some popular ones are Virtual CloneDrive, DAEMON Tools and WinISO. Google and install one.

Finally, you need the newest version of the Freelancer HD Edition mod, and the best place to get it is [their GitHub](https://github.com/FLHDE/freelancer-hd-edition). The most recent version as of this writing was v0.7.1.

## Installing Freelancer on your PC

Find the ISO of the original game you downloaded and mount it using the tool of your choice.

Once you mount it, the installer should start up automatically. If not, open the drive, find `setup.exe` and run that. Once inside the installer, do NOT select **Express Install**. Instead, select **Install** right below.

On the next screen, I highly recommend you install the game anywhere other than the default location, ideally on a drive other than C:. If no other drive is available, then pick a custom location on C:. While the mod should take care of solving any registry issues, better safe than sorry.

![The Freelancer installer with a custom install folder](/images/freelancer/installer-folder.webp)

Continue the install by following the prompts until it is done.

## Upgrading to the Freelancer HD Edition mod

Ensure you have the most recent version of the mod from GitHub, linked above. Run the downloaded .exe file, and if you get a security warning from Windows say yeah man, I wanna do it.

![The Freelancer HD Edition GitHub page with the latest release highlighted](/images/freelancer/github-release.webp)

![The release's file list with the setup .exe highlighted](/images/freelancer/github-assets.webp)

The installer will ask for the folder where vanilla Freelancer is installed. Ensure that it has the correct folder, or navigate to it if it doesn't. You will get a prompt to select **Express Install** or **Custom Install**. Most people should be OK with express, but feel free to go into custom and set it up however you like.

> I made the following tweaks myself in custom:
>
> - Logo resolution: 1920 x 1080
> - Startup screen resolution: 1920 x 1080
> - Graphics API: make sure this is set to DxWrapper + d3d8to9
> - Set the install directory to somewhere you will remember

Follow the prompts to go through the rest of the install process, and let it do its thing.

## Moving the game to your device

Use your preferred method of file transfer to get the entire game folder for the patched version from your PC into your device. You want the **entire** "Freelancer HD Edition" folder. It should be around 5 GB in total, but could vary based on your installation options.

![The Freelancer HD Edition folder in Windows Explorer](/images/freelancer/game-folder.webp)

As of GameNative v0.9.0, installing on an SD card works well.

## Installing into GameNative

Open GameNative and add a custom game using the **+** icon in the top right corner:

![The GameNative library with the plus icon highlighted](/images/freelancer/gamenative-add.webp)

GameNative will ask you where the folder for the game is. Navigate to the location where you placed, once again, the **entire** Freelancer HD Edition folder, tap it, and select "Use this folder".

Follow the prompts, and let GameNative package the game for you. After it is done, it will show up in your library.

## Configuring the GameNative container

For GameNative to work correctly, you will need to change or set some parameters.

Tap on Freelancer HD Edition in your library to enter the game's page. Tap the GEAR icon on the right to open the options, then **Edit Container**.

![The Freelancer HD Edition page in GameNative with the gear icon highlighted](/images/freelancer/gamenative-gear.webp)

Change the following settings, or ensure they are set to these values, for GameNative to load the game properly.

> These settings correspond to an AYN Thor Pro. Other handhelds may need different settings to function. I don't have other devices to test this on.

**General**

- **Container Variant:** bionic
- **Wine Version:** proton-9.0-x86_64
- **Executable path:** `EXE/Freelancer.exe`
- **Screen Size:** 1920x1080 (16:9). You can set it to 720 if you prefer.
- **Audio Driver:** Pulse Audio

**Graphics**

- **Graphics Driver:** Wrapper
- **Graphics Driver Version:** Turnip Adreno Driver T24 (Mr Purple). If you don't have it, download it from Obtainium or MrPurple's GitHub.
- **DX Wrapper:** DXVK, version 2.4.1-gplasync

**Emulation**

- **Box64 Version:** 0.3.6
- **Preset:** Compatibility

**Controller**

- Enable SDL API, XInput and DirectInput

Save all your configuration settings. At this point, you should be able to launch the game. **Remember**, the first time you load a game on GameNative it sometimes takes a while, even after you get a black screen. It took about 30 seconds for me, and then it gave me the Freelancer logo.

## Controller bindings (WIP)

Freelancer was designed to be a mouse and keyboard game.

That said, I have been working on some controller inputs via GameNative's mapping tool, to some decent success. I will update this guide with more settings as I develop this more.
