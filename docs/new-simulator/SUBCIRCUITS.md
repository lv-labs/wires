# Hierarchical sheets and subcircuits in Wires

Subcircuits let you package part of a circuit behind named terminals, reuse it,
and edit the circuit inside an instance.

## Choose a label

Open **Add → Labels** to place a **Local Label**, **Hierarchical Label**, or
**Global Label**. Double-click the label to set its net name or change its type.

- **Local labels** connect matching names within the current sheet instance.
- **Hierarchical labels** also expose pins on the parent sheet symbol. Add or
  rename the label inside the child, then save the child to update the symbol.
  Disconnect a wired or probed parent pin before removing its label.
- **Global labels** connect to other global labels with the same name anywhere
  in the design. On each sheet, labels with the same name share a net even
  when their types differ.

The nested editor shows the sheet path and a **Back to parent sheet** button.

## Add an empty subcircuit

Choose **Add → Subcircuits → New Hierarchical Sheet…**, name it, and place
the sheet symbol. Double-click it to open the child sheet. You can start with
no pins and add hierarchical labels as you draw.

Choose **Add → Subcircuits → Subcircuit Instance**. Enter a name and the
terminals on the left and right, separated by commas, then choose **Place**.
To make it reusable without placing it yet, choose **Save model**. Saved models
appear by name under **Add → Subcircuits** and are stored with the circuit.

## Create a subcircuit from existing parts

Select the parts and wiring to include, then choose **File → Create
Subcircuit…**. With nothing selected, the whole sheet is used. Give the model a
name. Hierarchical labels become sheet pins. Their orientation suggests which
side of the symbol they use. For older circuits with no hierarchical labels,
legacy labeled nodes can still define pins unless **Internal node** is enabled.
Grouped connections and nested sheets are carried into the new model.

When opening a supported Falstad text or XML circuit, external subcircuit
terminals become hierarchical labels inside the child sheet. XML also carries
grouped terminals and instance logic voltage. Double-click the imported symbol
to open its child sheet.

The original circuit stays on the sheet. The new model is added to its
Subcircuits menu for placement.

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

Double-click an instance or choose **Edit subcircuit…** to open its editable
child sheet with a separate simulation. Edit the child sheet,
then choose **Apply subcircuit edits** to save the changes to that instance.
For a shared model, **Save shared model** updates every linked instance in one
undoable change. Choose **Apply to this instance only** to make that instance
independent before applying your edits.

Copy and paste work between the parent and editable child sheets in the same
editor tab. Apply the child sheet edits to save anything you pasted there.

When editing a shared instance, choose **Switch model…** to use another saved
model. Wires and probes stay connected when a terminal has the same name and
bit width in both models. If a connected terminal has no matching name and
width, Wires reports the mismatch and leaves the instance unchanged. Unwired
terminals do not need a match.

## Arrange the symbol pins

While editing a shared model, choose **Edit pin layout…**. Set the body rows and
columns, then choose a side and position for each terminal. Positions start at
1 on each side, with two grid units between adjacent positions. Pin order and
electrical connections are preserved when pins move. Use the marking menu for
a clock edge, inversion bubble or overbar, or
leave it to infer markings from labels such as `CLK:`, `INV:` and `/RESET`.
Clear **Show model name inside symbol** to hide its caption.

## Save and reuse

The model library is part of the circuit document. Saving and reopening the
circuit retains the models and their instances. Copying instances also copies
their model dependencies; undo restores model edits and switching.

**Instance logic voltage…** changes the
high level used by supported gates and logic chips in that instance and its
descendants during the parent simulation. Clear the field to use the model's
values.

**File → Import subcircuit models…** reads reusable definitions from Falstad
text or XML into the current circuit library. Imported models appear under
**Add → Subcircuits** along with the built-in LM317 and TL431 regulators.
