# Desky AppEngine

**Build native Windows desktop applications with XML, JSON and JavaScript.**

Desky is a desktop application framework developed by Carbonslate. It combines a native Windows rendering engine powered by WPF with the flexibility of Node.js, allowing developers to build desktop applications without writing C# or embedding a browser engine.

Desky renders native Windows controls directly, providing a desktop development experience without relying on HTML, CSS, Chromium or WebView2.

## Features

- Native Windows interface powered by WPF.
- Declarative XML layouts.
- Customizable JSON styling.
- JavaScript application logic powered by Node.js.
- Native Windows controls.
- Tabbed interfaces.
- Interactive sliders and dropdown menus.
- Radio buttons and grouped selections.
- Local image rendering.
- Data tables with dynamic content.
- Rounded corners and interactive visual states.
- Runtime component styling.
- Event-driven application architecture.
- Native application menu bar.
- Built-in Developer Tools.
- Visual component inspection and highlighting.
- Component property inspection.
- Engine communication monitoring.
- Built-in application error screens.
- Custom application icons.
- Full-screen mode.
- Command-line application launcher.
- Self-contained rendering engine.
- No Chromium or WebView2 dependency.
- No .NET SDK required for application developers.

## Installation

Install Desky globally using npm:

```bash
npm install -g desky-appengine
```

## Getting started

Create a new application directory:

```bash
mkdir my-app
cd my-app
```

A Desky application consists of three essential files:

```text
my-app/
├── app.xml
├── style.json
└── app.js
```

Additional assets can be stored inside the application directory:

```text
my-app/
├── app.xml
├── style.json
├── app.js
└── assets/
    ├── icon.ico
    └── logo.png
```

### 1. Define your interface

Create `app.xml`:

```xml
<Window title="My Desky App" width="600" height="400">
    <StackPanel id="container">
        <Text id="heading">Hello, Desky!</Text>
        <Button id="button">Click me</Button>
        <Text id="output">Ready.</Text>
    </StackPanel>
</Window>
```

### 2. Style your interface

Create `style.json`:

```json
{
  "Window": {
    "background": "#18181B"
  },
  "#container": {
    "margin": 24,
    "gap": 16
  },
  "Text": {
    "foreground": "#FFFFFF",
    "fontFamily": "Segoe UI",
    "fontSize": 16
  },
  "#heading": {
    "fontSize": 28,
    "fontWeight": "bold"
  },
  "Button": {
    "background": "#2563EB",
    "foreground": "#FFFFFF",
    "borderRadius": 8,
    "borderWidth": 0,
    "padding": 12,
    "cursor": "pointer",
    "hover": {
      "background": "#1D4ED8"
    },
    "pressed": {
      "background": "#1E40AF"
    }
  }
}
```

### 3. Add application logic

Create `app.js`:

```javascript
desky.get("button").on("click", () => {
  desky.get("output").setText("Hello from Desky!");
});
```

The `desky` API is automatically available when the application starts.

### 4. Launch your application

```bash
desky .
```

## Components

Desky provides native components rendered directly through WPF.

| Component   | Description                   |
| ----------- | ----------------------------- |
| Window      | Native application window     |
| StackPanel  | Horizontal or vertical layout |
| Text        | Text display                  |
| Button      | Interactive button            |
| TextBox     | Text input                    |
| CheckBox    | Boolean input                 |
| ProgressBar | Progress indicator            |
| Border      | Styled content container      |
| ScrollView  | Scrollable content container  |
| TabControl  | Tabbed interface container    |
| TabItem     | Individual tab                |
| Slider      | Numeric value input           |
| ComboBox    | Dropdown selection            |
| RadioButton | Grouped selection input       |
| Image       | Local image display           |
| DataGrid    | Tabular data display          |

### Window

Defines the main application window.

```xml
<Window
    title="My Application"
    width="800"
    height="600"
    icon="assets/icon.ico">
    <StackPanel>
        <Text>Hello, Desky!</Text>
    </StackPanel>
</Window>
```

Supported attributes:

- `title`
- `width`
- `height`
- `icon`

A Window contains one root component.

### StackPanel

Arranges components vertically or horizontally.

```xml
<StackPanel orientation="horizontal">
    <Button>First</Button>
    <Button>Second</Button>
    <Button>Third</Button>
</StackPanel>
```

The default orientation is vertical.

### Text

Displays text.

```xml
<Text id="message">Hello, World!</Text>
```

### Button

Creates an interactive button.

```xml
<Button id="submit">Submit</Button>
```

```javascript
desky.get("submit").on("click", () => {
  console.log("Submitted");
});
```

### TextBox

Creates a native text input.

```xml
<TextBox id="username"></TextBox>
```

```javascript
desky.get("username").on("change", (value) => {
  console.log(value);
});
```

### CheckBox

Creates a boolean input.

```xml
<CheckBox id="notifications" checked="true">
    Enable notifications
</CheckBox>
```

```javascript
desky.get("notifications").on("change", (checked) => {
  console.log(checked);
});
```

### ProgressBar

Displays numeric progress.

```xml
<ProgressBar id="progress" value="50"/>
```

```javascript
desky.get("progress").setValue(75);
```

### Border

Creates a styled container around a single component.

```xml
<Border id="card">
    <StackPanel>
        <Text>Card title</Text>
        <Text>Card content</Text>
    </StackPanel>
</Border>
```

```json
{
  "#card": {
    "background": "#F4F4F5",
    "borderColor": "#D4D4D8",
    "borderWidth": 1,
    "borderRadius": 12,
    "padding": 20
  }
}
```

### ScrollView

Creates a scrollable content area.

```xml
<ScrollView>
    <StackPanel>
        <Text>Scrollable content</Text>
    </StackPanel>
</ScrollView>
```

### TabControl

Creates a native tabbed interface.

```xml
<TabControl id="tabs" selectedIndex="0">
    <TabItem header="Home">
        <StackPanel>
            <Text>Home page</Text>
        </StackPanel>
    </TabItem>

    <TabItem header="Settings">
        <StackPanel>
            <Text>Application settings</Text>
        </StackPanel>
    </TabItem>
</TabControl>
```

Switch tabs programmatically:

```javascript
desky.get("tabs").setSelectedIndex(1);
```

Listen for tab changes:

```javascript
desky.get("tabs").on("change", (value) => {
  console.log(value.index);
  console.log(value.header);
});
```

### Slider

Creates an interactive numeric input.

```xml
<Slider
    id="volume"
    min="0"
    max="100"
    value="50"
    step="1"
    snap="true"
/>
```

Supported attributes:

- `min`
- `max`
- `value`
- `step`
- `snap`
- `orientation`

Listen for value changes:

```javascript
desky.get("volume").on("change", (value) => {
  console.log(value);
});
```

Set a value programmatically:

```javascript
desky.get("volume").setValue(80);
```

### ComboBox

Creates a native dropdown selection control.

```xml
<ComboBox id="language" selectedIndex="0">
    <Item>JavaScript</Item>
    <Item>Python</Item>
    <Item>C#</Item>
    <Item>C++</Item>
    <Item>Rust</Item>
</ComboBox>
```

Listen for selection changes:

```javascript
desky.get("language").on("change", (value) => {
  console.log(value.index);
  console.log(value.text);
});
```

Replace available items:

```javascript
desky.get("language").setItems(["JavaScript", "Python", "C#"]);
```

Select an item:

```javascript
desky.get("language").setSelectedIndex(2);
```

Selection indices start at zero. An index of `-1` clears the selection.

### RadioButton

Creates a selection control that can belong to a group.

```xml
<StackPanel>
    <RadioButton
        id="light"
        group="theme"
        checked="true">
        Light
    </RadioButton>

    <RadioButton
        id="dark"
        group="theme">
        Dark
    </RadioButton>
</StackPanel>
```

Radio buttons sharing a group allow mutually exclusive selections.

```javascript
desky.get("dark").on("change", (checked) => {
  if (checked) {
    console.log("Dark theme selected");
  }
});
```

### Image

Displays a local image.

```xml
<Image
    id="logo"
    source="assets/logo.png"
    stretch="Uniform"
/>
```

Supported stretch modes:

| Mode          | Description                                 |
| ------------- | ------------------------------------------- |
| None          | Preserve original image dimensions          |
| Fill          | Fill the available area                     |
| Uniform       | Preserve aspect ratio                       |
| UniformToFill | Fill the area while preserving aspect ratio |

Image paths are resolved relative to the application directory.

Update an image dynamically:

```javascript
desky.get("logo").setSource("assets/new-logo.png");
```

Remote image URLs are not currently supported.

### DataGrid

Displays structured data in a native table.

```xml
<DataGrid id="projects" readOnly="true"/>
```

Populate the table using JavaScript:

```javascript
desky.get("projects").setRows([
  {
    Name: "Desky",
    Language: "C#",
    Type: "Application engine",
  },
  {
    Name: "Example App",
    Language: "JavaScript",
    Type: "Desktop application",
  },
  {
    Name: "Component Showcase",
    Language: "XML",
    Type: "Demo application",
  },
]);
```

Columns are generated automatically from object properties.

Listen for row selection:

```javascript
desky.get("projects").on("change", (index) => {
  console.log("Selected row:", index);
});
```

DataGrid values are currently represented as strings.

## Styling

Desky uses JSON stylesheets with component selectors and ID selectors.

### Component selectors

Apply styles to all components of a particular type.

```json
{
  "Button": {
    "background": "#2563EB",
    "foreground": "#FFFFFF",
    "borderRadius": 8
  }
}
```

### ID selectors

Apply styles to a specific component.

```json
{
  "#submitButton": {
    "background": "#16A34A"
  }
}
```

ID styles override component styles when both define the same property.

### Supported styling properties

| Property                   | Description                         |
| -------------------------- | ----------------------------------- |
| background                 | Background color                    |
| foreground                 | Foreground or text color            |
| borderRadius               | Corner radius                       |
| borderColor                | Border color                        |
| borderWidth                | Border thickness                    |
| width                      | Component width                     |
| height                     | Component height                    |
| minWidth                   | Minimum width                       |
| minHeight                  | Minimum height                      |
| maxWidth                   | Maximum width                       |
| maxHeight                  | Maximum height                      |
| padding                    | Internal spacing                    |
| margin                     | External spacing                    |
| gap                        | Spacing between StackPanel children |
| opacity                    | Component transparency              |
| fontSize                   | Font size                           |
| fontFamily                 | Font family                         |
| fontWeight                 | Font weight                         |
| cursor                     | Mouse cursor                        |
| horizontalAlignment        | Horizontal positioning              |
| verticalAlignment          | Vertical positioning                |
| horizontalContentAlignment | Horizontal content positioning      |
| verticalContentAlignment   | Vertical content positioning        |
| textAlignment              | Text alignment                      |
| visible                    | Component visibility                |
| enabled                    | Component interaction state         |

Property availability depends on the component.

### Automatic sizing

Use `"auto"` to allow a component to determine its size automatically.

```json
{
  "Button": {
    "width": "auto",
    "height": 40
  }
}
```

### Spacing

Padding and margin accept numeric values or arrays.

```json
{
  "#container": {
    "margin": 24,
    "padding": [12, 20]
  }
}
```

Supported formats:

| Format          | Order                    |
| --------------- | ------------------------ |
| 12              | All sides                |
| [12]            | All sides                |
| [12, 20]        | Vertical, horizontal     |
| [12, 20, 16]    | Top, horizontal, bottom  |
| [12, 20, 16, 8] | Top, right, bottom, left |

### Font weights

Supported font weight values include:

- `thin`
- `light`
- `normal`
- `regular`
- `medium`
- `semibold`
- `bold`
- `extrabold`
- `black`

### Cursors

Supported cursor values include:

- `default`
- `pointer`
- `text`
- `wait`
- `crosshair`
- `move`
- `not-allowed`
- `resize-horizontal`
- `resize-vertical`
- `none`

### Visual states

Supported controls can respond to interaction through visual state styles.

```json
{
  "Button": {
    "background": "#2563EB",
    "foreground": "#FFFFFF",
    "borderRadius": 8,

    "hover": {
      "background": "#1D4ED8"
    },

    "pressed": {
      "background": "#1E40AF"
    },

    "disabled": {
      "opacity": 0.5
    }
  },

  "TextBox": {
    "background": "#FFFFFF",
    "borderColor": "#D4D4D8",
    "borderWidth": 1,
    "borderRadius": 6,

    "focus": {
      "borderColor": "#2563EB"
    }
  }
}
```

| State    | Supported controls |
| -------- | ------------------ |
| hover    | Button, TextBox    |
| pressed  | Button             |
| focus    | TextBox            |
| disabled | Button, TextBox    |

Visual state properties include background, foreground, border color, border width, border radius and opacity.

## JavaScript API

The Desky JavaScript API allows developers to interact with native components and manage application behavior.

### Access a component

```javascript
const button = desky.get("button");
```

Components must have an ID to be accessed through JavaScript.

### Listen for events

```javascript
button.on("click", () => {
  console.log("Button clicked");
});
```

### Remove an event listener

```javascript
function handleClick() {
  console.log("Clicked");
}

button.on("click", handleClick);

button.off("click", handleClick);
```

### Update text

```javascript
desky.get("output").setText("Updated text");
```

### Update styles

```javascript
button.setStyle({
  background: "#16A34A",
  borderRadius: 12,
});
```

Runtime styles are merged with existing component styles.

### Change visibility

```javascript
button.setVisible(false);
```

### Enable or disable a component

```javascript
button.setEnabled(false);
```

### Update numeric values

```javascript
desky.get("progress").setValue(75);
desky.get("volume").setValue(50);
```

### Update boolean values

```javascript
desky.get("notifications").setValue(true);
desky.get("dark").setValue(true);
```

### Update dropdown items

```javascript
desky.get("language").setItems(["JavaScript", "Python", "C#"]);
```

### Update selection

```javascript
desky.get("language").setSelectedIndex(1);
desky.get("tabs").setSelectedIndex(0);
```

### Update an image

```javascript
desky.get("logo").setSource("assets/logo.png");
```

### Update table rows

```javascript
desky.get("projects").setRows([
  { Name: "Desky", Status: "Development" },
  { Name: "Example", Status: "Ready" },
]);
```

### Method chaining

Component methods return the component interface, allowing multiple operations to be chained together.

```javascript
desky.get("button").setText("Continue").setEnabled(true).setStyle({
  background: "#16A34A",
});
```

### API reference

| Method                  | Description                      |
| ----------------------- | -------------------------------- |
| desky.get(id)           | Access a component               |
| on(event, callback)     | Register an event listener       |
| off(event, callback)    | Remove an event listener         |
| setText(value)          | Update component text            |
| setStyle(value)         | Merge runtime styles             |
| setVisible(value)       | Change visibility                |
| setEnabled(value)       | Change enabled state             |
| setValue(value)         | Update numeric or boolean values |
| setItems(items)         | Replace ComboBox items           |
| setSelectedIndex(index) | Change selection                 |
| setSource(source)       | Change an image source           |
| setRows(rows)           | Replace DataGrid rows            |

### Component events

| Component   | Event  | Value                              |
| ----------- | ------ | ---------------------------------- |
| Button      | click  | None                               |
| TextBox     | change | String                             |
| CheckBox    | change | Boolean                            |
| RadioButton | change | Boolean                            |
| Slider      | change | Number                             |
| ComboBox    | change | Object containing index and text   |
| TabControl  | change | Object containing index and header |
| DataGrid    | change | Selected row index                 |

Programmatic value changes may also trigger change events.

## Window management

### Change the window title

```javascript
desky.window.setTitle("My Application");
```

### Close the application window

```javascript
desky.window.close();
```

The native application menu also provides window management actions.

## Native application menu

Desky applications automatically include a native Windows menu bar.

The menu is rendered using WPF rather than a browser-based interface.

### File

- Exit

### Edit

- Undo
- Redo
- Cut
- Copy
- Paste
- Select All

Editing commands depend on the currently focused component.

### View

- Reload
- Toggle Developer Tools
- Toggle Full Screen

### Window

- Minimize
- Close

### Keyboard shortcuts

| Shortcut     | Action                     |
| ------------ | -------------------------- |
| Ctrl+R       | Request application reload |
| Ctrl+Shift+I | Toggle Developer Tools     |
| F11          | Toggle full-screen mode    |

The engine supports custom menu definitions internally. The public JavaScript menu API and complete application reload handling are still under development.

## Developer Tools

Desky includes its own native Developer Tools.

Unlike browser-based developer tools, Desky Developer Tools inspect native WPF components rather than HTML elements.

Open Developer Tools using:

```text
Ctrl + Shift + I
```

Alternatively, select:

```text
View > Toggle Developer Tools
```

### Elements

Inspect the application's native component hierarchy.

The Elements inspector provides:

- Component hierarchy.
- Component names.
- Component IDs.
- Native WPF types.
- Actual component dimensions.
- Margins and alignment.
- Visibility and enabled state.
- Opacity.
- Background and foreground properties.
- Applied JSON styles.
- Component highlighting.
- Interactive component selection.
- Property refreshing.

### Select element

Use the Select element button to inspect a component directly from the application window.

Hover over components to highlight them, then click a component to select it in the inspector.

Press Escape to cancel selection.

### Console

Displays console messages received by the engine.

Automatic forwarding of Node.js console output is still under development.

### Styles

Displays the application's original JSON stylesheet.

### Events

Displays communication between the Node.js runtime and the native rendering engine.

This includes:

- Incoming commands.
- Outgoing messages.
- Component events.
- Application lifecycle messages.
- Runtime errors sent by the engine.

Developer Tools operate independently of Chromium and do not require a browser debugging engine.

## Error handling

Desky includes a built-in native application error screen.

When the rendering engine encounters a startup error, it can display diagnostic information directly inside the application window.

The error screen includes:

- Error description.
- Desky error code.
- Relevant file information when available.
- Troubleshooting guidance.
- Copy error button.

### Error codes

| Error code                | Description                     |
| ------------------------- | ------------------------------- |
| DESKY_FILE_NOT_FOUND      | Required file is missing        |
| DESKY_DIRECTORY_NOT_FOUND | Required directory is missing   |
| DESKY_INVALID_XML         | Invalid XML syntax              |
| DESKY_INVALID_JSON        | Invalid JSON syntax             |
| DESKY_INVALID_STYLE       | Invalid stylesheet structure    |
| DESKY_EMPTY_APPLICATION   | No root component was found     |
| DESKY_ACCESS_DENIED       | File or directory access denied |
| DESKY_IO_ERROR            | File input/output error         |
| DESKY_RUNTIME_ERROR       | General engine error            |

The command-line launcher may report missing required application files before the native engine starts.

## Custom application icons

Set a custom window icon using the `icon` attribute:

```xml
<Window
    title="My Application"
    width="800"
    height="600"
    icon="assets/icon.ico">

    <StackPanel>
        <Text>Hello, Desky!</Text>
    </StackPanel>

</Window>
```

The icon path is relative to the application directory.

## Command-line interface

### Launch the current directory

```bash
desky .
```

### Launch a specific application directory

```bash
desky ./my-app
```

### Install Desky

```bash
npm install -g desky-appengine
```

### Update Desky

```bash
npm update -g desky-appengine
```

### Uninstall Desky

```bash
npm uninstall -g desky-appengine
```

## Architecture

Desky separates application logic from native interface rendering.

```text
Application
    |
    +-- app.xml
    |   Interface structure
    |
    +-- style.json
    |   Visual appearance
    |
    +-- app.js
        Application logic
            |
      Node.js Runtime
            |
      JSON Communication
        stdin / stdout
            |
      Desky AppEngine
          C# / WPF
            |
      Native Windows UI
```

### XML

Defines the application's component hierarchy and layout.

### JSON

Defines component appearance, spacing, typography and visual states.

### JavaScript

Handles application behavior, events and dynamic interface updates.

### Node.js runtime

Executes application JavaScript and communicates with the rendering engine.

### Desky engine

Parses XML layouts, applies JSON styles and renders native WPF components.

Unlike browser-based desktop frameworks, Desky renders native Windows controls instead of HTML elements.

## Project structure

The Desky framework separates its rendering engine from its JavaScript runtime.

```text
desky-appengine/
├── Engine/
│   ├── Engine.csproj
│   ├── MainWindow.xaml
│   └── MainWindow.xaml.cs
├── runtime/
│   ├── index.js
│   └── api.js
├── bin/
│   └── win-x64/
│       └── Engine.exe
├── example/
├── package.json
├── .npmignore
└── README.md
```

The C# source is used for engine development. Published npm packages use the compiled rendering engine.

## Engine development

Desky supports separate development and production execution modes.

### Development mode

When the engine source project is available, Desky can launch the engine directly using the .NET SDK.

This allows engine developers to modify C# code without manually publishing a new executable after every change.

### Production mode

Published npm packages launch the compiled engine:

```text
bin/win-x64/Engine.exe
```

Application developers do not need the .NET SDK.

### Build the engine

From the Desky repository root:

```bash
dotnet build Engine/Engine.csproj
```

### Publish the engine

```bash
dotnet publish Engine/Engine.csproj -c Release -r win-x64 --self-contained true -p:PublishSingleFile=true -o bin/win-x64
```

### Inspect the npm package

```bash
npm pack --dry-run
```

### Publish the npm package

```bash
npm publish
```

Publishing requires an authorized npm account.

## System requirements

### Application developers

- Windows 10 or Windows 11, subject to .NET compatibility.
- x64 processor architecture.
- Node.js.
- npm.

The Desky engine is distributed as a self-contained executable with its required .NET runtime dependencies.

### Engine developers

- Windows.
- Node.js and npm.
- A compatible .NET SDK.
- C# development environment.
- WPF development support.

## Project status

Desky is currently in early development.

Features, APIs, components and styling properties may change between releases.

Newly implemented components may require additional testing before being considered stable.

The project aims to provide a lightweight, native and flexible desktop application development experience without requiring developers to write C# or embed a browser engine.

## License

MIT License.

---

**Desky — Native desktop development, simplified.**

Developed by Carbonslate.
