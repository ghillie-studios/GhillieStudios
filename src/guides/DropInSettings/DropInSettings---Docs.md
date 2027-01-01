# Drop-In Settings Menu

Players expect a settings menu: graphics, sound, keys they can change, help for color blindness. Building one takes weeks, and it's nobody's favorite part of making a game.

This plugin is that menu, finished. It finds the controls and sounds of your game by itself, so there's nothing to connect. You add one node to a button, or pick a key, and it works.

![The menu is opened in a small game, and brightness, graphics, a key and the colors are changed](docs/DropInSettings/hero.gif)

It works with mouse, keyboard and controller, and everything the player picks is still there the next time they play.

## Install the plugin

You need Unreal Engine 5.0 to 5.9 on Windows. It works in Blueprint and C++ projects.

### 1. Install it from the Epic Games Launcher

1. Close Unreal.
2. Open the **Epic Games Launcher**, and sign in with the account you bought the plugin with.
3. Go to **Unreal Engine → Library** and scroll down to **Fab Library**.
4. Find **Drop-In Settings Menu** and click **Install to Engine**.
5. Pick your Unreal version and click **Install**.

If the plugin isn't in your Fab Library, click the refresh button next to the **Fab Library** heading.

You can also buy plugins in the **Fab** window inside Unreal. You still install them from the launcher, as above.

### 2. Turn it on in your project

1. Open your project.
2. Go to **Edit → Plugins**.
3. Search for **Drop-In** and tick its box.
4. Click **Restart Now** when Unreal asks.

![The plugin is searched for in the Plugins window and ticked](docs/DropInSettings/enable-plugin.gif)

You install the plugin once for each Unreal version, and turn it on once for each project.

### Install it by hand instead

Use this if you have the plugin as a folder, or want it inside one project so your team gets it too.

1. Close Unreal.
2. Open your project's folder, the one with the `.uproject` file in it.
3. If there's no folder called `Plugins`, make one.
4. Copy the `DropInSettings` folder for your Unreal version into `Plugins`.
5. Open your project and turn the plugin on, as in step 2 above.

```text
MyGame/
├── MyGame.uproject
├── Content/
└── Plugins/
    └── DropInSettings/
        └── DropInSettings.uplugin
```

## Try it for the first time

This takes about a minute.

1. Go to **Tools → Settings Menu**. A window opens with your menu in it.
2. On the right, click **Open with F10**.
3. Press **Play**, click into the game, and press <kbd>F10</kbd>.

![Open with F10 is clicked, the game is started, and F10 opens the menu](docs/DropInSettings/first-time.gif)

That's a working settings menu. Change something, stop playing, play again, and it's still changed.

Press <kbd>Escape</kbd> or **Back** to close the menu. While playing in the editor, <kbd>Escape</kbd> closes the menu first. Press it once more to stop playing.

## Open it from your own menu

Your main menu or pause menu probably has a **Settings** button. One node opens the menu from there.

1. Open the widget with your button.
2. Select the button and click **+** next to **On Clicked** in the Details panel.
3. Drag from the white pin, search for **Open Settings Menu**, and add it.
4. Click **Compile**.

![On Clicked is connected to Open Settings Menu](docs/DropInSettings/open-node.png)

**Pause Game** stops the game while the menu is open. Turn it off for a multiplayer game. **On Closed** runs after the player has closed the menu, if you want to do something then.

The mouse cursor, the pause and the keyboard focus go back to how they were when the menu closes.

To take the key away again, set **Open Key** to **None** under **All options** in **Tools → Settings Menu**.

## The Settings Menu window

Everything you can change is in **Tools → Settings Menu**.

![The window shows the menu on the left, and the checks and options on the right](docs/DropInSettings/window.png)

- **The menu** on the left is the real one. Click around in it as a player would. Nothing you do there changes your project.
- **Is your game ready?** tells you what works, and what doesn't yet. Most problems have a button that fixes them.
- **What players can change** has a checkbox for each setting. Clear one to take it out of the menu.
- **All options** has the title, the look, the open key and settings of your own.

The options are saved in your project's `Config/DefaultGame.ini`, so your team gets them too. You also find them under **Project Settings → Plugins → Drop-In Settings Menu**.

## What players can change

### Display

![The display page](docs/DropInSettings/display.png)

| Setting | What it does |
| --- | --- |
| Language | Only shown if your game is translated. |
| Window | Borderless, fullscreen or windowed. |
| Resolution | Only the ones the player's screen can show. |
| Brightness | Makes the game darker or lighter. |
| Field of view | Widens or narrows your cameras. |
| Frame rate limit | Stops the PC from drawing more pictures than needed. |
| Vertical sync | Stops the picture from tearing. |

While the player changes the brightness, the field of view or the colors for color blindness, the background next to the list turns clear. They see your game change as they do it.

After a new window or resolution, the menu asks if the player can still see everything. If nobody answers, it goes back by itself, so nobody gets stuck with a black screen.

### Graphics

![The graphics page](docs/DropInSettings/graphics.png)

**Pick for my PC** measures the player's PC and picks what suits it. **Overall quality** changes everything below it in one go. **3D resolution** is the quickest way to a smoother game.

Below that are the separate parts: view distance, shadows, lighting, reflections, smooth edges, textures, effects, camera effects, plants and materials. The last one is motion blur.

Tick **Pick Graphics on First Start** in the options to measure the PC the first time your game starts. It takes a few seconds.

### Sound

![The sound page](docs/DropInSettings/sound.png)

There's one main volume, and one slider for each [sound class](/docs/md/DropInSettings---DropInSettings---Docs?section=Give%20music%20and%20effects%20their%20own%20volume) in your project.

### Controls

![A key is selected, a new one is pressed, and the menu warns that it is already used](docs/DropInSettings/change-key.gif)

Mouse and controller speed, inverted look, vibration, and the keys and controller buttons of your game. If the new key is already used by something else, the menu asks what to do. The key that opens the menu can't be given to a control.

Sticks and mouse movement stay where they are. So do controller triggers that your game reads as an axis, such as **Gamepad Right Trigger Axis**.

### Accessibility

![The color blindness setting shifts the reds and greens of the scene](docs/DropInSettings/color-blindness.gif)

| Setting | What it does |
| --- | --- |
| Size of text and menus | Makes your game's own widgets bigger too. |
| High contrast menu | Shows the settings menu in black, white and yellow. |
| Color blindness | Shifts colors that are hard to tell apart, in the 3D scene and in menus. |
| Color shift | How strong that is. |
| Subtitles | Turns Unreal's own subtitles on or off. Hidden until you tick it under **What players can change**. |
| Camera shake | From full shaking to none. |

## Controls are found by themselves

You don't fill in a list of keys. The menu reads them from your project:

- **Enhanced Input**, which new projects use: every **Input Mapping Context** in your Content folder.
- **The old input system:** the Action and Axis Mappings in **Project Settings → Input**.

It also finds good names. `IA_Jump` becomes **Jump**, and one move action with <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> becomes **Move forward**, **Move left**, **Move back** and **Move right**.

| You want to | Do this under All options |
| --- | --- |
| Use another name | Add a line to **Control Names**. Type the name the menu shows on the left and yours on the right. |
| Hide a control | Add the name the menu shows to **Hidden Controls**. |
| Leave out a whole mapping context | Add only the ones you want to **Mapping Contexts**. |

### Show the right key in your game

If your game says "Press E to open", that's wrong as soon as the player changes the key. **Get Key for Action** gives you the key the player uses now.

1. Add the node **Get Key for Action** and choose your input action.
2. Connect **Key Name** to your text.
3. Do it again when the player changes something: get the **Drop In Settings Subsystem**, bind an event to **On Setting Changed**, and set the text there too.

Turn on **Controller** to get the controller button instead.

![When the widget starts and when a setting changes, Get Key for Action fills in the text](docs/DropInSettings/key-name.png)

This is the graph from the example's main menu, `WBP_ExampleMainMenu`, so you can also open it and copy it.

## Give music and effects their own volume

Unreal groups sounds with **sound classes**. If a sound has none, only the main volume changes it. When that's the case, the window tells you, and helps you fix it:

1. In **Tools → Settings Menu**, click **Sort my sounds...**.
2. If you have no sound classes yet, click **Make Music, Effects, Voices and Ambience**.
3. Check the suggestion for each sound. The plugin guesses from the name and the folder. Click **Listen** if you aren't sure.
4. Click **Use these**.

![Sounds are listed with a suggested sound class for each](docs/DropInSettings/sort-sounds.gif)

You can undo it with <kbd>Ctrl</kbd> + <kbd>Z</kbd>. Save your project afterwards, because the sounds were changed.

A sound class called **Master**, **Main** or **Primary** gets no slider, because the main volume already does that.

## Make it look like your game

Click one of the looks below the preview: **Ember**, **Frost**, **Forest**, **Neon**, **Paper** or **Sharp**.

![The looks are clicked one after another, and the preview changes](docs/DropInSettings/looks.gif)

Then change what you like under **All options → Look**:

| Option | What it changes |
| --- | --- |
| Accent | The color of selected rows, sliders and switches. |
| Text, Background, Panel | The other colors. Lower the **A** of the background to see more of your game behind it. |
| Background Image | A picture behind the menu. |
| Font | Your game's font. |
| Text Scale, Corner Radius | The size of the text, and how round the corners are. |
| Tabs on Top | Puts the pages in a row at the top. |

**Move Sound** and **Change Sound**, under **Menu**, play as the player moves around and changes things. **Button Names** switches between A, B, X, Y and Cross, Circle, Square, Triangle.

## Add settings of your own

Difficulty, hints, chat size: anything your game has can be in the menu too.

1. In **Tools → Settings Menu**, open **All options → Settings** and click **+** next to **Custom Settings**.
2. Type an **Id**. It's a short name without spaces, such as `Difficulty`. You use it in your nodes, and players never see it.
3. Type a **Name** and a **Description**. Those are what players see.
4. Choose the page under **Tab**, and the **Type**: on or off, a slider, or a choice.

![A setting named Difficulty is added, and it shows up in the preview](docs/DropInSettings/own-setting.gif)

### Read it in your game

| Node | What it gives you |
| --- | --- |
| **Is Setting On** | True or false, for a switch. |
| **Get Setting Number** | The number of a slider, or of a choice. The first choice is 0. |
| **Get Setting Text** | What the menu shows, such as "Hard". |
| **Set Setting** | Changes a setting from your game, and saves it. |
| **Reset All Settings** | Puts every setting and key back. |

Pick your setting from the list on the node.

![Difficulty is picked on the node Get Setting Number](docs/DropInSettings/read-setting.png)

To know the moment the player changes something, get the **Drop In Settings Subsystem** and bind an event to **On Setting Changed**. It tells you the Id and the new value.

If your setting only sets a console variable, type its name under **Console Variable**, and you don't need any nodes.

## Put the menu inside your own widget

If your pause menu has its own frame and background, the settings can be a part of it.

1. Open your widget, and search the Palette for **Settings Menu**.
2. Drag it in and make it as large as you want it. On a small area, the menu makes itself smaller to fit.
3. Tick **Transparent** to leave out its background, so yours shows.
4. Click **+** next to **On Back** in the Details panel, and hide the menu there.

![A Settings Menu inside a widget, in the designer](docs/DropInSettings/widget.png)

## Look at the example

The plugin comes with a small level that has a main menu, music and a jumping cube.

1. Open the Content Browser and click its **Settings** button.
2. Tick **Plugin Content**. It's called **Show Plugin Content** in some Unreal versions. If you installed the plugin from the launcher, tick **Engine Content** too.
3. Click **All** at the top of the folder list, and type `SettingsMenuExample` in the search box.
4. Open the level `L_SettingsMenuExample` and press **Play**.

Press <kbd>J</kbd> to jump. Then give the jump another key in the settings: the text on the screen follows.

The example has its own sounds and controls. They only show up in the menu while you play the example level.

## When something doesn't work

| What you see | What to do |
| --- | --- |
| **No keys on the controls page** | Open **Tools → Settings Menu** and read what it says next to controls. The keys must be in an Input Mapping Context, or in **Project Settings → Input**. A key that a Blueprint checks directly, such as a "Keyboard F" event, can't be changed by players. |
| **The key changes in the menu, but not in the game** | The game probably checks that key directly in a Blueprint. Use an input action instead. |
| **Music and effects have no sliders** | Your sounds have no sound class. See [Give music and effects their own volume](/docs/md/DropInSettings---DropInSettings---Docs?section=Give%20music%20and%20effects%20their%20own%20volume). |
| **Resolution does nothing while playing in the editor** | Window, resolution and vertical sync belong to the whole editor there. Try them with **Play → Standalone Game**, or in the packaged game. |
| **Color blindness removes my own color look in Unreal 5.0** | While it's on, it takes the place of a **Color Grading LUT** in your post process settings. When it's off, yours is back. |
| **Objects are missing for a moment after a graphics change** | Unreal is preparing its shaders for the new quality, and shows the objects a few seconds later. The same can happen the first time a packaged game starts on a PC. |
| **Two players in the editor don't each have their own settings** | With several players in one editor, they share its graphics, keys and sizes, so only the first one's choices count. Each player has their own in the packaged game. |
| **All settings are back to how the game came** | The file with the player's settings was damaged, for example because the PC lost power while saving. The game notices that and starts with its own settings. |
| **The change is not saved** | `Config/DefaultGame.ini` is read-only. Check it out of source control first. |
| **Packaging asks for Visual Studio** | Unreal needs it to package any project that has a plugin with code in it. It's free. In the installer, choose **Game development with C++**. |

## Good to know

- The player's choices are saved in the save slot `DropInSettings`, apart from your own saved games. Window, resolution and graphics are in `GameUserSettings.ini`, where Unreal keeps them.
- They are saved when the menu closes. If the level changes while the menu is open, it closes by itself.
- It's a menu for one player. In split screen, the settings count for everybody.
- The menu is in English. Its text can be translated with Unreal's **Localization Dashboard**. The names of controls and sounds come from the names of your assets, so those stay as they are.
- If you edit an input mapping context while you play in the editor, your change stays, and the keys you picked in the menu stay out of the asset.
- The plugin uses Epic's **Enhanced Input** plugin, which comes with Unreal. In Unreal 5.0 it was still in beta.
- Online features aren't touched. The menu only changes things on the player's own PC.

## Need help?

[Contact support](/support) with your Unreal version, what you did, and what you see.

## Supported versions

| What | Supported |
| --- | --- |
| Unreal Engine | 5.0 to 5.9 |
| Editor and game | Windows 64-bit |
| Projects | Blueprint and C++ |
| Controls | Enhanced Input and the old Action and Axis Mappings |
