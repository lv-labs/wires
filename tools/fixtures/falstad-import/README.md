# Falstad saved-circuit fixtures

`legacy-rc-controls.txt` is a compact compatibility fixture with the numeric
voltage-source tag, two generations of slider records, initial capacitor state,
and an adaptive timestep header.

`xml-divider-controls.xml` follows the pinned CircuitJS XML serializer. It
includes a routed wire, a falling-edge trigger, a double-escaped annotation and
scope label, and sliders for a sine source and a resistor. Workspace tests encode
this exact file with the pinned upstream link compressor.

`shorted-source.txt` is intentionally invalid at solver preflight. It parses as
a document so it can test rejection before the current workspace is replaced.

`shared-slider.txt` and `shared-slider.xml` save a three-target divider control
with a stepped leader, a descending resistance range, and a logarithmic source
voltage range. One follower has its own step to verify that the leader's step
takes precedence.

The regression suite also reads `voltdivide.txt` and `cs-varicap.txt` verbatim
from the pinned upstream submodule as authentic legacy and XML samples.
