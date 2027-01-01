# Batch Anim Events

When a character walks, something has to tell Unreal when to play each footstep sound. That something is an **event**: a small mark on the animation's timeline. Unreal calls them **notifies**.

Adding them by hand means opening every animation, finding the exact moment each foot lands, and placing a mark. An animation pack can have hundreds of animations.

Batch Anim Events does it for all of them at once. It finds the footsteps for you, shows you what it's going to do, and changes nothing until you say so.

![Footsteps are found in a whole folder of animations and added with one click](docs/BatchAnimEvents/hero.gif)

## Install the plugin

You need Unreal Engine 5.0 to 5.9 on Windows. It works in Blueprint and C++ projects.

### 1. Install it from the Epic Games Launcher

1. Close Unreal.
2. Open the **Epic Games Launcher**, and sign in with the account you bought the plugin with.
3. Go to **Unreal Engine → Library** and scroll down to **Fab Library**.
4. Find **Batch Anim Events** and click **Install to Engine**.
5. Pick your Unreal version and click **Install**.

If the plugin isn't in your Fab Library, click the refresh button next to the **Fab Library** heading.

You can also buy plugins in the **Fab** window inside Unreal. You still install them from the launcher, as above.

### 2. Turn it on in your project

1. Open your project.
2. Go to **Edit → Plugins**.
3. Search for **Batch Anim Events** and tick its box.
4. Click **Restart Now** when Unreal asks.

![Batch Anim Events is searched for in the Plugins window and ticked](docs/BatchAnimEvents/enable-plugin.gif)

You install the plugin once for each Unreal version, and turn it on once for each project.

### Install it by hand instead

Use this if you have the plugin as a folder, or want it inside one project so your team gets it too.

1. Close Unreal.
2. Open your project's folder, the one with the `.uproject` file in it.
3. If there's no folder called `Plugins`, make one.
4. Copy the `BatchAnimEvents` folder for your Unreal version into `Plugins`.
5. Open your project. The plugin is already on.

```text
MyGame/
├── MyGame.uproject
├── Content/
└── Plugins/
    └── BatchAnimEvents/
        └── BatchAnimEvents.uplugin
```

## Try it for the first time

This takes about two minutes. You'll give a character footstep sounds. The plugin comes with a sound to try, so you don't need your own.

You need a project with a character in it. If you don't have one, make a new project from the **Third Person** template.

1. Go to **Tools → Batch Anim Events**. It's at the top of the menu.
2. Click **Use the example sound**.
3. Click **Add animations**, point at **A whole folder**, and click the folder with your animations. In the Third Person template it's **Characters**.
4. Look at the list. Every blue and orange mark is a footstep that will be added: blue for the left foot, orange for the right. Grey marks were there before and stay as they are.
5. Click the blue button at the bottom. It says how many events it's going to add.
6. Click **Save**. The button also says how many files it saves.

![The example sound is chosen, a folder is added, and the footsteps are put in and saved](docs/BatchAnimEvents/first-time.gif)

Press **Play** and walk around. You'll hear your character's steps.

When you have your own footstep sound, [swap it in for all of them at once](/docs/md/BatchAnimEvents---BatchAnimEvents---Docs?section=Change%20events%20you%20already%20have).

## The window

![The window with options on the left and a list of animations on the right](docs/BatchAnimEvents/window.png)

On the left, you choose what to do. On the right is each animation, with its timeline and what will happen to it.

| On the timeline | What it means |
| --- | --- |
| Grey | An event that's already there. |
| Blue | Will be added. For footsteps, the left foot. |
| Orange | Will be added for the right foot. |
| Yellow | Will be changed. |
| Red | Will be removed. |
| Curved lines | How high each foot is. Only for footsteps. |

Hover over a mark to see what it is and when it plays.

Only ticked animations are changed. If you search the list, animations hidden by the search are left alone too.

### Leave one mark out

Click a colored mark to leave out just that one. Click it again to put it back.

![A mark is clicked and fades, and the button counts one event less](docs/BatchAnimEvents/leave-out.gif)

### Ways to add animations

- Drag animations or folders in from the Content Browser.
- Click **Add animations**, then pick a folder or what you have selected in the Content Browser.
- Select animations or a folder in the Content Browser, right-click, and choose **Edit in Batch Anim Events**.

![A folder is right-clicked in the Content Browser and opened in Batch Anim Events](docs/BatchAnimEvents/right-click.gif)

## Choose an event

Wherever you add an event, you pick what kind it is:

| Event | What it does |
| --- | --- |
| **Play Sound** | Plays a sound. There's nothing else to set up. |
| **Play Particle Effect** | Plays a Niagara effect, such as dust under a foot. |
| **Named event** | Shows up as an event in your Animation Blueprint, where you decide what happens. |
| **Any other notify** | Every other notify in your project, including your own. |

The event's settings appear under it, the same ones you'd see in the animation editor.

Under **When it plays**, you can set two more things:

- **Chance**: 1 plays it every time, 0.5 half of the time.
- **Blended in at least**: skips the event while its animation is barely showing. When walk and run play together, 0.5 stops you hearing the steps of both.

## Footsteps

This finds every moment a foot lands, by looking at how the feet move.

| Setting | What it does |
| --- | --- |
| **Use a different event for the right foot** | Lets you pick a second sound or effect. |
| **Play it at the foot** | The sound or effect comes from the foot instead of the middle of the character. |
| **Add sync markers too** | Adds marks that let Unreal line up the feet when it blends between animations, such as walking and running. Use the same names in all animations that blend together. |
| **Sensitivity** | Move it right to find small steps, such as shuffling. Move it left to keep only clear ones. |
| **Shift, seconds** | Moves every new event. Use a negative number to play them earlier. |
| **Feet** | Which bones are the feet. They're found by name, and you can pick others. |
| **Track** | The row in the animation editor that the events go on. |
| **Remove what's on this track first** | Tick this to do the footsteps again with other settings. |

![The sensitivity slider is moved, and small steps appear and disappear](docs/BatchAnimEvents/sensitivity.gif)

If an animation has none, the list says why. For example, the feet never touch the ground while falling.

Montages play the events of the animations inside them, so add footsteps to those animations, not to the montage.

## Add one event to many animations

Choose **Add** at the top, pick an event, and choose where it goes:

- At the start or the end
- After a number of seconds
- At a frame
- At a percentage, so 50 is halfway through every animation
- Again and again, for example every 0.5 seconds

![An event is added halfway through every animation](docs/BatchAnimEvents/add.gif)

If an animation already has the same event at that time, it isn't added again.

## Copy events between animations

Choose **Copy** at the top. All settings are copied too.

**From one animation** gives every ticked animation the events of the one you pick. Untick the kinds you don't want.

**From the same names** gives each animation the events of the animation with the same name in another folder. Use this when you've retargeted a pack to another character, or got a new version of it. If the names start differently, such as `RTG_Walk` and `Walk`, type `RTG_` next to **Ignore in names**.

![Events are copied from one animation to the others](docs/BatchAnimEvents/copy.gif)

When the lengths differ, **Stretch to fit** keeps an event that's halfway through at halfway through. **Keep the seconds** leaves an event at 0.4 seconds at 0.4 seconds.

## Change events you already have

Choose **Change** at the top, tick the events to change, and pick what to do:

| Choice | Example |
| --- | --- |
| **Change their settings** | Make every footstep quieter. Only the settings you change are used, and the rest stays as it is. |
| **Replace with another event** | Swap a pack's own footstep notify for yours. |
| **Rename** | Give named events and sync markers another name. |
| **Move earlier or later** | Play all sounds 0.05 seconds sooner. |
| **Move to a track** | Put all sounds on one row. |
| **Change when they play** | Set the chance and how much the animation must be blended in. |

![Every footstep's volume is changed at once](docs/BatchAnimEvents/change.gif)

If you rename an event, also change any Animation Blueprint that uses the old name.

## Remove events

Choose **Remove** at the top and tick the kinds to remove. Red marks show what will go.

![Ticked events turn red and are removed](docs/BatchAnimEvents/remove.gif)

## Undo and save

Press <kbd>Ctrl</kbd>+<kbd>Z</kbd> to take back a whole batch in one step, however many animations were in it.

Nothing is written to your files until you save. Click **Save** in the window, or use **File → Save All**.

![A batch is undone with one key press](docs/BatchAnimEvents/undo.gif)

## Troubleshooting

### Batch Anim Events isn't in the Tools menu

The plugin is off. Turn it on under **Edit → Plugins** and restart Unreal. If it isn't in that list, it's probably installed for a different Unreal version.

### I can't find the example sound in the list of sounds

The quickest way is the **Use the example sound** button. It's there while no sound is chosen.

To pick it from the list yourself, look for `SC_ExampleFootstep`. Unreal hides plugin content at first. In the list of sounds, click the **Settings** button (a gear) and tick **Plugin Content**. If you installed the plugin from the launcher, tick **Engine Content** too. In older Unreal versions these start with **Show**.

### I want to remove the plugin

Your events keep working without it. The only thing that goes away is the example sound, because it's part of the plugin. If you used it, change those events to your own sound first.

### It says no feet were found

Your character's foot bones have unusual names. Open **Feet**, click **Add a foot**, and pick the bone. Do it for each foot.

### Some steps are missing, or there are too many

Move **Sensitivity** right to find more or left to find fewer. You can also click single marks to leave them out.

### The blue button is grey

The text next to it says what's missing, such as a sound you haven't chosen. If it says that events can't be changed while playing, press **Stop** first.

### I can't hear the footsteps

- Did you save, and did you change the animations your character really uses?
- For a **Named event**, nothing plays until you add it to your Animation Blueprint. Use **Play Sound** if you only want a sound.

### Unreal says the plugin was built with a different version

You copied the folder for another Unreal version. Delete `BatchAnimEvents` from your project's `Plugins` folder and copy the one that matches.

### Something else is wrong

[Contact support](/support) with your Unreal version, what you did, and what you expected.

## Supported versions

| What | Supported |
| --- | --- |
| Unreal Engine | 5.0 to 5.9 |
| Editor | Windows 64-bit |
| Projects | Blueprint and C++ |
| Animations | Animation sequences, montages and composites. Footsteps are found in animation sequences. |
| Your finished game | Nothing from the plugin is needed, unless you keep the example sound. The events are normal Unreal events. |
