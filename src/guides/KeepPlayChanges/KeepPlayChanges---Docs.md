# Keep Play Changes

While your game is running in the editor, you can still change things: make a light brighter, move a chair, raise a jump height. But when you press Stop, Unreal throws all of it away, and you have to do it again from memory.

Keep Play Changes remembers what you changed. When you press Stop, it shows you a list, and you tick what you want to keep.

![A character's jump height is changed from 500 to 1100 during play, then kept after pressing Stop](docs/KeepPlayChanges/keep-a-change.gif)

## Install the plugin

You need Unreal Engine 5.0 to 5.9 on Windows. It works in Blueprint and C++ projects.

### 1. Install it from the Epic Games Launcher

1. Close Unreal.
2. Open the **Epic Games Launcher**, and sign in with the account you bought the plugin with.
3. Go to **Unreal Engine → Library** and scroll down to **Fab Library**.
4. Find **Keep Play Changes** and click **Install to Engine**.
5. Pick your Unreal version and click **Install**.

If the plugin isn't in your Fab Library, click the refresh button next to the **Fab Library** heading.

You can also buy plugins in the **Fab** window inside Unreal. You still install them from the launcher, as above.

### 2. Turn it on in your project

1. Open your project.
2. Go to **Edit → Plugins**.
3. Search for **Keep Play Changes** and tick its box.
4. Click **Restart Now** when Unreal asks.

![Keep Play Changes ticked in the Plugins window](docs/KeepPlayChanges/plugins-window.png)

You install the plugin once for each Unreal version, and turn it on once for each project.

### Install it by hand instead

Use this if you have the plugin as a folder, or want it inside one project so your team gets it too.

1. Close Unreal.
2. Open your project's folder, the one with the `.uproject` file in it.
3. If there's no folder called `Plugins`, make one.
4. Copy the `KeepPlayChanges` folder for your Unreal version into `Plugins`.
5. Open your project. The plugin is already on.

```text
MyGame/
├── MyGame.uproject
├── Content/
└── Plugins/
    └── KeepPlayChanges/
        └── KeepPlayChanges.uplugin
```

## Try it for the first time

This takes about two minutes. You'll move something while the game is running, and keep it there.

1. Open any level, or make one with **File → New Level → Basic**.
2. Add a cube: click the **Add** button (a box with a plus) in the toolbar, point at **Shapes**, and drag **Cube** out into the level.
3. Press **Play**.
4. Press <kbd>F8</kbd>. This lets go of your character, so you can click on things while the game keeps running.
5. In the **Outliner**, the list of everything in your level, type `cube` in the search box and double-click **Cube**. This takes you to it.
6. Drag one of the cube's arrows to move it.
7. Press **Stop**. The cube jumps back, and the **Changes from Play** window opens.
8. Tick the row for your cube and click **Keep 1 ticked**. The cube moves to where you put it.
9. Save your level with **File → Save Current Level**. If it's a new level, Unreal asks you to name it.

![A cube is dragged to a new spot during play, then kept after pressing Stop](docs/KeepPlayChanges/move-in-viewport.gif)

That's all there is to it. The rest of this guide covers what else you can keep and where it's saved.

## The Changes from Play window

It opens by itself when you press Stop, if you changed anything.

![The Changes from Play window with several changes listed](docs/KeepPlayChanges/changes-window.png)

| Part | What it does |
| --- | --- |
| Tick box | Marks a change to keep. The box at the top ticks every row that can be saved. |
| Object | What you changed, and the component if the setting belongs to one. |
| Setting | The name of the setting, as shown in the Details panel. |
| Before | What it was before you pressed Play. |
| After | What you left it at. |
| Save to | Where the change goes. See [Choose where a change is saved](/docs/md/KeepPlayChanges---KeepPlayChanges---Docs?section=Choose%20where%20a%20change%20is%20saved). |
| Keep ticked | Saves the ticked rows and clears the rest from the list. |
| Discard all | Clears the list without saving anything. |

If you change the same setting several times, it's listed once with the last value. If text is cut off, hover over it to read all of it.

**Keep** puts the changes in your level and Blueprints, but doesn't save the files. Save those yourself, as you normally would.

## What you can keep

| While playing, you can | Examples |
| --- | --- |
| Change settings in the Details panel | Numbers, text, colors, curves, lists, materials, meshes, links to other actors |
| Move, rotate and scale things | With the arrows in the viewport, or by typing values |
| Add actors | Drag them in from the **Add** menu or Content Browser, duplicate them, or copy and paste |
| Delete actors | Select one and press <kbd>Delete</kbd> |
| Add and delete components | With the **Add** button in the Details panel |
| Attach and detach actors | By dragging one onto another in the Outliner |
| Rename actors | In the Outliner |
| Edit splines | Move, add and delete points |
| Change lighting, fog, post-processing and World Settings | Including settings you have to tick before you can edit them |

![A lantern is duplicated and another is deleted during play, then both changes are kept](docs/KeepPlayChanges/add-and-delete.gif)

While playing, drag things in from the **Add** menu. Clicking them there does nothing, because Unreal turns that off during play.

Unreal normally won't let you move scenery set to **Static** or **Stationary** while playing. The plugin does: select it and the arrows appear. Its **Mobility** shows as **Movable** while it's selected, and isn't changed in your level.

Changes the game makes by itself, such as an enemy walking around or health going down, aren't listed.

An actor you add is saved the way it was after your last edit to it. If it has since rolled down a hill, it's saved at the top.

## Choose where a change is saved

If you changed an actor that was made from a Blueprint, you can pick where the change goes under **Save to**:

- **This actor in the level** changes only that one. This is the default.
- **Blueprint (all copies)** changes the Blueprint, so every copy changes too. Copies where you've already set your own value keep it.

![One lantern is brightened during play and saved to its Blueprint, and all three lanterns light up](docs/KeepPlayChanges/save-to-blueprint.gif)

Things that only exist while playing, such as your player character, aren't in the level. Changes to them always go to their Blueprint.

## Undo what you kept

Press <kbd>Ctrl</kbd>+<kbd>Z</kbd> to take back everything from the last **Keep** in one step.

## Come back to it later

If you close the window without choosing, the list stays until you close Unreal. Open it again from **Tools → Changes from Play**. If you play again first, new changes are added to the same list.

![Changes from Play in the Tools menu](docs/KeepPlayChanges/tools-menu.png)

## What can't be saved

Some changes have nowhere to go. They're still in the list, but you can't tick them. The reason is under **Save to**, so you know to redo them by hand.

![A row that can't be saved, with the reason next to it](docs/KeepPlayChanges/cant-save.png)

| You changed | What to do instead |
| --- | --- |
| Something spawned from a C++ class with no Blueprint | Set the value in its code, or make a Blueprint from the class. |
| Something inside a Level Instance | Edit the Level Instance after you stop. |
| A component made by a Construction Script | Set the value in the Construction Script. |
| A link to something that only exists while playing | Link to something in the level. |
| The position of something that was spawned | Change where it spawns. |
| Components you added to or deleted from something that was spawned | Make the change in its Blueprint. |
| A link to an actor in the level, on something that was spawned | Set it in the level or in your game's logic. A Blueprint can't store it. |
| A setting Unreal never saves | Nothing. Unreal resets these every time. |

These aren't listed:

- Moving actors between folders in the Outliner. Do this after you stop.
- Materials, data assets and other files you open and edit while playing. Unreal already keeps those, so save them as usual.

## Troubleshooting

### The plugin isn't in the Plugins window

It's probably installed for a different Unreal version. In the launcher, click **Install to Engine** again and pick the version your project uses.

### The window doesn't open after I press Stop

It only opens if you changed something yourself. If you did, look for **Tools → Changes from Play**. If that isn't there, the plugin is off: turn it on under **Edit → Plugins** and restart Unreal.

### I can't click on anything while playing

Press <kbd>F8</kbd> to let go of your character. Press it again to go back to playing.

### Unreal says the plugin was built with a different version

You copied the folder for another Unreal version. Delete `KeepPlayChanges` from your project's `Plugins` folder and copy the one that matches.

### My change was gone after I restarted Unreal

The file wasn't saved. After you click **Keep**, use **File → Save All**.

### Something else is wrong

[Contact support](/support) with your Unreal version, what you changed, and what you expected.

## Supported versions

| What | Supported |
| --- | --- |
| Unreal Engine | 5.0 to 5.9 |
| Editor | Windows 64-bit |
| Projects | Blueprint and C++ |
| Your finished game | Nothing is added to it. The plugin only runs in the editor. |
