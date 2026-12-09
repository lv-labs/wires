# Hierarchical sheets in Wires

Hierarchical sheets let you organize a circuit into child sheets with named
pins. You can edit each sheet while the circuit runs.

## Choose a label

Open **Add → Labels** to place a **Local Label**, **Hierarchical Label**, or
**Global Label**. Press **L** to place a local label. Double-click the label to
set its net name or change its type.

- **Local labels** appear as plain text and connect matching names within the
  current sheet instance.
- **Hierarchical labels** also expose pins on the parent sheet symbol. Add or
  rename the label with the small pointed marker inside the child to update
  the parent symbol. Click the
  parent sheet's name in the breadcrumb to see the updated pins.
  Disconnect a wired or probed parent pin before removing its label.
- **Global labels** have a pointed outline around their text and connect to
  other global labels with the same name anywhere in the design. On each
  sheet, labels with the same name share a net even
  when their types differ.

The sheet breadcrumb shows each ancestor followed by the current sheet.
Click an ancestor's name to open it.

## Draw a hierarchical sheet

Choose **Add → New Hierarchical Sheet** and drag a rectangle on the schematic.
Double-click the blank sheet to open it. Add hierarchical labels inside it to
expose pins when you return to the parent. To rename a sheet, select its symbol
and press **E**, or right-click it and choose **Edit**. Enter the new name in
**Sheet properties**. Renaming a shared sheet updates its linked instances.

Select the sheet on the parent schematic to show its handles. Drag a square
corner handle to resize it. Drag a round pin handle to move it along an edge
or to a different edge. Dropping onto another pin's slot swaps the two
positions. Parent wires and probes stay attached to their original pins.
For instances of a shared model, direct layout edits update all of them.

## Change a sheet bus width

Open the child sheet and edit **Bus width** on the **Bus Input** or **Bus
Splitter** connected to the hierarchical label. The sheet pin and connected
Bus Inputs and Bus Splitters resize together, including in linked instances.
The existing low bits keep their order and connections.

Before shrinking a bus, disconnect wires and remove scope traces that use bits
you are removing. A connected Bus Input value must fit the new width. Wires
reports the connection or trace blocking the change. Other devices must support
the new width or be disconnected before editing.

## Open existing sheets

When opening a supported Falstad text or XML circuit, external subcircuit
terminals become hierarchical labels inside the child sheet. XML also carries
grouped terminals and instance logic voltage. Double-click the imported symbol
to open its child sheet.

Find bundled examples under **Circuits → Hierarchical Sheets**. The LM317 and
TL431 are available under **Add → Active Building Blocks**.

## Import a sheet

Choose **File → Import Sheet…** and select a Wires JSON file or paste the full
URL from **Save to link…**. Click the schematic to place an editable copy.
The imported circuit becomes the child sheet, including its nested sheets.
Its hierarchical labels become pins on the symbol. The copy travels with
the destination circuit when you save or share it.

## Keep a local sheet library

Open the sheet you want to reuse and choose **File → Save Sheet to Library…**.
Sheets saved from an existing instance retain its pin layout. Use **File →
Sheet Library…** to place another editable copy or remove a saved entry.
The library belongs to this browser profile. Edits and removals in the library
leave placed copies intact.

## Inspect an instance while the parent runs

Select an instance and choose **Inspect live**, or use the same command in its
context menu. Select a component or wire in the schematic, or use **Inspect
signal** to choose it from the list. The view shows net voltages and current
flowing into individual component terminals. Grouped terminals show the voltage
of each bit. To plot one bit, inspect the corresponding scalar line from a bus
splitter.

Open another instance from the live schematic or its readings panel. Use the
breadcrumbs to return to an ancestor sheet. The parent keeps running and its
scope keeps collecting samples as you move between sheets.

**Plot voltage**, **Plot current**, and **Plot net voltage** add traces to the
parent oscilloscope without clearing existing traces. Each saved trace follows
the instance you selected, including when other instances use the same model.
Wires reports unavailable trace targets after an edit and lets you remove those
traces from the scope.

## Edit an instance or shared model

Double-click an instance to open its child sheet. The editor shows live
readings from that instance. The parent
simulation keeps running as you navigate and edit, and its scope continues
collecting samples. Start, Stop, Reset and simulation settings control the
whole circuit from any sheet.

Edits are saved to the design immediately and use the same undo history as the
parent. Editing a shared sheet updates every linked instance. Copy and paste
work between the parent and child sheets in the same editor tab.

## Save and reuse

The model library is part of the circuit document. Saving and reopening the
circuit retains the models and their instances. Copying instances also copies
their model dependencies.
