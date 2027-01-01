# Game Data Sheet

Say your game has 200 items, and you want everything to cost 10% more. In Unreal, that's 200 files to open, change and save, one at a time.

Game Data Sheet shows them all in one spreadsheet, inside the Unreal Editor. Each item is a row and each setting is a column. You can type, paste, fill down and change whole columns, as in Excel.

![Every price in a weapons table is selected and raised by 10 percent, after a look at the results](docs/GameDataSheet/change-selected.gif)

It works with what you already have. Your items, tables and Blueprints stay ordinary Unreal files, and nothing has to be converted.

## Install the plugin

You need Unreal Engine 5.0 to 5.9 on Windows. It works in Blueprint and C++ projects.

### 1. Install it from the Epic Games Launcher

1. Close Unreal.
2. Open the **Epic Games Launcher**, and sign in with the account you bought the plugin with.
3. Go to **Unreal Engine → Library** and scroll down to **Fab Library**.
4. Find **Game Data Sheet** and click **Install to Engine**.
5. Pick your Unreal version and click **Install**.

If the plugin isn't in your Fab Library, click the refresh button next to the **Fab Library** heading.

You can also buy plugins in the **Fab** window inside Unreal. You still install them from the launcher, as above.

### 2. Turn it on in your project

1. Open your project.
2. Go to **Edit → Plugins**.
3. Search for **Game Data Sheet** and tick its box.
4. Click **Restart Now** when Unreal asks.

![Game Data Sheet is searched for in the Plugins window and ticked](docs/GameDataSheet/enable-plugin.gif)

You install the plugin once for each Unreal version, and turn it on once for each project.

### Install it by hand instead

Use this if you have the plugin as a folder, or want it inside one project so your team gets it too.

1. Close Unreal.
2. Open your project's folder, the one with the `.uproject` file in it.
3. If there's no folder called `Plugins`, make one.
4. Copy the `GameDataSheet` folder for your Unreal version into `Plugins`.
5. Open your project. The plugin is already on.

```text
MyGame/
├── MyGame.uproject
├── Content/
└── Plugins/
    └── GameDataSheet/
        └── GameDataSheet.uplugin
```

## Try it for the first time

This takes about two minutes. The plugin comes with example data, so you can try everything without touching your own.

1. Open the **Tools** menu and click **Game Data Sheet**. It's at the top.
2. Under **Examples to try**, click **DT_ExampleWeapons**. It's a table with 18 weapons.
3. Click a number in the **Damage** column, type a new one, and press <kbd>Enter</kbd>.
4. The cell turns yellow. That means it's changed, but not saved yet.
5. Press <kbd>Ctrl</kbd>+<kbd>Z</kbd> to undo it, or click **Save** to keep it.

![The Tools menu is opened, then Game Data Sheet, then the example weapons](docs/GameDataSheet/open-example.gif)

![A weapon's damage is changed, and its cell turns yellow](docs/GameDataSheet/edit-cell.gif)

That's how all of it works. The rest of this guide shows how to do more at once.

## Open your own data

There are two ways to open something.

### From the start page

**Tools → Game Data Sheet** lists everything in your project that makes a useful sheet. Click one to open it. To pick something else later, click **All sheets** in the top left.

![The start page, with Data Assets, Data Tables, Blueprints and examples](docs/GameDataSheet/start-page.png)

| Group | Each row is | What's listed |
| --- | --- | --- |
| Data Assets | One asset | Each kind of Data Asset in your project. |
| Data Tables | One row of the table | Each table. |
| Blueprints | One Blueprint | Each parent class. **Character Blueprints** opens every Blueprint made from Character. |
| Examples to try | | The plugin's own examples. |

Tick **All asset types** to list textures, sounds, materials and everything else too. It's a quick way to check the settings of all your textures, for example.

### From the Content Browser

Use this to edit only certain assets.

1. Select them in the Content Browser. Hold <kbd>Ctrl</kbd> or <kbd>Shift</kbd> to select several.
2. Right-click and choose **Edit in Game Data Sheet**.

![Two Data Tables are selected in the Content Browser and opened together](docs/GameDataSheet/content-browser.gif)

You can mix different kinds of assets. If a row doesn't have a setting, its cell is gray and can't be changed. Data Tables can only be mixed with other Data Tables.

## Find your way around

![The window with a sheet open](docs/GameDataSheet/window.png)

| Part | What it does |
| --- | --- |
| All sheets | Goes back to the start page. Unsaved changes stay in the editor. |
| Filter | Shows only the rows you want. See [Find things](/docs/md/GameDataSheet---GameDataSheet---Docs?section=Find%20things). |
| Columns | Chooses which settings you see. |
| Change selected | Does the same thing to every selected cell, such as raising prices by 10%. |
| Row | Adds a row. It's there when one Data Table is open. |
| Excel | Exports the sheet and imports changes. |
| Saved sheets | Remembers your columns, filter and sorting under a name. |
| Save | Saves every file you changed. The number is how many there are. |

Hover over a cell to read a long value in full, or over a column's name to see what the setting does.

The line at the bottom counts your rows. Select some numbers and it shows their sum and average too:

![Prices are selected, and the bottom line shows how many, their sum and their average](docs/GameDataSheet/sum.gif)

## Edit a cell

Click a cell and type, then press <kbd>Enter</kbd>. Press <kbd>Esc</kbd> to leave it as it was. To change part of a value, double-click the cell or press <kbd>F2</kbd>.

| Kind of setting | How to change it |
| --- | --- |
| Number or text | Type it. Use a point for decimals, as in `1.5`. |
| Checkbox | Click it, or press <kbd>Space</kbd>. With several cells selected, <kbd>Space</kbd> changes them all. |
| Choice, such as a rarity | Double-click it and pick from the list. |
| Color | Double-click it to pick one, or copy a code such as `#FF8800` and paste it. |
| Another asset, such as a mesh | Type its name, or double-click it. |
| List, or a setting with several parts | Double-click it. It opens in a window with Unreal's usual controls. |

![A rarity is picked from a list, a checkbox is ticked, and a color code is pasted](docs/GameDataSheet/kinds.gif)

### If a value doesn't fit

You're told why, and the cell stays as it was. It's never quietly turned into zero or left empty.

![Typing a word into a price is refused, with the message This isn't a number](docs/GameDataSheet/refuse.gif)

## Change many cells at once

Drag across cells to select them, or click one and <kbd>Shift</kbd>-click another. To select a whole column, right-click its heading and choose **Select the whole column**.

### Type once for all of them

Select the cells, type the value, and press <kbd>Ctrl</kbd>+<kbd>Enter</kbd>.

![Five prices are selected and all set to 99](docs/GameDataSheet/type-for-all.gif)

### Fill down

Select a cell and the ones below it, then press <kbd>Ctrl</kbd>+<kbd>D</kbd>. The top value is copied to the rest.

![The top rarity is copied to the cells below it](docs/GameDataSheet/fill-down.gif)

### Paste from Excel or Google Sheets

Copy a block of cells there, click the cell where it should start, and press <kbd>Ctrl</kbd>+<kbd>V</kbd>. Copying works the other way too.

![A block of six numbers is pasted into two columns](docs/GameDataSheet/paste.gif)

- If you copy one value and select many cells, it goes into all of them.
- If the block is too big to fit from where you started, nothing is pasted.
- If some of the values don't fit, you see which ones and why before anything changes:

![A window lists one price that can't be used, and offers to make the other two changes](docs/GameDataSheet/paste-problem.png)

### Do the same sum on every cell

1. Select the cells.
2. Click **Change selected** and pick what to do.
3. Type the number, and click **Show result**. Nothing has changed yet.
4. Look over the list. Untick anything you don't want, then click **Make changes**.

![Every price is selected and raised by 10 percent, after a look at the results](docs/GameDataSheet/change-selected.gif)

| Choice | Example | Result |
| --- | --- | --- |
| Set to | 5 | Every cell becomes 5. |
| Add | -5 | 20 becomes 15. |
| Multiply by | 2 | 20 becomes 40. |
| Raise by percent | 10 | 200 becomes 220. Use -10 to lower it. |
| Round to the nearest | 5 | 63 becomes 65. |
| Raise to at least | 10 | 4 becomes 10, and 25 stays. |
| Lower to at most | 100 | 250 becomes 100, and 25 stays. |
| Put text in front | Old | Sword becomes OldSword. Add a space after the word if you want one. |
| Put text at the end | s | Sword becomes Swords. |
| Find and replace text | Sword, Blade | Rusty Sword becomes Rusty Blade. |

Settings that only hold whole numbers are rounded, so 15 raised by 10% becomes 17.

### Find and replace

Choose **Find and replace text** under **Change selected**. If you have only one cell selected, it looks in every cell that's shown. Capital letters matter.

![Sword is replaced with Blade in every name](docs/GameDataSheet/find-replace.gif)

## Find things

Type in the filter box to see only rows with that text in them. Press <kbd>Ctrl</kbd>+<kbd>F</kbd> to jump to it.

You can also use a column's name to be exact:

| You type | You see |
| --- | --- |
| `sword` | Rows with "sword" in any column that's shown. |
| `Damage > 30` | Damage above 30. `<`, `>=` and `<=` work too. |
| `Rarity = Rare` | Only Rare. |
| `Rarity != Common` | Everything except Common. |
| `Display Name : axe` | Names with "axe" in them. |
| `Damage > 30 AND Two Handed = true` | Both at once. Write **AND** in capitals. |

![The filter shows only two-handed weapons with more than 30 damage](docs/GameDataSheet/filter.gif)

For a quick filter, right-click a cell and choose **Show only**.

### Sort

Click a column's heading to sort by it, and again to turn the order around. A third click goes back to the normal order, and so does **Stop sorting** when you right-click a heading.

![Weapons are sorted by price, lowest first and then highest first](docs/GameDataSheet/sort.gif)

Sorting only changes what you see. The order of rows in your Data Table stays the same.

## Choose your columns

When you open a sheet, it shows the settings your game adds and leaves out Unreal's own. Click **Columns** to show or hide any of them.

![The Columns list, where Weight is hidden and shown again](docs/GameDataSheet/columns.gif)

A column you hide and show again moves to the end. **Suggested** goes back to the columns you started with. To move, fit or hide a column, right-click its heading. To change its width, drag its right edge. Double-click the edge to fit it.

### Save a sheet for next time

Once you have the columns, filter and sorting you like, click **Saved sheets**, type a name and press <kbd>Enter</kbd>. Open it again from the same menu, or from the start page.

![A filtered sheet is saved as Expensive weapons and opened again from the start page](docs/GameDataSheet/saved-sheets.gif)

This saves how the sheet looks. Your data is saved separately, with **Save**.

Saved sheets are small files in your project's `Config/GameDataSheets` folder, so your team gets them too if you share the project. To delete one, delete its file.

## Edit Blueprints

A Blueprint's row shows its default values, the ones you'd see under **Class Defaults**.

![Six enemy Blueprints with their health, damage, speed and gold](docs/GameDataSheet/blueprints.png)

You can edit settings of its components too, such as a character's walking speed. Click **Columns** and search for the component or the setting. This adds **Cast Shadow** of the example enemies' **Body**:

![Cast Shadow of the Body is found in the Columns list and added to the sheet](docs/GameDataSheet/components.gif)

If you change a parent Blueprint, its children change too, as usual in Unreal. A child that has its own value keeps it.

You can't change Blueprints while your game is playing in the editor. Press **Stop** first.

## Add, copy, rename and delete

Right-click a row's name to see what you can do with it.

![The menu for a row, with Open in its own editor, Rename, Duplicate and Delete](docs/GameDataSheet/row-menu.png)

| To do this | In a Data Table | With assets and Blueprints |
| --- | --- | --- |
| Add | Click **Row** in the toolbar. | Duplicate one. |
| Duplicate | Right-click, **Duplicate** | Right-click, **Duplicate** |
| Rename | Select the name and press <kbd>F2</kbd>. | The same. It asks first, because this can't be undone. |
| Delete | Right-click, **Delete** | Right-click, **Delete**. Unreal shows its usual delete window, and this can't be undone. |

![A row is duplicated and renamed](docs/GameDataSheet/duplicate-rename.gif)

If you rename a row in a Data Table, change it anywhere your game looks it up by name too. Unreal doesn't do that for you.

## Work in Excel or Google Sheets

Pasting is quickest for small things. For bigger jobs, or to let someone work on the numbers without Unreal, use a file.

### 1. Export

Click **Excel → Export for Excel** and save the file. It contains the rows and columns you see, so filter first if you only want some of them.

It looks like this when you open it:

| Row ID (do not change) | Name | Display Name | Damage | Price |
| --- | --- | --- | --- | --- |
| /GameDataSheet/Examples/… | RustySword | Rusty Sword | 8 | 15 |
| /GameDataSheet/Examples/… | IronSword | Iron Sword | 14 | 60 |

### 2. Change it

Change any values you like. You can sort the rows or delete ones you don't need. Leave the first column and the top row as they are, because they tell the plugin where each value belongs.

Save it as a CSV file:

- **Excel:** choose **File → Save As** and pick **CSV UTF-8**. Plain **CSV** can lose letters such as é and ü.
- **Google Sheets:** choose **File → Download → Comma-separated values**.

### 3. Import

1. Open the same sheet in Unreal.
2. Click **Excel → Import changes** and pick your file.
3. You see every difference. Untick the ones you don't want, then click **Make changes**.

![The differences in a file are listed, one is unticked, and the rest are made](docs/GameDataSheet/import.gif)

Importing only changes values. It never adds, renames or deletes rows.

## Save, undo and put values back

Changes aren't in your files until you save them. Click **Save**, or press <kbd>Ctrl</kbd>+<kbd>S</kbd>. It saves everything you changed, in other sheets too.

- <kbd>Ctrl</kbd>+<kbd>Z</kbd> takes back the last thing you did. A whole paste, import or bulk change is one step.
- Hover over a yellow cell to see what it was before.
- **Review unsaved changes**, at the bottom right, lists everything you changed since the last save. Tick what you want to put back.

![Two of three unsaved changes are ticked and put back](docs/GameDataSheet/review.gif)

Two things can't be undone with <kbd>Ctrl</kbd>+<kbd>Z</kbd>: renaming an asset and deleting an asset. Both ask you first.

## Keyboard shortcuts

| Keys | What they do |
| --- | --- |
| Arrows, <kbd>Tab</kbd>, <kbd>Page Up</kbd>, <kbd>Page Down</kbd> | Move around |
| <kbd>Home</kbd>, <kbd>End</kbd> | Go to the first or last column |
| <kbd>Ctrl</kbd> + arrow | Go to the edge of the sheet |
| <kbd>Shift</kbd> + any of these except <kbd>Tab</kbd> | Select on the way |
| <kbd>Ctrl</kbd>+<kbd>A</kbd> | Select everything |
| <kbd>Enter</kbd> or <kbd>F2</kbd> | Edit the cell |
| <kbd>Ctrl</kbd>+<kbd>Enter</kbd> | While typing, put the value in every selected cell |
| <kbd>Esc</kbd> | Stop typing and keep the old value |
| <kbd>Esc</kbd> in the list of results | Cancel, and change nothing |
| <kbd>Space</kbd> | Tick or untick |
| <kbd>Delete</kbd> | Empty text, names and asset cells |
| <kbd>Ctrl</kbd>+<kbd>C</kbd>, <kbd>Ctrl</kbd>+<kbd>V</kbd> | Copy, paste |
| <kbd>Ctrl</kbd>+<kbd>D</kbd> | Fill down |
| <kbd>Ctrl</kbd>+<kbd>Z</kbd>, <kbd>Ctrl</kbd>+<kbd>Y</kbd> | Undo, redo |
| <kbd>Ctrl</kbd>+<kbd>F</kbd> | Go to the filter |
| <kbd>Ctrl</kbd>+<kbd>S</kbd> | Save |

## Good to know

- **Translated games:** when you edit text, it keeps its translation key where Unreal allows it. Text from a String Table can't be typed over by accident. Change it in the String Table, or double-click the cell to unlink it.
- **Composite Data Tables:** their rows come from other tables, so change them there.
- **Your finished game:** the plugin only runs in the editor. Its code and examples aren't included in your packaged game.

## Troubleshooting

### Game Data Sheet isn't in the Tools menu

The plugin is off in this project. Turn it on under **Edit → Plugins** and restart Unreal.

### The plugin isn't in the Plugins window

It's probably installed for a different Unreal version. In the launcher, click **Install to Engine** again and pick the version your project uses.

### My asset isn't on the start page

- Unreal may still be looking through your project. The page says so at the bottom, and fills in by itself.
- Tick **All asset types**.
- Or select it in the Content Browser, right-click, and choose **Edit in Game Data Sheet**. Levels can't be opened as a sheet.

### A setting I need isn't there

Click **Columns** and search for it. The settings of a Blueprint's components are in there too.

### A cell is gray

That row doesn't have the setting, so there's nothing to change.

### My filter shows nothing

Check that the column's name is spelled as it is in the heading. If it isn't, the plugin looks for what you typed as ordinary text. Clear the box to see everything again.

### My file won't export or import

If it's open in Excel, close it there and try again.

### Importing says some letters can't be read

Excel saved the file as plain **CSV**. Open it in Excel, save it again as **CSV UTF-8**, and import that file.

### Importing says the file has no Row ID column

The first column was deleted or renamed. Export the sheet again, and make your changes in that file.

### Unreal says the plugin was built with a different version

You copied the folder for another Unreal version. Delete `GameDataSheet` from your project's `Plugins` folder and copy the one that matches.

### Something else is wrong

[Contact support](/support) with your Unreal version, what you were editing, and what you expected.

## Supported versions

| What | Details |
| --- | --- |
| Unreal Engine | 5.0 to 5.9 |
| Editor | Windows 64-bit |
| Projects | Blueprint and C++ |
| Size | Tested with 10,000 rows. Changing all of them at once took about a second. |
