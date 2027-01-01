# Lively Text

Lively Text is a text widget with moving letters and a typewriter, for dialogue, menus and anything else in your game's UI. You choose what moves by putting tags around it:

```text
Welcome, traveler! You look <shake>frozen</shake>.
```

![A line of dialogue types itself out, with one word shaking, one waving in gold and one in flowing rainbow colors](docs/LivelyText/hero.gif)

It's built on Unreal's own Rich Text Block, so styles, inline images, wrapping and alignment work the way you already know.

## Install the plugin

You need Unreal Engine 5.0 to 5.9 on Windows. It works in Blueprint and C++ projects.

### 1. Install it from the Epic Games Launcher

1. Close Unreal.
2. Open the **Epic Games Launcher**, and sign in with the account you bought the plugin with.
3. Go to **Unreal Engine → Library** and scroll down to **Fab Library**.
4. Find **Lively Text** and click **Install to Engine**.
5. Pick your Unreal version and click **Install**.

If the plugin isn't in your Fab Library, click the refresh button next to the **Fab Library** heading.

You can also buy plugins in the **Fab** window inside Unreal. You still install them from the launcher, as above.

### 2. Turn it on in your project

1. Open your project.
2. Go to **Edit → Plugins**.
3. Search for **Lively Text** and tick its box.
4. Click **Restart Now** when Unreal asks.

![Lively Text is searched for in the Plugins window and ticked](docs/LivelyText/enable-plugin.gif)

You install the plugin once for each Unreal version, and turn it on once for each project.

### Install it by hand instead

Use this if you have the plugin as a folder, or want it inside one project so your team gets it too.

1. Close Unreal.
2. Open your project's folder, the one with the `.uproject` file in it.
3. If there's no folder called `Plugins`, make one.
4. Copy the `LivelyText` folder for your Unreal version into `Plugins`.
5. Open your project and turn the plugin on, as in step 2 above.

```text
MyGame/
├── MyGame.uproject
├── Content/
└── Plugins/
    └── LivelyText/
        └── LivelyText.uplugin
```

## Try it for the first time

This takes about two minutes. You'll make a line of text with one shaking word.

1. In the Content Browser, right-click and choose **User Interface → Widget Blueprint**. If Unreal asks for a parent class, pick **User Widget**.
2. Open it. If the Hierarchy is empty, drag a **Canvas Panel** in from the Palette.
3. Type `lively` in the Palette's search box and drag **Lively Text** onto the canvas.
4. Drag its right edge to make it wider, and zoom in with the mouse wheel if the text looks small.
5. In the Details panel, find **Text** under **Content** and type `I'm <shake>freezing</shake> out here!`

![Lively Text is dragged from the Palette, and a word between shake tags starts to shake in the designer](docs/LivelyText/add-widget.gif)

It moves right there in the designer, so you can try things without pressing Play.

To see it in your game, show the widget as you would any other: **Create Widget**, then **Add to Viewport**.

## Look at the examples

The plugin comes with a level that shows every effect, a dialogue box and menu buttons.

1. Open the Content Browser and click its **Settings** button.
2. Tick **Plugin Content**. It's called **Show Plugin Content** in some Unreal versions. If you installed the plugin from the launcher, tick **Engine Content** too.
3. Click **All** at the top of the folder list, and type `LivelyTextExamples` in the search box.
4. Open the level `L_LivelyTextExamples` and press **Play**.

The examples are in the folder **Plugins → Lively Text Content → Examples**. If you installed the plugin from the launcher, that's inside **Engine**.

![Plugin Content is ticked in the Content Browser settings, then the Examples folder is opened](docs/LivelyText/find-examples.gif)

![The example level, with every effect, a dialogue box and menu buttons](docs/LivelyText/example-level.gif)

Copy anything you like from it into your own widgets.

## How tags work

Put a tag before the part you want to change, and close it after:

| You type | What happens |
| --- | --- |
| `<wave>text</wave>` | Close a tag with its name. |
| `<wave>text</>` | Or close whichever tag was opened last. |
| `<wave>A <rainbow>mix</rainbow></wave>` | Tags can go inside each other, and both work. |
| `<br/>` | Starts a new line. |
| `&lt;` | Shows a real `<`. |

![A wave with a rainbow inside it](docs/LivelyText/nested.gif)

Capital letters don't matter: `<Wave>` and `<wave>` are the same. A `<` that isn't part of a tag, as in `3 < 5`, shows as it is.

If you misspell a tag, the text still shows, and you get a warning when you compile the widget. Widgets with **Decorator Classes** only warn while the game runs, in the Output Log.

![The compiler warns that the tag shkae does not exist](docs/LivelyText/misspelled-tag.png)

## Effects that keep moving

| Tag | What it looks like |
| --- | --- |
| `<wave>` | ![Letters rise and fall in a wave](docs/LivelyText/wave.gif) |
| `<shake>` | ![Letters jitter](docs/LivelyText/shake.gif) |
| `<bounce>` | ![Letters hop one after another](docs/LivelyText/bounce.gif) |
| `<wiggle>` | ![Letters rock from side to side](docs/LivelyText/wiggle.gif) |
| `<swing>` | ![Letters swing as if hung from their tops](docs/LivelyText/swing.gif) |
| `<pulse>` | ![Letters grow and shrink](docs/LivelyText/pulse.gif) |
| `<float>` | ![Letters drift slowly, each on its own path](docs/LivelyText/float.gif) |
| `<jelly>` | ![Letters squash and stretch](docs/LivelyText/jelly.gif) |
| `<rainbow>` | ![Colors flow through the letters](docs/LivelyText/rainbow.gif) |
| `<shine>` | ![A band of light sweeps across](docs/LivelyText/shine.gif) |
| `<blink>` | ![Letters fade in and out](docs/LivelyText/blink.gif) |
| `<glitch>` | ![Letters jump, change color and swap at random](docs/LivelyText/glitch.gif) |

## Effects as letters appear

These play once for each letter as it comes in. They look best with the [typewriter](/docs/md/LivelyText---LivelyText---Docs?section=The%20typewriter).

| Tag | What it looks like |
| --- | --- |
| `<fade>` | ![Letters fade in](docs/LivelyText/fade.gif) |
| `<pop>` | ![Letters pop up from nothing](docs/LivelyText/pop.gif) |
| `<drop>` | ![Letters fall into place and bounce](docs/LivelyText/drop.gif) |
| `<rise>` | ![Letters float up into place](docs/LivelyText/rise.gif) |
| `<slide>` | ![Letters slide in from the side](docs/LivelyText/slide.gif) |
| `<spin>` | ![Letters spin as they grow](docs/LivelyText/spin.gif) |
| `<slam>` | ![Letters start huge and slam down to size](docs/LivelyText/slam.gif) |
| `<flip>` | ![Letters turn over like cards](docs/LivelyText/flip.gif) |
| `<scramble>` | ![Letters flicker through random characters before settling](docs/LivelyText/scramble.gif) |

A letter can only come in one way. If you put one of these inside another, the inner one is used.

## Change how an effect looks

The quick way is a number after the tag's name. It makes a moving effect weaker or stronger:

![The word wave at half, normal and double strength](docs/LivelyText/strength.gif)

For effects that play as letters appear, the number is how many seconds each letter takes, as in `<pop=0.6>`.

For more control, set any of the settings below by name. Put as many as you like in one tag:

```text
<wave height=0.4 spacing=0.2>Big slow swells</wave>
```

![A wave with a height of 0.4 and a spacing of 0.2](docs/LivelyText/settings.gif)

### Settings every effect has

| Setting | Normally | What it does |
| --- | --- | --- |
| `strength` | 1 | 2 is twice as strong, 0.5 is half. |
| `speed` | 1 | 2 is twice as fast. |
| `wholewords` | false | Set it to `true` to move each word as one piece. |

![Every word hops as one piece](docs/LivelyText/whole-words.gif)

Effects that play as letters appear use `duration` and `ease` instead of these. They're explained below.

### Settings of each moving effect

Heights and distances are compared with the height of a line of text, so `0.5` is half a line at any font size.

| Tag | Settings, with their normal values |
| --- | --- |
| `<wave>` | `height=0.14` `spacing=0.5` |
| `<shake>` | `distance=0.05` `angle=4` |
| `<bounce>` | `height=0.28` `spacing=0.35` |
| `<wiggle>` | `angle=12` `spacing=1` |
| `<swing>` | `angle=18` `spacing=0.35` |
| `<pulse>` | `amount=0.2` `spacing=0.2` |
| `<float>` | `distance=0.07` |
| `<jelly>` | `amount=0.18` `spacing=0.6` |
| `<rainbow>` | `width=18` (letters in one full rainbow), `saturation=0.75` |
| `<shine>` | `width=3` (letters lit at once), `gap=0.8` (seconds between sweeps), `color` |
| `<blink>` | `faintest=0.15` (0 fades out completely), `spacing=0` |
| `<glitch>` | `chance=0.12` (how often, from 0 to 1), `characters` (letters to swap in), `colora`, `colorb` |

`spacing` is how far apart neighboring letters are in the movement. At 0, all the letters move together.

### Settings of each appearing effect

| Tag | Settings, with their normal values |
| --- | --- |
| `<fade>` | `duration=0.3` `ease=Smooth` |
| `<pop>` | `duration=0.3` `ease=Overshoot` |
| `<drop>` | `duration=0.5` `ease=Bounce` `distance=0.8` |
| `<rise>` | `duration=0.3` `ease=Smooth` `distance=0.5` |
| `<slide>` | `duration=0.3` `ease=Smooth` `distance=0.8` (use a minus number to come from the left) |
| `<spin>` | `duration=0.4` `ease=Smooth` `angle=-180` |
| `<slam>` | `duration=0.2` `ease=Smooth` `startsize=3` |
| `<flip>` | `duration=0.3` `ease=Smooth` |
| `<scramble>` | `duration=0.6` `characters` (what to flicker through) |

`ease` is how the movement speeds up and slows down. There are four:

![Letters rise at a steady speed](docs/LivelyText/ease-linear.gif)
![Letters rise and slow down smoothly](docs/LivelyText/ease-smooth.gif)
![Letters rise slightly too far, then settle](docs/LivelyText/ease-overshoot.gif)
![Letters rise and bounce to a stop](docs/LivelyText/ease-bounce.gif)

## Color, size and style

| Tag | What it does |
| --- | --- |
| `<color=red>` | A color by name: white, black, gray, red, orange, yellow, gold, green, lime, teal, cyan, blue, purple, pink or brown. |
| `<color=#FF8800>` | Any color, as a hex code. |
| `<size=1.5>` | One and a half times the size of the text around it. |
| `<b>` `<i>` `<u>` `<s>` | Bold, italic, underline and strikethrough. |

![Bold, italic, underlined, struck through, colored and larger text](docs/LivelyText/look-tags.png)

Bold and italic only work if your font has them. Unreal's Roboto does.

To set the font, size and color of the whole text, use **Default Text Style Override** in the Details panel, as on a Rich Text Block.

## Effects on the whole text

You don't need tags to animate everything in a widget. In the Details panel, under **Lively Effects**:

- **Effects** is a list of moving effects for all of the text. Click **+**, then choose one. Click the arrow next to it to change its settings.
- **Appear** is how letters come in.

![Wave is added to the Effects list, and all of the text starts to wave](docs/LivelyText/effects-list.gif)

Tags still work on top of these.

## The typewriter

Tick **Typewriter** under **Lively Typing**, and the text types itself out when it comes on screen. Tick **Preview Typing** to watch it over and over in the designer. That tick box does nothing in your game.

![Typewriter and Preview Typing are ticked, and the text types itself out in the designer](docs/LivelyText/typewriter-setup.gif)

It rests briefly after commas and longer after sentences, so it reads like someone talking.

![Text types out with a short rest at the comma and a longer one at the full stop](docs/LivelyText/typewriter.gif)

Set **Type By** to **Word** to bring in whole words:

![Text types out one word at a time](docs/LivelyText/by-word.gif)

### Typing settings

| Setting | Normally | What it does |
| --- | --- | --- |
| Typewriter | Off | Types the text out instead of showing it all at once. |
| Type By | Letter | Brings in one letter or one word at a time. |
| Letters Per Second | 40 | How fast it types. |
| Sentence Pause | 0.3 | Extra seconds after `.` `!` and `?`. |
| Comma Pause | 0.12 | Extra seconds after `,` `;` and `:`. |
| Typing Speed Scale | 1 | Makes typing faster or slower. Use it for a text speed option, or to hurry while a button is held. |
| Start Automatically | On | Starts as soon as the text is on screen or changes. Turn it off to keep the text hidden until you call **Start Typing**. |
| Typing Sound | None | A sound to play as letters are typed. Short clicks and blips work best. |
| Letters Per Sound | 2 | Plays the sound every this many letters. |
| Sound Volume | 1 | How loud the sound is. |
| Sound Pitch Variation | 0.08 | How much the pitch changes each time, so it doesn't sound like a machine. 0.1 is up to 10% higher or lower. |
| Preview Typing | Off | Plays the typing over and over in the designer only. |

### Tags that change the timing

| Tag | What it does |
| --- | --- |
| `<pause=0.5/>` | Stops typing for half a second. |
| `<speed=2>text</speed>` | Types this part twice as fast. |
| `<wait/>` | Stops until you call **Advance**. See [Dialogue](/docs/md/LivelyText---LivelyText---Docs?section=Dialogue). |
| `<event=door/>` | Calls **On Text Event** with the name `door`, so you can open a door or play a sound at that word. |

![Text pauses, then types slowly, then quickly](docs/LivelyText/pause-speed.gif)

```text
<speed=0.3>slow</speed> <speed=3>and now really fast to the end!</speed>
```

## Dialogue

One function runs a whole conversation: **Advance**. Call it from your Next button.

- If the line is still typing, it shows the rest of it.
- If the line is stopped at a `<wait/>`, it carries on.
- If there's nothing left to read, it returns **false**. That's when you show your next line.

![Next finishes a line, then shows the next one, and one line waits for Next halfway](docs/LivelyText/dialogue.gif)

A `<wait/>` holds back the rest of a line until the player is ready:

![Typing stops partway through a line, then carries on](docs/LivelyText/wait.gif)

### Build a dialogue box

1. Add a Lively Text named `Dialogue` and a button named `NextButton` to your widget. Tick **Typewriter** on the text.
2. Add a variable named `Lines`. Make it a **Text** array and fill in what your character says.
3. Add an **Integer** variable named `NextLine`.
4. Select the button and click **+** next to **On Clicked**.
5. Connect the nodes as in the picture. When **Advance** returns false, **Set Text** shows the next line and `NextLine` goes up by one. The `%` node goes back to the first line at the end. Set its number to how many lines you have.

![On Clicked calls Advance. If it returns false, Set Text shows the next item from Lines](docs/LivelyText/dialogue-blueprint.png)

This is the graph from the example level, so you can also open `WBP_LivelyTextExamples` and copy it.

In a real conversation, you'd close the box after the last line instead of going back to the first.

### Take the text away

**Hide Text** takes the letters away, playing the appear effect backwards. **On Text Hidden** tells you when the last one is gone.

![The text falls away letter by letter](docs/LivelyText/hide-text.gif)

### Good to know

- Setting the same text again doesn't type it again. Call **Start Typing** for that.
- If the player changes the game's language after reading a line, the new text shows at once instead of typing again.
- Use **Escape Tags** on names typed by players, so a player called `<shake>` doesn't shake your text.

## Menu buttons

Text can stay still until the player points at it.

1. Put a Lively Text inside a **Button**.
2. Add something to its **Effects**, such as **Wave**.
3. Set **Play Effects** to **When Hovered Or Focused**.

![Menu buttons whose text moves only while the mouse is over them](docs/LivelyText/menu-buttons.gif)

It works with a mouse, and with a keyboard or gamepad when the button is selected. The movement fades in and out, so it never jumps.

In the designer the text always moves, so you can see what you picked.

## Make your own tags

If angry characters always speak in big, red, shaking letters, make an `<angry>` tag.

1. In the Content Browser, right-click and choose **Miscellaneous → Data Asset**.
2. Pick **Lively Text Tags** and give the new file a name.
3. Open it, and click **+** next to **Tags**.
4. Type the tag's name without the brackets, such as `angry`.
5. Add any mix of effects, a color and a size.

![A tag named angry is given the Shake effect, a red color and a larger size](docs/LivelyText/make-tag.gif)

Then choose the file under **Tags** in your widget, and use the tag like any other. With an `<angry>` and a `<treasure>` tag, you could write:

![I am angry about my treasure, with angry in big red shaking letters and treasure in shining gold](docs/LivelyText/own-tags.gif)

This is how you choose the file:

![A tags file is chosen, and the word between angry tags turns big, red and shaky](docs/LivelyText/use-tags.gif)

To use the same tags in every widget, choose the file once in **Project Settings → Plugins → Lively Text** instead. If a tag is in both, the widget's own is used.

If you change what `<angry>` looks like later, every line that uses it changes too.

## Make your own effects

You can make an effect in Blueprint. It decides how one letter looks at one moment, and Lively Text does the rest.

![Text rocking from side to side with an effect made in Blueprint](docs/LivelyText/own-effect.gif)

1. In the Content Browser, right-click and choose **Blueprint Class**. Under **All Classes**, search for `LivelyTextEffect` and pick it.
2. Open it. In **My Blueprint**, hover over **Functions**, click **Override** and choose **Animate Letter**.
3. Drag from **Letter** and add **Set members in Lively Letter**. In its Details, open **Lively Text** and tick what you want to change, such as **Rotation**.
4. Connect the white wire from **Animate Letter** to **Set members**, and on to the **Return Node**. Then connect **Struct Out** to **Return Value**.
5. Drag from **Info** and add **Break Lively Letter Info**. Click the small arrow at its bottom to see everything it has, such as **Time**.
6. Work out your value, connect it to **Set members**, and click **Compile**.

![Time times 6 goes into Sin, then times 20 into Rotation](docs/LivelyText/own-effect-blueprint.png)

This one is `BP_ExampleEffect` in the examples. It takes the time, makes it swing between −1 and 1 with **Sin**, and turns that into 20 degrees each way.

Your effect now shows up wherever you can choose one: in a widget's **Effects**, and in your own tags. Variables you tick as **Instance Editable** become settings there, and work by name in tags too.

To make one that plays as letters appear, use `LivelyTextAppear` as the parent class. **Shown** goes from 0 to 1 as the letter comes in.

**Animate Letter** runs for every letter on every frame, so keep it small. If you have a lot of text on screen, make the effect in C++.

### What you know about each letter

| Info | What it is |
| --- | --- |
| Character | The letter itself. |
| Index | Its place in the text the effect covers. The first is 0. |
| Count | How many letters the effect covers. |
| Word | Which word it's in. The first is 0. |
| Time | Seconds the widget has been animating. It keeps counting when the text changes. |
| Age | Seconds since this letter appeared. |
| Shown | How far it has appeared, from 0 to 1. Goes back to 0 while the text hides. |
| Random | A number from 0 to 1 that's different for each letter and never changes. |

### What you can change

| Letter | What it does |
| --- | --- |
| Offset | Moves it. 1 is the height of a line of text. Down is positive. |
| Scale | Resizes it. |
| Pivot | The point it turns and resizes around. 0, 0 is its top left and 1, 1 its bottom right. |
| Rotation | Turns it, in degrees, clockwise. |
| Color | Starts as the color of the text. |
| Opacity | 0 is invisible, 1 is solid. |
| Character | Draws something else in place of the letter. |

### In C++

Add `"LivelyText"` to your module's dependencies in its `.Build.cs`, then override `Apply`:

```cpp
#include "LivelyTextEffect.h"
#include "MyTiltEffect.generated.h"

UCLASS(DisplayName = "Tilt")
class UMyTiltEffect : public ULivelyTextEffect
{
  GENERATED_BODY()

public:
  UPROPERTY(EditAnywhere, Category = "Tilt")
  float Angle = 20.f;

  virtual void Apply(const FLivelyLetterInfo& Info,
    FLivelyLetter& Letter) const override
  {
    Letter.Rotation += FMath::Sin(Info.Time * 6.f) * Angle;
  }
};
```

## Reduce motion

Some players feel sick or get headaches from moving text. Call **Set Reduce Motion** from your game's accessibility options, and every Lively Text in the game calms down at once.

![Ticking Reduce motion stops the movement, and the colors stay](docs/LivelyText/reduce-motion.gif)

The same line as normal, and then with Reduce Motion on:

![The words wave, shake, rainbow and glitch each play their effect](docs/LivelyText/reduce-off.gif)
![The same words stand still, and rainbow keeps its flowing colors](docs/LivelyText/reduce-on.gif)

- Moving and flashing effects stop.
- Colors, such as rainbow and shine, stay.
- Typing stays, and letters fade in instead of flying in.

Your game has to remember the player's choice, for example in a save game, and set it again when it starts.

To start your game with it on, tick **Reduce Motion** in the project settings.

If you make an effect of your own that only changes color, open its **Class Defaults** and untick **Motion** under Advanced. It then keeps playing.

## Styles and images

Lively Text can do everything a Rich Text Block can.

- **Styles:** choose a table of text styles under **Text Style Set**. A row named `Loud` works as `<Loud>text</>`. To use the table's `Default` row for normal text, untick **Override Default Style**.
- **Images:** add your image decorator under **Decorator Classes** and use its tag, such as `<img id="coin"/>`. Images take their turn in the typewriter and fade in, but effects don't move them.

If one of your styles has the same name as an effect, such as `wave`, your style is used.

## Project settings

Go to **Edit → Project Settings → Plugins → Lively Text**.

![Shared Tags and Reduce Motion in the project settings](docs/LivelyText/project-settings.png)

| Setting | What it does |
| --- | --- |
| Shared Tags | Your own tags, for every Lively Text in the game. |
| Reduce Motion | Starts the game with moving effects turned off. |

## Blueprint reference

### Functions

| Function | What it does |
| --- | --- |
| Set Text | Shows new text, and types it if **Typewriter** is on. |
| Advance | Finishes the line, or carries on after a `<wait/>`. Returns false if there's nothing left to read. |
| Start Typing | Starts again from the first letter. |
| Skip Typing | Shows all of the text at once, past any `<wait/>`. Events in the rest of the text still happen. |
| Pause Typing | Stops typing where it is. |
| Resume Typing | Carries on after Pause Typing. |
| Hide Text | Takes the letters away. |
| Is Typing | True until the last letter is typed, including while paused or waiting. |
| Is Waiting | True if typing stopped at a `<wait/>`. |
| Get Typing Progress | How much has been typed, from 0 to 1. |
| Get Plain Text | The text without its tags. |
| Set Effects | Replaces the effects on the whole text. |
| Set Appear | Replaces how letters come in. |
| Set Reduce Motion | Turns moving effects off or on in the whole game. |
| Is Reduce Motion On | Whether they're off right now. |
| Escape Tags | Makes text from players safe to show. |

Every setting in the Details panel can also be read, and most can be changed, while the game runs.

### Events

| Event | When it's called |
| --- | --- |
| On Letter Typed | Each time a letter is typed. Gives you the letter and its place. |
| On Text Event | When typing reaches an `<event=name/>` tag. Gives you the name. |
| On Waiting | When typing stops at a `<wait/>`. A good time to show a "Next" arrow. |
| On Typing Finished | When the last letter is typed. |
| On Text Hidden | When the last letter is gone after Hide Text. |

### Settings under Lively Effects

| Setting | Normally | What it does |
| --- | --- | --- |
| Effects | None | Moving effects on the whole text. |
| Appear | None | How letters come in. |
| Tags | None | Your own tags, for this widget. |
| Play Effects | Always | Or only when the button around the text is hovered or selected. |
| Effect Strength | 1 | Fades the moving effects between off (0) and full (1). You can animate it. |
| Hide Letters Per Second | 120 | How fast **Hide Text** takes letters away. 0 takes them all at once. |
| Stop When Game Paused | Off | Stops typing and moving while the game is paused. Leave it off for pause menus. |

## Package your game

Lively Text becomes part of your game, so Unreal builds it when you package. For that you need **Visual Studio** with the C++ tools, even if your project only uses Blueprint.

Unreal 5.0 and 5.1 can't use the newest C++ compilers. If packaging fails there with errors in Unreal's own files:

1. Open the **Visual Studio Installer**, click **Modify** and then **Individual components**.
2. Add **MSVC v143** version **14.34** for x64/x86.
3. Open `%APPDATA%\Unreal Engine\UnrealBuildTool\BuildConfiguration.xml` in a text editor and make it look like this:

```xml
<?xml version="1.0" encoding="utf-8" ?>
<Configuration xmlns="https://www.unrealengine.com/BuildConfiguration">
  <WindowsPlatform>
    <CompilerVersion>14.34.31933</CompilerVersion>
  </WindowsPlatform>
</Configuration>
```

This changes the compiler for every Unreal version on your computer, so take the line out again when you use a newer one.

## Troubleshooting

### Lively Text isn't in the Palette

The plugin is off in this project. Turn it on under **Edit → Plugins** and restart Unreal.

### The plugin isn't in the Plugins window

It's probably installed for a different Unreal version. In the launcher, click **Install to Engine** again and pick the version your project uses.

### My text doesn't move

- Check the spelling of the tag, and look for a warning when you compile.
- Check that **Effect Strength** isn't 0.
- If **Play Effects** is **When Hovered Or Focused**, it only moves while you point at it.
- Check that **Reduce Motion** is off, in the project settings and in your game.

### My text doesn't show in the game

If **Start Automatically** is off, the text stays hidden until you call **Start Typing**.

### Long text runs off the side

Tick **Auto Wrap Text** under **Wrapping** in the Details panel, and give the widget a width.

### The text doesn't end in "..."

While letters are moving, text that's cut off by its box doesn't end in "...". Make the box bigger, or leave more room.

### Unreal says the plugin was built with a different version

You copied the folder for another Unreal version. Delete `LivelyText` from your project's `Plugins` folder and copy the one that matches.

### Something else is wrong

[Contact support](/support) with your Unreal version, the text you typed with its tags, and what you expected.

## Supported versions

| What | Supported |
| --- | --- |
| Unreal Engine | 5.0 to 5.9 |
| Editor and game | Windows 64-bit |
| Projects | Blueprint and C++ |
| Performance | Text that isn't moving, or isn't on screen, does no extra work each frame. |
