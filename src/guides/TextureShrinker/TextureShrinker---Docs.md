# Texture Shrinker

Textures are the pictures on everything in your game: walls, clothes, signs, skin. They are usually the biggest part of a game, and they take up most of the memory on a player's graphics card. Many of them are far bigger than anyone will ever notice.

Texture Shrinker makes as many of them smaller as you like, all at once. You compare every texture before and after first, and you can always get the original back.

![A folder is added, the line is dragged to compare a poster, and all textures are made smaller with one click](docs/TextureShrinker/hero.gif)

## Install the plugin

You need Unreal Engine 5.0 to 5.9 on Windows. It works in Blueprint and C++ projects.

### 1. Install it from the Epic Games Launcher

1. Close Unreal.
2. Open the **Epic Games Launcher**, and sign in with the account you bought the plugin with.
3. Go to **Unreal Engine → Library** and scroll down to **Fab Library**.
4. Find **Texture Shrinker** and click **Install to Engine**.
5. Pick your Unreal version and click **Install**.

If the plugin isn't in your Fab Library, click the refresh button next to the **Fab Library** heading.

You can also buy plugins in the **Fab** window inside Unreal. You still install them from the launcher, as above.

### 2. Turn it on in your project

1. Open your project.
2. Go to **Edit → Plugins**.
3. Search for **Texture Shrinker** and tick its box.
4. Click **Restart Now** when Unreal asks.

![Texture Shrinker is searched for in the Plugins window and ticked](docs/TextureShrinker/enable-plugin.gif)

You install the plugin once for each Unreal version, and turn it on once for each project.

### Install it by hand instead

Use this if you have the plugin as a folder, or want it inside one project so your team gets it too.

1. Close Unreal.
2. Open your project's folder, the one with the `.uproject` file in it.
3. If there's no folder called `Plugins`, make one.
4. Copy the `TextureShrinker` folder for your Unreal version into `Plugins`.
5. Open your project. The plugin is already on.

```text
MyGame/
├── MyGame.uproject
├── Content/
└── Plugins/
    └── TextureShrinker/
        └── TextureShrinker.uplugin
```

## Try it for the first time

This takes about two minutes. You need a project with some textures in it. If you don't have one, make a new project and tick **Starter Content**.

1. Go to **Tools → Texture Shrinker**. It's at the top of the menu.
2. Click **Add textures**, point at **A whole folder**, and click a folder with textures.
3. Under **Biggest size**, choose **1024**. The list shows the new size and memory of every texture. Nothing has changed yet.
4. Click a texture in the list. Drag the white line in the picture below it: left of the line is before, right of it is after.
5. Click the blue button at the bottom. It says how many textures it's going to make smaller.
6. Click **Save**.

![A folder is added, a size is chosen, two textures are compared, and the textures are made smaller and saved](docs/TextureShrinker/first-time.gif)

Changed your mind? Press <kbd>Ctrl</kbd>+<kbd>Z</kbd>, or [bring back the originals](/docs/md/TextureShrinker---TextureShrinker---Docs?section=Bring%20back%20the%20originals) later.

## The window

![The window with settings on the left, a list of textures on the right, and the preview below it](docs/TextureShrinker/window.png)

On the left, you choose how small the textures become. On the right is each texture, with what will happen to it. Below the list, you compare it before and after.

| In the list | What it means |
| --- | --- |
| **Tick** | Only ticked textures are changed. |
| **Size in the game** | The size now, and the size it will get. |
| **Memory in the game** | How much memory it needs on the player's graphics card, now and after. |
| **File**, under the memory | How big its file in your project is, now and after. You see this when you make the project smaller too. |
| **Note** | Why a texture stays as it is, or anything else you should know. |

Click **Size in the game** or **Memory in the game** at the top of the list to see the biggest textures first.

If you search the list, textures hidden by the search are left alone too.

### Ways to add textures

- Drag textures or folders in from the Content Browser.
- Drag in materials, meshes or Blueprints. The textures they use are added.
- Click **Add textures**, then pick a folder, what you have selected, everything in the open level, or everything in the project.
- Select textures or a folder in the Content Browser, right-click, and choose **Make smaller with Texture Shrinker**.

![A folder is right-clicked in the Content Browser and opened in Texture Shrinker](docs/TextureShrinker/right-click.gif)

## Compare before and after

Click any texture in the list. What you see is made by Unreal the same way as in your game, so there are no surprises later.

- Drag the white line to compare the same spot.
- Turn the mouse wheel to zoom in, and drag the picture to move around.
- Click **Side by side** to see both next to each other.
- **Fit** shows the whole texture. **100%** shows every pixel at its real size.

![The line is dragged over small text on a poster, zoomed in, and both pictures are shown side by side](docs/TextureShrinker/compare.gif)

Zoomed in, a smaller texture always looks softer. What matters is how it looks from where your players see it, so also look at it with **Fit**.

## Choose the size

**Biggest size** is the longest side a texture may have, in pixels. Bigger textures are halved until they fit, and smaller ones stay as they are. **Half of what it is now** and **A quarter of what it is now** make every texture smaller, whatever its size.

Halving a texture once saves about three quarters of its memory.

| Good starting point | For |
| --- | --- |
| 2048 | Characters, weapons, and anything the player sees up close |
| 1024 | Most walls, floors, furniture and props |
| 512 | Small props and things far away |

### A different size for each kind

Texture Shrinker looks at how each texture is set up and sorts it into a kind. Under **Biggest size for each kind**, you can make one kind smaller than the rest, or leave it alone.

| Kind | What it is |
| --- | --- |
| **Color** | What you see: wood, skin, posters. |
| **Normal map** | Makes a flat surface look bumpy. Can often be half the size of the color. |
| **Mask** | Holds things like roughness, metal and shadows. Can often be smaller too. |
| **Interface** | Icons and pictures for menus. Left alone at first, because they get blurry quickly. |
| **Data** | Lookup tables, HDR skies, pixel art and textures read by code. Left alone at first, because changing them can break things. |

### A different size for one texture

Click the new size in the list and pick another. If you select several textures first, it counts for all of them. A size you picked yourself is shown in bold.

![One texture gets its own size, and the total at the bottom changes](docs/TextureShrinker/own-size.gif)

## Game only, or game and project

Under **What gets smaller**, you choose between two ways:

| What you get | Game only | Game and project |
| --- | --- | --- |
| Your finished game is smaller | Yes | Yes |
| Your game uses less memory | Yes | Yes |
| The files in your project are smaller | No | Yes |
| Full quality stays inside the texture | Yes | No, but the original is kept in another folder |

**Game only** is the best choice if you're not sure. It sets **Maximum Texture Size** on each texture, which is Unreal's own setting for this. Your files keep their full quality.

**Game and project** also makes the picture inside each texture smaller. Use it when your project itself has become too big to back up, share or upload. The originals first go into a folder called `TextureOriginals` in your project. When you're sure you won't need them, delete them or move them to another drive to get that space back.

With **Game and project**, you can also choose the **Sharpness**:

- **Normal** suits almost everything.
- **Sharp** keeps the most detail. Try it for text and fine patterns.
- **Soft** is for textures that shimmer or look too harsh.

![The sharpness is changed and the text on the poster gets softer and crisper](docs/TextureShrinker/sharpness.gif)

Making a texture smaller a second time doesn't blur it twice. It's always made from the original again.

## Bring back the originals

1. Choose **Restore** at the top left. Every texture you made smaller is listed there.
2. Tick the ones you want back. The preview shows what you have now and the original.
3. Click the blue button, then **Save**.

You get back exactly the texture you had. This also works after closing Unreal, and after renaming or moving the texture in the Content Browser.

![The Restore tab is opened, a texture is ticked, and its original comes back](docs/TextureShrinker/restore.gif)

### Look after the TextureOriginals folder

The originals of **Game and project** are in the `TextureOriginals` folder, next to your project's `Content` folder.

- Back it up together with your project for as long as you may want the originals.
- It never becomes part of your finished game.
- To free up space, tick textures in the **Restore** tab and click **Delete the originals of ticked textures**. This can't be undone. Save your textures first: as long as a ticked texture has unsaved changes, nothing is deleted, because the original could be the only full copy.

If a texture's original can't be stored, for example because the disk is full, that texture isn't touched and a message tells you.

## Undo and save

Press <kbd>Ctrl</kbd>+<kbd>Z</kbd> to take back a whole batch in one step, however many textures were in it.

If you imported a new picture into a texture since then, undo leaves that texture alone, so your new picture is safe. To undo **Game and project**, the originals must still be in the `TextureOriginals` folder.

Nothing is written to your textures' files until you save. Click **Save** in the window, or use **File → Save All**.

![A batch is undone with one key press](docs/TextureShrinker/undo.gif)

## Troubleshooting

### Texture Shrinker isn't in the Tools menu

The plugin is off. Turn it on under **Edit → Plugins** and restart Unreal. If it isn't in that list, it's probably installed for a different Unreal version.

### A texture stays the same size

The **Note** next to it says why. The most common reasons:

- It's small enough already.
- Its kind is set to **Leave alone** on the left. Interface and data textures start that way. You can still pick a size for a single texture in the list.
- Unreal can't compress it any smaller. Unreal only compresses a texture if both sides can be divided by four. Without that, a smaller texture would need more memory instead of less.

### My project folder didn't get smaller

- With **Game only**, that's how it's meant to be: only the finished game gets smaller.
- With **Game and project**, the originals are still in the `TextureOriginals` folder. Your project gets smaller once you delete them or move them somewhere else.
- Did you click **Save**?

### A texture looks blurry now

Pick a bigger size for that one texture. In the **Shrink** tab a texture can only get smaller, so bring it back in the **Restore** tab first, then shrink it to a bigger size.

### "This version of Unreal can't limit the size of a texture like this"

This is a limit of older Unreal versions, and only for textures whose sides aren't 256, 512, 1024, 2048 and so on. In 5.0 it's all of those, and in 5.1 and 5.2 only the ones set to be padded. Choose **Game and project** for them, or use a newer Unreal version.

### The memory is different on a phone or console

The numbers are for Windows. Other devices compress textures in another way, but a texture that is half the size still needs about a quarter of the memory.

### Can I bring back originals without the plugin?

Yes. Close Unreal, open the `TextureOriginals` folder, and copy the texture's `.uasset` file over the one in your `Content` folder. For textures changed with **Game only**, open the texture in Unreal and set **Maximum Texture Size** back to what it was, usually 0.

### I want to remove the plugin

Your textures keep working without it, because they are normal Unreal textures. Keep the `TextureOriginals` folder if you may want the originals later.

### Unreal says the plugin was built with a different version

You copied the folder for another Unreal version. Delete `TextureShrinker` from your project's `Plugins` folder and copy the one that matches.

### Something else is wrong

[Contact support](/support) with your Unreal version, what you did, and what you expected.

## Supported versions

| What | Supported |
| --- | --- |
| Unreal Engine | 5.0 to 5.9 |
| Editor | Windows 64-bit |
| Projects | Blueprint and C++ |
| Textures | Normal 2D textures, including normal maps, masks, HDR and virtual textures |
| Left alone | Textures that belong to Unreal itself, UDIM textures, render targets, lightmaps, and cube, volume and array textures |
| Your finished game | Nothing from the plugin is needed. |
