'use strict';
// Portable computation module: no DOM, renderer, storage or worker construction.
(() => {
  const registry=globalThis.CircuitCoreModules ||= {};
  // BEGIN GENERATED SYMBOL CATALOG
  const outputSpecs = {
    "variableVoltage": {
      "name": "Variable voltage",
      "prefix": "V",
      "drawingScale": 1,
      "pins": {
        "p": [
          0,
          0
        ]
      },
      "type": "172",
      "fields": {
        "minVoltage": {
          "label": "Minimum voltage (left) · V",
          "type": "number",
          "default": 0
        },
        "maxVoltage": {
          "label": "Maximum voltage (right) · V",
          "type": "number",
          "default": 5
        },
        "voltage": {
          "label": "Voltage · V",
          "type": "number",
          "default": 2.5
        },
        "label": {
          "label": "Slider label",
          "type": "string",
          "maxLength": 80,
          "default": "Voltage"
        }
      },
      "parameters": {
        "minVoltage": 0,
        "maxVoltage": 5,
        "voltage": 2.5,
        "label": "Voltage"
      },
      "sign": -1
    },
    "lamp": {
      "name": "Lamp",
      "prefix": "LP",
      "drawingScale": 1,
      "pins": {
        "a": [
          -100,
          0
        ],
        "b": [
          100,
          0
        ]
      },
      "type": "181",
      "fields": {
        "nominalPower": {
          "label": "Nominal power · W",
          "type": "number",
          "exclusiveMin": 0,
          "default": 100
        },
        "nominalVoltage": {
          "label": "Nominal voltage · V",
          "type": "number",
          "exclusiveMin": 0,
          "default": 120
        },
        "warmTime": {
          "label": "Warm-up time · s",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.4
        },
        "coolTime": {
          "label": "Cool-down time · s",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.4
        },
        "initialTemperature": {
          "label": "Initial temperature · K",
          "type": "number",
          "min": 293,
          "max": 5000,
          "default": 300
        }
      },
      "parameters": {
        "nominalPower": 100,
        "nominalVoltage": 120,
        "warmTime": 0.4,
        "coolTime": 0.4,
        "initialTemperature": 300
      },
      "sign": 1
    },
    "text": {
      "name": "Text",
      "prefix": "TXT",
      "drawingScale": 1,
      "pins": {},
      "type": "x",
      "fields": {
        "text": {
          "label": "Text",
          "type": "string",
          "maxLength": 4096,
          "default": "Text"
        },
        "drawBar": {
          "label": "Draw bar on top",
          "type": "boolean",
          "optional": true,
          "default": false
        },
        "size": {
          "label": "Font size",
          "type": "number",
          "min": 8,
          "max": 300,
          "default": 56.25
        }
      },
      "parameters": {
        "text": "Text",
        "size": 56.25,
        "drawBar": false
      },
      "sign": null
    },
    "box": {
      "name": "Box",
      "prefix": "BOX",
      "drawingScale": 1,
      "pins": {},
      "type": "b",
      "fields": {
        "width": {
          "label": "Width · canvas units",
          "type": "number",
          "min": 16,
          "max": 2048,
          "default": 400
        },
        "height": {
          "label": "Height · canvas units",
          "type": "number",
          "min": 16,
          "max": 2048,
          "default": 300
        }
      },
      "parameters": {
        "width": 400,
        "height": 300
      },
      "sign": null
    },
    "line": {
      "name": "Line",
      "prefix": "LINE",
      "drawingScale": 1,
      "pins": {},
      "type": "423",
      "fields": {
        "width": {
          "label": "Width · canvas units",
          "type": "number",
          "min": 16,
          "max": 2048,
          "default": 400
        },
        "height": {
          "label": "Height · canvas units",
          "type": "number",
          "min": 0,
          "max": 2048,
          "default": 0
        }
      },
      "parameters": {
        "width": 400,
        "height": 0
      },
      "sign": null
    },
    "labeledNode": {
      "name": "Labeled node",
      "prefix": "NET",
      "drawingScale": 3.125,
      "pins": {
        "in": [
          -150,
          0
        ]
      },
      "type": "207",
      "fields": {
        "name": {
          "label": "Net name",
          "type": "string",
          "maxLength": 80,
          "default": "NET"
        },
        "boxStyle": {
          "label": "Box style",
          "type": "string",
          "maxLength": 6,
          "choices": [
            "solid",
            "dashed",
            "none"
          ],
          "optional": true,
          "default": "none"
        },
        "internal": {
          "label": "Internal node",
          "type": "boolean",
          "optional": true,
          "default": false
        },
        "scope": {
          "label": "Label type",
          "type": "string",
          "maxLength": 12,
          "choices": [
            "legacy",
            "local",
            "hierarchical",
            "global"
          ],
          "optional": true,
          "default": "legacy"
        }
      },
      "parameters": {
        "name": "NET",
        "boxStyle": "none",
        "internal": false,
        "scope": "legacy"
      },
      "sign": null
    },
    "voltmeter": {
      "name": "Voltmeter / scope probe",
      "prefix": "VM",
      "drawingScale": 1,
      "pins": {
        "a": [
          -100,
          0
        ],
        "b": [
          100,
          0
        ]
      },
      "type": "p",
      "fields": {
        "mode": {
          "label": "Reading (0 V, 1 RMS, 2 max, 3 min, 4 peak-to-peak, 5 binary)",
          "type": "number",
          "min": 0,
          "max": 5,
          "integer": true,
          "default": 0
        },
        "resistance": {
          "label": "Input resistance · Ω (0 = ideal)",
          "type": "number",
          "min": 0,
          "default": 10000000
        },
        "scale": {
          "label": "Scale",
          "type": "number",
          "min": 0,
          "max": 3,
          "integer": true,
          "optional": true,
          "default": 0
        },
        "showVoltage": {
          "label": "Show value on sheet",
          "type": "boolean",
          "optional": true,
          "default": true
        },
        "circleSymbol": {
          "label": "Circular symbol",
          "type": "boolean",
          "optional": true,
          "default": true
        }
      },
      "parameters": {
        "mode": 0,
        "resistance": 10000000,
        "scale": 0,
        "showVoltage": true,
        "circleSymbol": true
      },
      "sign": 1
    },
    "ohmmeter": {
      "name": "Ohmmeter",
      "prefix": "OM",
      "drawingScale": 1,
      "pins": {
        "a": [
          -100,
          0
        ],
        "b": [
          100,
          0
        ]
      },
      "type": "216",
      "fields": {
        "current": {
          "label": "Test current a → b · A",
          "type": "number",
          "min": 0,
          "max": 1,
          "default": 0.01
        },
        "maxVoltage": {
          "label": "Compliance voltage · V (0 = ideal)",
          "type": "number",
          "min": 0,
          "default": 0
        }
      },
      "parameters": {
        "current": 0.01,
        "maxVoltage": 0
      },
      "sign": 1
    },
    "ammeter": {
      "name": "Ammeter",
      "prefix": "AM",
      "drawingScale": 1,
      "pins": {
        "a": [
          -100,
          0
        ],
        "b": [
          100,
          0
        ]
      },
      "type": "370",
      "fields": {
        "mode": {
          "label": "Reading (0 instantaneous, 1 RMS)",
          "type": "number",
          "min": 0,
          "max": 1,
          "integer": true,
          "default": 0
        },
        "scale": {
          "label": "Scale",
          "type": "number",
          "min": 0,
          "max": 3,
          "integer": true,
          "optional": true,
          "default": 0
        },
        "circleSymbol": {
          "label": "Circular symbol",
          "type": "boolean",
          "optional": true,
          "default": true
        }
      },
      "parameters": {
        "mode": 0,
        "scale": 0,
        "circleSymbol": true
      },
      "sign": 1
    },
    "wattmeter": {
      "name": "Wattmeter",
      "prefix": "WM",
      "drawingScale": 1,
      "pins": {
        "returnIn": [
          -100,
          50
        ],
        "returnOut": [
          100,
          50
        ],
        "currentIn": [
          -100,
          -50
        ],
        "currentOut": [
          100,
          -50
        ]
      },
      "type": "420",
      "fields": {
        "mode": {
          "label": "Reading (0 instantaneous, 1 average)",
          "type": "number",
          "min": 0,
          "max": 1,
          "integer": true,
          "default": 0
        }
      },
      "parameters": {
        "mode": 0
      },
      "sign": null
    },
    "testPoint": {
      "name": "Test point",
      "prefix": "TP",
      "drawingScale": 1,
      "pins": {
        "in": [
          0,
          0
        ]
      },
      "type": "368",
      "fields": {
        "mode": {
          "label": "Reading (0 V, 1 RMS, 2 max, 3 min, 4 peak-to-peak, 5 binary)",
          "type": "number",
          "min": 0,
          "max": 5,
          "integer": true,
          "default": 0
        },
        "label": {
          "label": "Label",
          "type": "string",
          "maxLength": 80,
          "default": "TP"
        }
      },
      "parameters": {
        "mode": 0,
        "label": "TP"
      },
      "sign": null
    },
    "decimalDisplay": {
      "name": "Decimal display",
      "prefix": "DISP",
      "drawingScale": 1,
      "pins": {
        "I0": [
          -150,
          150
        ],
        "I1": [
          -150,
          50
        ],
        "I2": [
          -150,
          -50
        ],
        "I3": [
          -150,
          -150
        ]
      },
      "type": "419",
      "fields": {
        "mode": {
          "label": "Base (0 decimal, 1 hex, 2 octal)",
          "type": "number",
          "min": 0,
          "max": 2,
          "integer": true,
          "default": 0
        },
        "bitCount": {
          "label": "Bits · 1 to 16",
          "type": "number",
          "min": 1,
          "max": 16,
          "integer": true,
          "optional": true,
          "default": 4
        },
        "highVoltage": {
          "label": "Logic high voltage · V",
          "type": "number",
          "exclusiveMin": 0,
          "optional": true,
          "default": 5
        },
        "lsbFirst": {
          "label": "Least significant bit first",
          "type": "boolean",
          "optional": true,
          "default": false
        }
      },
      "parameters": {
        "mode": 0,
        "bitCount": 4,
        "highVoltage": 5,
        "lsbFirst": false
      },
      "sign": null
    },
    "instructionDisplay": {
      "name": "Instruction display",
      "prefix": "INS",
      "drawingScale": 1,
      "pins": {
        "I0": [
          -150,
          150
        ],
        "I1": [
          -150,
          50
        ],
        "I2": [
          -150,
          -50
        ],
        "I3": [
          -150,
          -150
        ]
      },
      "type": "instruction",
      "fields": {
        "busMode": {
          "label": "Grouped bus input",
          "type": "boolean",
          "optional": true,
          "default": false
        },
        "bitCount": {
          "label": "Bits · 1 to 16",
          "type": "number",
          "min": 1,
          "max": 16,
          "integer": true,
          "optional": true,
          "default": 4
        },
        "threshold": {
          "label": "Logic threshold · V",
          "type": "number",
          "default": 2.5
        },
        "lookup": {
          "label": "Lookup table (one value or range = text per line)",
          "type": "string",
          "maxLength": 4096,
          "default": "0=NOP\n1=LOAD\n2-15=OP {a}"
        }
      },
      "parameters": {
        "bitCount": 4,
        "busMode": false,
        "threshold": 2.5,
        "lookup": "0=NOP\n1=LOAD\n2-15=OP {a}"
      },
      "sign": null
    },
    "ledArray": {
      "name": "LED array",
      "prefix": "LA",
      "drawingScale": 3.125,
      "pins": {
        "C0": [
          -350,
          500
        ],
        "C1": [
          -250,
          500
        ],
        "C2": [
          -150,
          500
        ],
        "C3": [
          -50,
          500
        ],
        "C4": [
          50,
          500
        ],
        "C5": [
          150,
          500
        ],
        "C6": [
          250,
          500
        ],
        "C7": [
          350,
          500
        ],
        "R0": [
          -500,
          -350
        ],
        "R1": [
          -500,
          -250
        ],
        "R2": [
          -500,
          -150
        ],
        "R3": [
          -500,
          -50
        ],
        "R4": [
          -500,
          50
        ],
        "R5": [
          -500,
          150
        ],
        "R6": [
          -500,
          250
        ],
        "R7": [
          -500,
          350
        ]
      },
      "type": "405",
      "fields": {
        "columns": {
          "label": "Columns · 2 to 16",
          "type": "number",
          "min": 2,
          "max": 16,
          "integer": true,
          "optional": true,
          "default": 8
        },
        "rows": {
          "label": "Rows · 2 to 16",
          "type": "number",
          "min": 2,
          "max": 16,
          "integer": true,
          "optional": true,
          "default": 8
        }
      },
      "parameters": {
        "columns": 8,
        "rows": 8
      },
      "sign": null
    },
    "dataExport": {
      "name": "Data export",
      "prefix": "DATA",
      "drawingScale": 3.125,
      "pins": {
        "in": [
          -150,
          0
        ]
      },
      "type": "210",
      "fields": {
        "capacity": {
          "label": "Maximum data points",
          "type": "number",
          "min": 1,
          "max": 100000,
          "integer": true,
          "default": 10240
        }
      },
      "parameters": {
        "capacity": 10240
      },
      "sign": null
    },
    "audioOutput": {
      "name": "Audio output",
      "prefix": "AUDIO",
      "drawingScale": 3.125,
      "pins": {
        "in": [
          -150,
          0
        ]
      },
      "type": "211",
      "fields": {
        "duration": {
          "label": "Capture duration · s",
          "type": "number",
          "min": 0.001,
          "max": 10,
          "default": 1
        },
        "sampleRate": {
          "label": "Sample rate · Hz",
          "type": "number",
          "choices": [
            8000,
            11025,
            16000,
            22050,
            44100,
            48000
          ],
          "default": 8000
        }
      },
      "parameters": {
        "duration": 1,
        "sampleRate": 8000
      },
      "sign": null
    },
    "stopTrigger": {
      "name": "Stop trigger",
      "prefix": "TRIG",
      "drawingScale": 3.125,
      "pins": {
        "in": [
          -150,
          0
        ]
      },
      "type": "408",
      "fields": {
        "threshold": {
          "label": "Trigger voltage · V",
          "type": "number",
          "default": 1
        },
        "direction": {
          "label": "Condition (0 ≥ threshold, 1 ≤ threshold)",
          "type": "number",
          "min": 0,
          "max": 1,
          "integer": true,
          "default": 0
        },
        "delay": {
          "label": "Delay · s",
          "type": "number",
          "min": 0,
          "default": 0
        }
      },
      "parameters": {
        "threshold": 1,
        "direction": 0,
        "delay": 0
      },
      "sign": null
    },
    "dcMotor": {
      "name": "DC motor",
      "prefix": "M",
      "drawingScale": 3.125,
      "pins": {
        "a": [
          -150,
          0
        ],
        "b": [
          150,
          0
        ]
      },
      "type": "415",
      "fields": {
        "inductance": {
          "label": "Armature inductance · H",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.5
        },
        "resistance": {
          "label": "Armature resistance · Ω",
          "type": "number",
          "exclusiveMin": 0,
          "default": 1
        },
        "torqueConstant": {
          "label": "Torque constant",
          "type": "number",
          "min": 0,
          "default": 0.15
        },
        "backEmfConstant": {
          "label": "Back EMF constant",
          "type": "number",
          "min": 0,
          "default": 0.15
        },
        "inertia": {
          "label": "Rotor inertia",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.02
        },
        "friction": {
          "label": "Friction coefficient",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.05
        },
        "gearRatio": {
          "label": "Gear ratio",
          "type": "number",
          "exclusiveMin": 0,
          "default": 1
        },
        "loadTorque": {
          "label": "Load torque",
          "type": "number",
          "default": 0
        }
      },
      "parameters": {
        "inductance": 0.5,
        "resistance": 1,
        "torqueConstant": 0.15,
        "backEmfConstant": 0.15,
        "inertia": 0.02,
        "friction": 0.05,
        "gearRatio": 1,
        "loadTorque": 0
      },
      "sign": 1
    },
    "threePhaseMotor": {
      "name": "3-phase motor",
      "prefix": "M",
      "drawingScale": 3.125,
      "pins": {
        "U1": [
          -150,
          -100
        ],
        "U2": [
          150,
          100
        ],
        "V1": [
          -150,
          0
        ],
        "V2": [
          150,
          0
        ],
        "W1": [
          -150,
          100
        ],
        "W2": [
          150,
          -100
        ]
      },
      "type": "427",
      "fields": {
        "statorResistance": {
          "label": "Stator resistance · Ω",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.435
        },
        "rotorResistance": {
          "label": "Rotor resistance · Ω",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.816
        },
        "statorInductance": {
          "label": "Stator inductance · H",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.0294
        },
        "rotorInductance": {
          "label": "Rotor inductance · H",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.0297
        },
        "mutualInductance": {
          "label": "Mutual inductance · H",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.0287
        },
        "friction": {
          "label": "Friction coefficient",
          "type": "number",
          "min": 0,
          "default": 0.05
        },
        "inertia": {
          "label": "Rotor inertia",
          "type": "number",
          "exclusiveMin": 0,
          "default": 1
        }
      },
      "parameters": {
        "statorResistance": 0.435,
        "rotorResistance": 0.816,
        "statorInductance": 0.0294,
        "rotorInductance": 0.0297,
        "mutualInductance": 0.0287,
        "friction": 0.05,
        "inertia": 1
      },
      "sign": null
    },
    "sweepSource": {
      "name": "A/C sweep",
      "prefix": "V",
      "drawingScale": 1,
      "pins": {
        "p": [
          0,
          0
        ]
      },
      "type": "170",
      "fields": {
        "minFrequency": {
          "label": "Minimum frequency · Hz",
          "type": "number",
          "exclusiveMin": 0,
          "default": 20
        },
        "maxFrequency": {
          "label": "Maximum frequency · Hz",
          "type": "number",
          "min": 0,
          "default": 4000
        },
        "amplitude": {
          "label": "Peak voltage · V",
          "type": "number",
          "min": 0,
          "default": 5
        },
        "sweepTime": {
          "label": "Sweep time · s",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.1
        },
        "logarithmic": {
          "label": "Logarithmic sweep",
          "type": "boolean",
          "default": false
        },
        "bidirectional": {
          "label": "Sweep up and down",
          "type": "boolean",
          "default": true
        }
      },
      "parameters": {
        "minFrequency": 20,
        "maxFrequency": 4000,
        "amplitude": 5,
        "sweepTime": 0.1,
        "logarithmic": false,
        "bidirectional": true
      },
      "sign": -1
    },
    "antennaSource": {
      "name": "Antenna",
      "prefix": "V",
      "drawingScale": 1,
      "pins": {
        "p": [
          0,
          0
        ]
      },
      "type": "A",
      "fields": {},
      "parameters": {},
      "sign": -1
    },
    "amSource": {
      "name": "AM source",
      "prefix": "V",
      "drawingScale": 1,
      "pins": {
        "p": [
          0,
          0
        ]
      },
      "type": "200",
      "fields": {
        "carrierFrequency": {
          "label": "Carrier frequency · Hz",
          "type": "number",
          "min": 0,
          "default": 1000
        },
        "signalFrequency": {
          "label": "Signal frequency · Hz",
          "type": "number",
          "min": 0,
          "default": 40
        },
        "amplitude": {
          "label": "Peak voltage · V",
          "type": "number",
          "min": 0,
          "default": 5
        }
      },
      "parameters": {
        "carrierFrequency": 1000,
        "signalFrequency": 40,
        "amplitude": 5
      },
      "sign": -1
    },
    "fmSource": {
      "name": "FM source",
      "prefix": "V",
      "drawingScale": 1,
      "pins": {
        "p": [
          0,
          0
        ]
      },
      "type": "201",
      "fields": {
        "carrierFrequency": {
          "label": "Carrier frequency · Hz",
          "type": "number",
          "min": 0,
          "default": 800
        },
        "signalFrequency": {
          "label": "Signal frequency · Hz",
          "type": "number",
          "min": 0,
          "default": 40
        },
        "amplitude": {
          "label": "Peak voltage · V",
          "type": "number",
          "min": 0,
          "default": 5
        },
        "deviation": {
          "label": "Frequency deviation · Hz",
          "type": "number",
          "min": 0,
          "default": 200
        }
      },
      "parameters": {
        "carrierFrequency": 800,
        "signalFrequency": 40,
        "amplitude": 5,
        "deviation": 200
      },
      "sign": -1
    },
    "noiseSource": {
      "name": "Noise source",
      "prefix": "V",
      "drawingScale": 1,
      "pins": {
        "p": [
          0,
          0
        ]
      },
      "type": "R",
      "fields": {
        "amplitude": {
          "label": "Peak voltage · V",
          "type": "number",
          "min": 0,
          "default": 5
        },
        "offset": {
          "label": "DC offset · V",
          "type": "number",
          "default": 0
        }
      },
      "parameters": {
        "amplitude": 5,
        "offset": 0
      },
      "sign": -1
    },
    "schmittTrigger": {
      "name": "Schmitt trigger",
      "prefix": "U",
      "drawingScale": 1,
      "pins": {
        "input": [
          -150,
          0
        ],
        "out": [
          150,
          0
        ]
      },
      "type": "182",
      "fields": {
        "slewRate": {
          "label": "Slew rate · V/ns",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.5
        },
        "lowerThreshold": {
          "label": "Lower threshold · V",
          "type": "number",
          "default": 1.66
        },
        "upperThreshold": {
          "label": "Upper threshold · V",
          "type": "number",
          "default": 3.33
        },
        "highVoltage": {
          "label": "High output · V",
          "type": "number",
          "default": 5
        },
        "lowVoltage": {
          "label": "Low output · V",
          "type": "number",
          "default": 0
        }
      },
      "parameters": {
        "slewRate": 0.5,
        "lowerThreshold": 1.66,
        "upperThreshold": 3.33,
        "highVoltage": 5,
        "lowVoltage": 0
      },
      "sign": -1
    },
    "invertingSchmittTrigger": {
      "name": "Inverting Schmitt trigger",
      "prefix": "U",
      "drawingScale": 1,
      "pins": {
        "input": [
          -150,
          0
        ],
        "out": [
          150,
          0
        ]
      },
      "type": "183",
      "fields": {
        "slewRate": {
          "label": "Slew rate · V/ns",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.5
        },
        "lowerThreshold": {
          "label": "Lower threshold · V",
          "type": "number",
          "default": 1.66
        },
        "upperThreshold": {
          "label": "Upper threshold · V",
          "type": "number",
          "default": 3.33
        },
        "highVoltage": {
          "label": "High output · V",
          "type": "number",
          "default": 5
        },
        "lowVoltage": {
          "label": "Low output · V",
          "type": "number",
          "default": 0
        }
      },
      "parameters": {
        "slewRate": 0.5,
        "lowerThreshold": 1.66,
        "upperThreshold": 3.33,
        "highVoltage": 5,
        "lowVoltage": 0
      },
      "sign": -1
    },
    "sparkGap": {
      "name": "Spark gap",
      "prefix": "R",
      "drawingScale": 3.125,
      "pins": {
        "a": [
          -150,
          0
        ],
        "b": [
          150,
          0
        ]
      },
      "type": "187",
      "fields": {
        "onResistance": {
          "label": "On resistance · Ω",
          "type": "number",
          "exclusiveMin": 0,
          "default": 1000
        },
        "offResistance": {
          "label": "Off resistance · Ω",
          "type": "number",
          "exclusiveMin": 0,
          "default": 1000000000
        },
        "breakdownVoltage": {
          "label": "Breakdown voltage · V",
          "type": "number",
          "exclusiveMin": 0,
          "default": 1000
        },
        "holdingCurrent": {
          "label": "Holding current · A",
          "type": "number",
          "min": 0,
          "default": 0.001
        }
      },
      "parameters": {
        "onResistance": 1000,
        "offResistance": 1000000000,
        "breakdownVoltage": 1000,
        "holdingCurrent": 0.001
      },
      "sign": 1
    },
    "memristor": {
      "name": "Memristor",
      "prefix": "R",
      "drawingScale": 3.125,
      "pins": {
        "a": [
          -150,
          0
        ],
        "b": [
          150,
          0
        ]
      },
      "type": "m",
      "fields": {
        "onResistance": {
          "label": "On resistance · Ω",
          "type": "number",
          "exclusiveMin": 0,
          "default": 100
        },
        "offResistance": {
          "label": "Off resistance · Ω",
          "type": "number",
          "exclusiveMin": 0,
          "default": 16000
        },
        "initialDopedWidth": {
          "label": "Initial doped width · m",
          "type": "number",
          "min": 0,
          "default": 0
        },
        "totalWidth": {
          "label": "Total width · m",
          "type": "number",
          "exclusiveMin": 0,
          "default": 1e-8
        },
        "mobility": {
          "label": "Ion mobility · m²/(V·s)",
          "type": "number",
          "min": 0,
          "default": 1e-10
        }
      },
      "parameters": {
        "onResistance": 100,
        "offResistance": 16000,
        "initialDopedWidth": 0,
        "totalWidth": 1e-8,
        "mobility": 1e-10
      },
      "sign": 1
    },
    "tunnelDiode": {
      "name": "Tunnel diode",
      "prefix": "D",
      "drawingScale": 1,
      "pins": {
        "anode": [
          -100,
          0
        ],
        "cathode": [
          100,
          0
        ]
      },
      "type": "175",
      "fields": {},
      "parameters": {},
      "sign": 1
    },
    "fuse": {
      "name": "Fuse",
      "prefix": "R",
      "drawingScale": 3.125,
      "pins": {
        "a": [
          -150,
          0
        ],
        "b": [
          150,
          0
        ]
      },
      "type": "404",
      "fields": {
        "resistance": {
          "label": "Cold resistance · Ω",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.0613
        },
        "i2t": {
          "label": "Melting I²t · A²s",
          "type": "number",
          "exclusiveMin": 0,
          "default": 6.73
        },
        "iecSymbol": {
          "label": "IEC symbol",
          "type": "boolean",
          "optional": true,
          "default": false
        }
      },
      "parameters": {
        "resistance": 0.0613,
        "i2t": 6.73,
        "iecSymbol": false
      },
      "sign": 1
    },
    "photoresistor": {
      "name": "Photoresistor",
      "prefix": "R",
      "drawingScale": 3.125,
      "pins": {
        "a": [
          -150,
          0
        ],
        "b": [
          150,
          0
        ]
      },
      "type": "374",
      "fields": {
        "label": {
          "label": "Slider label",
          "type": "string",
          "maxLength": 80,
          "optional": true,
          "default": "Light Brightness"
        },
        "position": {
          "label": "Sensor position · 0 to 1",
          "type": "number",
          "min": 0,
          "max": 1,
          "default": 0.34
        }
      },
      "parameters": {
        "position": 0.34,
        "label": "Light Brightness"
      },
      "sign": 1
    },
    "thermistor": {
      "name": "NTC thermistor",
      "prefix": "R",
      "drawingScale": 3.125,
      "pins": {
        "a": [
          -150,
          0
        ],
        "b": [
          150,
          0
        ]
      },
      "type": "350",
      "fields": {
        "label": {
          "label": "Slider label",
          "type": "string",
          "maxLength": 80,
          "optional": true,
          "default": "Temperature"
        },
        "resistance25": {
          "label": "Resistance at 25 °C · Ω",
          "type": "number",
          "exclusiveMin": 0,
          "default": 10000
        },
        "resistance50": {
          "label": "Resistance at 50 °C · Ω",
          "type": "number",
          "exclusiveMin": 0,
          "default": 3605
        },
        "minTemperature": {
          "label": "Minimum temperature · °C",
          "type": "number",
          "exclusiveMin": -273.15,
          "default": -40
        },
        "maxTemperature": {
          "label": "Maximum temperature · °C",
          "type": "number",
          "exclusiveMin": -273.15,
          "default": 150
        },
        "position": {
          "label": "Sensor position · 0 to 1",
          "type": "number",
          "min": 0,
          "max": 1,
          "default": 0.34
        }
      },
      "parameters": {
        "resistance25": 10000,
        "resistance50": 3605,
        "minTemperature": -40,
        "maxTemperature": 150,
        "position": 0.34,
        "label": "Temperature"
      },
      "sign": 1
    },
    "scr": {
      "name": "SCR",
      "prefix": "D",
      "drawingScale": 1,
      "pins": {
        "anode": [
          -150,
          0
        ],
        "cathode": [
          150,
          0
        ],
        "gate": [
          100,
          150
        ]
      },
      "type": "177",
      "fields": {
        "triggerCurrent": {
          "label": "Trigger current · A",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.01
        },
        "holdingCurrent": {
          "label": "Holding current · A",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.0082
        },
        "gateResistance": {
          "label": "Gate resistance · Ω",
          "type": "number",
          "exclusiveMin": 0,
          "default": 50
        }
      },
      "parameters": {
        "triggerCurrent": 0.01,
        "holdingCurrent": 0.0082,
        "gateResistance": 50
      },
      "sign": null
    },
    "diac": {
      "name": "DIAC",
      "prefix": "D",
      "drawingScale": 1,
      "pins": {
        "a": [
          -150,
          0
        ],
        "b": [
          150,
          0
        ]
      },
      "type": "203",
      "fields": {
        "onResistance": {
          "label": "On resistance · Ω",
          "type": "number",
          "exclusiveMin": 0,
          "default": 500
        },
        "offResistance": {
          "label": "Off resistance · Ω",
          "type": "number",
          "exclusiveMin": 0,
          "default": 100000000
        },
        "breakdownVoltage": {
          "label": "Breakdown voltage · V",
          "type": "number",
          "exclusiveMin": 0,
          "default": 30
        },
        "holdingCurrent": {
          "label": "Holding current · A",
          "type": "number",
          "min": 0,
          "default": 0.01
        }
      },
      "parameters": {
        "onResistance": 500,
        "offResistance": 100000000,
        "breakdownVoltage": 30,
        "holdingCurrent": 0.01
      },
      "sign": 1
    },
    "triac": {
      "name": "TRIAC",
      "prefix": "D",
      "drawingScale": 1,
      "pins": {
        "mt2": [
          -150,
          0
        ],
        "mt1": [
          150,
          0
        ],
        "gate": [
          100,
          150
        ]
      },
      "type": "206",
      "fields": {
        "triggerCurrent": {
          "label": "Trigger current · A",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.01
        },
        "holdingCurrent": {
          "label": "Holding current · A",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.0082
        },
        "gateResistance": {
          "label": "Gate resistance · Ω",
          "type": "number",
          "exclusiveMin": 0,
          "default": 100
        }
      },
      "parameters": {
        "triggerCurrent": 0.01,
        "holdingCurrent": 0.0082,
        "gateResistance": 100
      },
      "sign": 1
    },
    "varactor": {
      "name": "Varactor",
      "prefix": "D",
      "drawingScale": 1,
      "pins": {
        "anode": [
          -150,
          0
        ],
        "cathode": [
          150,
          0
        ]
      },
      "type": "176",
      "fields": {
        "capacitance": {
          "label": "Zero-bias capacitance · F",
          "type": "number",
          "exclusiveMin": 0,
          "default": 4e-12
        }
      },
      "parameters": {
        "capacitance": 4e-12
      },
      "sign": 1
    },
    "triode": {
      "name": "Triode",
      "prefix": "Q",
      "drawingScale": 1,
      "pins": {
        "plate": [
          0,
          -200
        ],
        "grid": [
          -150,
          0
        ],
        "cathode": [
          -50,
          200
        ]
      },
      "type": "173",
      "fields": {
        "mu": {
          "label": "Amplification factor · μ",
          "type": "number",
          "exclusiveMin": 0,
          "default": 93
        },
        "kg1": {
          "label": "Triode perveance factor · kg1",
          "type": "number",
          "exclusiveMin": 0,
          "default": 680
        }
      },
      "parameters": {
        "mu": 93,
        "kg1": 680
      },
      "sign": 1
    },
    "relay": {
      "name": "Relay",
      "prefix": "K",
      "drawingScale": 1,
      "pins": {
        "common1": [
          -100,
          0
        ],
        "nc1": [
          100,
          -50
        ],
        "no1": [
          100,
          50
        ],
        "coilA": [
          -100,
          100
        ],
        "coilB": [
          100,
          100
        ]
      },
      "type": "178",
      "fields": {
        "poleCount": {
          "label": "Poles",
          "type": "number",
          "integer": true,
          "min": 1,
          "max": 4,
          "default": 1
        },
        "inductance": {
          "label": "Coil inductance · H",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.2
        },
        "coilResistance": {
          "label": "Coil resistance · Ω",
          "type": "number",
          "exclusiveMin": 0,
          "default": 20
        },
        "onResistance": {
          "label": "On resistance · Ω",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.05
        },
        "offResistance": {
          "label": "Off resistance · Ω",
          "type": "number",
          "exclusiveMin": 0,
          "default": 1000000
        },
        "onCurrent": {
          "label": "Pickup current · A",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.02
        },
        "offCurrent": {
          "label": "Release current · A",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.015
        },
        "switchingTime": {
          "label": "Switching time · s (0 for legacy behavior)",
          "type": "number",
          "min": 0,
          "default": 0.005
        },
        "coilStyle": {
          "label": "Coil leads",
          "type": "number",
          "integer": true,
          "min": 0,
          "max": 2,
          "default": 0
        },
        "showBox": {
          "label": "Show enclosure",
          "type": "boolean",
          "default": true
        },
        "pulldown": {
          "label": "Contact pulldowns",
          "type": "boolean",
          "default": true
        },
        "initialCoilCurrent": {
          "label": "Initial coil current · A",
          "type": "number",
          "default": 0
        },
        "initialPosition": {
          "label": "Initial position",
          "type": "number",
          "integer": true,
          "min": 0,
          "max": 2,
          "default": 0
        }
      },
      "parameters": {
        "poleCount": 1,
        "inductance": 0.2,
        "coilResistance": 20,
        "onResistance": 0.05,
        "offResistance": 1000000,
        "onCurrent": 0.02,
        "offCurrent": 0.015,
        "switchingTime": 0.005,
        "coilStyle": 0,
        "showBox": true,
        "pulldown": true,
        "initialCoilCurrent": 0,
        "initialPosition": 0
      },
      "sign": null
    },
    "timer555": {
      "name": "555 Timer",
      "prefix": "U",
      "drawingScale": 1,
      "pins": {
        "discharge": [
          -150,
          -100
        ],
        "trigger": [
          -150,
          0
        ],
        "threshold": [
          -150,
          100
        ],
        "supply": [
          0,
          -200
        ],
        "control": [
          -50,
          200
        ],
        "out": [
          150,
          0
        ],
        "reset": [
          150,
          -100
        ],
        "ground": [
          50,
          200
        ]
      },
      "type": "165",
      "fields": {
        "resetPin": {
          "label": "Reset pin (always shown with ground)",
          "type": "boolean",
          "default": true
        },
        "groundPin": {
          "label": "Ground pin",
          "type": "boolean",
          "default": true
        },
        "pinNumbers": {
          "label": "Show pin numbers",
          "type": "boolean",
          "default": false
        },
        "initialOutputVoltage": {
          "label": "Initial output voltage · V",
          "type": "number",
          "default": 0
        }
      },
      "parameters": {
        "resetPin": true,
        "groundPin": true,
        "pinNumbers": false,
        "initialOutputVoltage": 0
      },
      "sign": null
    },
    "currentConveyor": {
      "name": "Current conveyor (CCII)",
      "prefix": "U",
      "drawingScale": 1,
      "pins": {
        "x": [
          -100,
          -50
        ],
        "y": [
          -100,
          50
        ],
        "z": [
          100,
          0
        ]
      },
      "type": "179",
      "fields": {
        "gain": {
          "label": "Z current gain",
          "type": "number",
          "default": 1
        }
      },
      "parameters": {
        "gain": 1
      },
      "sign": null
    },
    "vcvs": {
      "name": "Voltage-controlled voltage source",
      "prefix": "U",
      "drawingScale": 1,
      "pins": {
        "a": [
          -100,
          0
        ],
        "b": [
          -100,
          50
        ],
        "outPlus": [
          100,
          0
        ],
        "outMinus": [
          100,
          50
        ]
      },
      "type": "212",
      "fields": {
        "inputCount": {
          "label": "Voltage inputs",
          "type": "number",
          "min": 0,
          "max": 8,
          "integer": true,
          "default": 2
        },
        "expression": {
          "label": "Output expression",
          "type": "string",
          "maxLength": 512,
          "default": ".1*(a-b)"
        }
      },
      "parameters": {
        "inputCount": 2,
        "expression": ".1*(a-b)"
      },
      "sign": null
    },
    "vccs": {
      "name": "Voltage-controlled current source",
      "prefix": "U",
      "drawingScale": 1,
      "pins": {
        "a": [
          -100,
          0
        ],
        "b": [
          -100,
          50
        ],
        "outPlus": [
          100,
          0
        ],
        "outMinus": [
          100,
          50
        ]
      },
      "type": "213",
      "fields": {
        "inputCount": {
          "label": "Voltage inputs",
          "type": "number",
          "min": 0,
          "max": 8,
          "integer": true,
          "default": 2
        },
        "expression": {
          "label": "Output expression",
          "type": "string",
          "maxLength": 512,
          "default": ".1*(a-b)"
        }
      },
      "parameters": {
        "inputCount": 2,
        "expression": ".1*(a-b)"
      },
      "sign": null
    },
    "ccvs": {
      "name": "Current-controlled voltage source",
      "prefix": "U",
      "drawingScale": 1,
      "pins": {
        "aPlus": [
          -100,
          0
        ],
        "aMinus": [
          -100,
          50
        ],
        "outPlus": [
          100,
          0
        ],
        "outMinus": [
          100,
          50
        ]
      },
      "type": "214",
      "fields": {
        "inputCount": {
          "label": "Current-sense terminals (2 per input)",
          "type": "number",
          "min": 0,
          "max": 8,
          "integer": true,
          "default": 2
        },
        "expression": {
          "label": "Output expression",
          "type": "string",
          "maxLength": 512,
          "default": "2*a"
        }
      },
      "parameters": {
        "inputCount": 2,
        "expression": "2*a"
      },
      "sign": null
    },
    "cccs": {
      "name": "Current-controlled current source",
      "prefix": "U",
      "drawingScale": 1,
      "pins": {
        "aPlus": [
          -100,
          0
        ],
        "aMinus": [
          -100,
          50
        ],
        "outPlus": [
          100,
          0
        ],
        "outMinus": [
          100,
          50
        ]
      },
      "type": "215",
      "fields": {
        "inputCount": {
          "label": "Current-sense terminals (2 per input)",
          "type": "number",
          "min": 0,
          "max": 8,
          "integer": true,
          "default": 2
        },
        "expression": {
          "label": "Output expression",
          "type": "string",
          "maxLength": 512,
          "default": "2*a"
        }
      },
      "parameters": {
        "inputCount": 2,
        "expression": "2*a"
      },
      "sign": null
    },
    "sevenSegment": {
      "name": "Segment display",
      "prefix": "DISP",
      "drawingScale": 1,
      "pins": {
        "a": [
          -250,
          -150
        ],
        "b": [
          -250,
          -50
        ],
        "c": [
          -250,
          50
        ],
        "d": [
          -250,
          150
        ],
        "e": [
          -50,
          250
        ],
        "f": [
          50,
          250
        ],
        "g": [
          150,
          250
        ]
      },
      "type": "157",
      "fields": {
        "segments": {
          "label": "Segments",
          "type": "number",
          "choices": [
            7,
            14,
            16
          ],
          "default": 7
        },
        "extra": {
          "label": "Extra segment",
          "type": "number",
          "choices": [
            0,
            1,
            2
          ],
          "default": 0
        },
        "diodeDirection": {
          "label": "Input type",
          "type": "number",
          "choices": [
            0,
            1,
            -1
          ],
          "default": 0
        },
        "highVoltage": {
          "label": "Logic high voltage · V",
          "type": "number",
          "exclusiveMin": 0,
          "default": 5
        }
      },
      "parameters": {
        "segments": 7,
        "extra": 0,
        "diodeDirection": 0,
        "highVoltage": 5
      },
      "sign": null
    },
    "gyrator": {
      "name": "Gyrator",
      "prefix": "GY",
      "drawingScale": 1,
      "pins": {
        "port1Plus": [
          -150,
          -50
        ],
        "port2Plus": [
          150,
          -50
        ],
        "port1Minus": [
          -150,
          50
        ],
        "port2Minus": [
          150,
          50
        ]
      },
      "type": "Gyrator",
      "fields": {
        "resistance": {
          "label": "Gyration resistance · Ω",
          "type": "number",
          "exclusiveMin": 0,
          "default": 1000
        }
      },
      "parameters": {
        "resistance": 1000
      },
      "sign": 1
    },
    "delayBuffer": {
      "name": "Delay buffer",
      "prefix": "U",
      "drawingScale": 1,
      "pins": {
        "input": [
          -100,
          0
        ],
        "out": [
          100,
          0
        ]
      },
      "type": "422",
      "fields": {
        "delay": {
          "label": "Delay · s",
          "type": "number",
          "min": 0,
          "default": 0
        },
        "threshold": {
          "label": "Threshold · V",
          "type": "number",
          "default": 2.5
        },
        "highVoltage": {
          "label": "High level · V",
          "type": "number",
          "exclusiveMin": 0,
          "default": 5
        }
      },
      "parameters": {
        "delay": 0,
        "threshold": 2.5,
        "highVoltage": 5
      },
      "sign": -1
    },
    "tristateBuffer": {
      "name": "Tristate buffer",
      "prefix": "U",
      "drawingScale": 1,
      "pins": {
        "input": [
          -100,
          0
        ],
        "out": [
          100,
          0
        ],
        "enable": [
          0,
          100
        ]
      },
      "type": "180",
      "fields": {
        "onResistance": {
          "label": "On resistance · Ω",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.1
        },
        "offResistance": {
          "label": "Off resistance · Ω",
          "type": "number",
          "exclusiveMin": 0,
          "default": 10000000000
        },
        "pulldownResistance": {
          "label": "Output pulldown · Ω (0 disables)",
          "type": "number",
          "min": 0,
          "default": 100000000
        },
        "highVoltage": {
          "label": "High level · V",
          "type": "number",
          "exclusiveMin": 0,
          "default": 5
        }
      },
      "parameters": {
        "onResistance": 0.1,
        "offResistance": 10000000000,
        "pulldownResistance": 100000000,
        "highVoltage": 5
      },
      "sign": 1
    },
    "crystal": {
      "name": "Crystal",
      "prefix": "XTAL",
      "drawingScale": 1,
      "pins": {
        "a": [
          -100,
          0
        ],
        "b": [
          100,
          0
        ]
      },
      "type": "412",
      "fields": {
        "parallelCapacitance": {
          "label": "Parallel capacitance · F",
          "type": "number",
          "exclusiveMin": 0,
          "default": 2.87e-11
        },
        "seriesCapacitance": {
          "label": "Series capacitance · F",
          "type": "number",
          "exclusiveMin": 0,
          "default": 1e-13
        },
        "inductance": {
          "label": "Series inductance · H",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.0025
        },
        "resistance": {
          "label": "Series resistance · Ω",
          "type": "number",
          "exclusiveMin": 0,
          "default": 6.4
        },
        "showFrequency": {
          "label": "Show frequency",
          "type": "boolean",
          "default": true
        }
      },
      "parameters": {
        "parallelCapacitance": 2.87e-11,
        "seriesCapacitance": 1e-13,
        "inductance": 0.0025,
        "resistance": 6.4,
        "showFrequency": true
      },
      "sign": 1
    },
    "relayCoil": {
      "name": "Relay coil",
      "prefix": "K",
      "drawingScale": 1,
      "pins": {
        "a": [
          -100,
          0
        ],
        "b": [
          100,
          0
        ]
      },
      "type": "425",
      "fields": {
        "label": {
          "label": "Label for linking relays",
          "type": "string",
          "maxLength": 80,
          "default": "label"
        },
        "inductance": {
          "label": "Coil inductance · H",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.2
        },
        "coilResistance": {
          "label": "Coil resistance · Ω",
          "type": "number",
          "exclusiveMin": 0,
          "default": 20
        },
        "onCurrent": {
          "label": "Pickup current · A",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.02
        },
        "offCurrent": {
          "label": "Release current · A",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.015
        },
        "switchingTime": {
          "label": "Switching time · s",
          "type": "number",
          "min": 0,
          "default": 0.005
        },
        "mode": {
          "label": "Type",
          "type": "number",
          "integer": true,
          "min": 0,
          "max": 3,
          "default": 0
        },
        "initialCoilCurrent": {
          "label": "Initial coil current · A",
          "type": "number",
          "default": 0
        },
        "initialState": {
          "label": "Initial relay state",
          "type": "number",
          "integer": true,
          "min": 0,
          "max": 3,
          "default": 0
        },
        "initialPosition": {
          "label": "Initial position",
          "type": "number",
          "integer": true,
          "min": 0,
          "max": 1,
          "default": 0
        }
      },
      "parameters": {
        "label": "label",
        "inductance": 0.2,
        "coilResistance": 20,
        "onCurrent": 0.02,
        "offCurrent": 0.015,
        "switchingTime": 0.005,
        "mode": 0,
        "initialCoilCurrent": 0,
        "initialState": 0,
        "initialPosition": 0
      },
      "sign": 1
    },
    "relayContact": {
      "name": "Relay contact",
      "prefix": "K",
      "drawingScale": 1,
      "pins": {
        "a": [
          -100,
          0
        ],
        "b": [
          100,
          0
        ]
      },
      "type": "426",
      "fields": {
        "label": {
          "label": "Label for linking relays",
          "type": "string",
          "maxLength": 80,
          "default": "label"
        },
        "onResistance": {
          "label": "On resistance · Ω",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.05
        },
        "offResistance": {
          "label": "Off resistance · Ω",
          "type": "number",
          "exclusiveMin": 0,
          "default": 1000000
        },
        "normallyClosed": {
          "label": "Normally closed",
          "type": "boolean",
          "default": false
        },
        "iecSymbol": {
          "label": "IEC symbol",
          "type": "boolean",
          "default": true
        },
        "initialPosition": {
          "label": "Initial position",
          "type": "number",
          "integer": true,
          "min": 0,
          "max": 1,
          "default": 1
        }
      },
      "parameters": {
        "label": "label",
        "onResistance": 0.05,
        "offResistance": 1000000,
        "normallyClosed": false,
        "iecSymbol": true,
        "initialPosition": 1
      },
      "sign": 1
    },
    "timeDelayRelay": {
      "name": "Time delay relay",
      "prefix": "K",
      "drawingScale": 1,
      "pins": {
        "supply": [
          -150,
          50
        ],
        "return": [
          150,
          50
        ],
        "input": [
          -150,
          -50
        ],
        "out": [
          150,
          -50
        ]
      },
      "type": "414",
      "fields": {
        "onDelay": {
          "label": "On delay · s",
          "type": "number",
          "min": 0,
          "default": 1
        },
        "offDelay": {
          "label": "Off delay · s",
          "type": "number",
          "min": 0,
          "default": 0
        },
        "onResistance": {
          "label": "On resistance · Ω",
          "type": "number",
          "exclusiveMin": 0,
          "default": 1
        },
        "offResistance": {
          "label": "Off resistance · Ω",
          "type": "number",
          "exclusiveMin": 0,
          "default": 10000000
        }
      },
      "parameters": {
        "onDelay": 1,
        "offDelay": 0,
        "onResistance": 1,
        "offResistance": 10000000
      },
      "sign": null
    },
    "motorProtectionSwitch": {
      "name": "Motor protection switch",
      "prefix": "Q",
      "drawingScale": 1,
      "pins": {
        "in1": [
          -100,
          -200
        ],
        "out1": [
          -100,
          200
        ],
        "in2": [
          0,
          -200
        ],
        "out2": [
          0,
          200
        ],
        "in3": [
          100,
          -200
        ],
        "out3": [
          100,
          200
        ]
      },
      "type": "428",
      "fields": {
        "resistance": {
          "label": "On resistance · Ω",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.0613
        },
        "i2t": {
          "label": "Trip energy · A²s",
          "type": "number",
          "exclusiveMin": 0,
          "default": 6.73
        },
        "label": {
          "label": "Label for linking relays",
          "type": "string",
          "maxLength": 80,
          "default": ""
        },
        "initiallyTripped": {
          "label": "Initially tripped",
          "type": "boolean",
          "default": false
        }
      },
      "parameters": {
        "resistance": 0.0613,
        "i2t": 6.73,
        "label": "",
        "initiallyTripped": false
      },
      "sign": null
    },
    "npnDarlington": {
      "name": "Darlington pair (NPN)",
      "prefix": "Q",
      "drawingScale": 1,
      "pins": {
        "base": [
          -100,
          0
        ],
        "collector": [
          100,
          -50
        ],
        "emitter": [
          100,
          50
        ]
      },
      "type": "400",
      "fields": {
        "beta1": {
          "label": "First transistor gain (β)",
          "type": "number",
          "exclusiveMin": 0,
          "default": 100
        },
        "beta2": {
          "label": "Second transistor gain (β)",
          "type": "number",
          "exclusiveMin": 0,
          "default": 100
        }
      },
      "parameters": {
        "beta1": 100,
        "beta2": 100
      },
      "sign": null
    },
    "pnpDarlington": {
      "name": "Darlington pair (PNP)",
      "prefix": "Q",
      "drawingScale": 1,
      "pins": {
        "base": [
          -100,
          0
        ],
        "collector": [
          100,
          50
        ],
        "emitter": [
          100,
          -50
        ]
      },
      "type": "400",
      "fields": {
        "beta1": {
          "label": "First transistor gain (β)",
          "type": "number",
          "exclusiveMin": 0,
          "default": 100
        },
        "beta2": {
          "label": "Second transistor gain (β)",
          "type": "number",
          "exclusiveMin": 0,
          "default": 100
        }
      },
      "parameters": {
        "beta1": 100,
        "beta2": 100
      },
      "sign": null
    },
    "comparator": {
      "name": "Comparator (Hi-Z/GND output)",
      "prefix": "U",
      "drawingScale": 1,
      "pins": {
        "minus": [
          -150,
          -50
        ],
        "plus": [
          -150,
          50
        ],
        "out": [
          150,
          0
        ]
      },
      "type": "401",
      "fields": {
        "swapInputs": {
          "label": "Swap inputs",
          "type": "boolean",
          "default": false
        }
      },
      "parameters": {
        "swapInputs": false
      },
      "sign": null
    },
    "nortonAmp": {
      "name": "Norton amplifier (LM3900)",
      "prefix": "U",
      "drawingScale": 1,
      "pins": {
        "plus": [
          -150,
          -50
        ],
        "minus": [
          -150,
          50
        ],
        "out": [
          150,
          0
        ]
      },
      "type": "nor",
      "fields": {
        "swapInputs": {
          "label": "Swap inputs",
          "type": "boolean",
          "default": true
        }
      },
      "parameters": {
        "swapInputs": true
      },
      "sign": null
    },
    "opampReal": {
      "name": "Op amp (real)",
      "prefix": "U",
      "drawingScale": 1,
      "pins": {
        "minus": [
          -150,
          -50
        ],
        "plus": [
          -150,
          50
        ],
        "out": [
          150,
          0
        ],
        "positiveSupply": [
          0,
          -150
        ],
        "negativeSupply": [
          0,
          150
        ]
      },
      "type": "409",
      "fields": {
        "swapInputs": {
          "label": "Swap inputs",
          "type": "boolean",
          "default": false
        },
        "slewRate": {
          "label": "Slew rate · V/µs",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.6
        },
        "initialCompensationVoltage": {
          "label": "Initial compensation voltage · V",
          "type": "number",
          "default": 0
        },
        "currentLimit": {
          "label": "Output current limit · A",
          "type": "number",
          "exclusiveMin": 0,
          "default": 0.0231
        },
        "modelType": {
          "label": "Model",
          "type": "number",
          "integer": true,
          "min": 0,
          "max": 2,
          "default": 0
        }
      },
      "parameters": {
        "swapInputs": false,
        "slewRate": 0.6,
        "initialCompensationVoltage": 0,
        "currentLimit": 0.0231,
        "modelType": 0
      },
      "sign": null
    },
    "unijunction": {
      "name": "Unijunction transistor",
      "prefix": "Q",
      "drawingScale": 1,
      "pins": {
        "emitter": [
          -150,
          0
        ],
        "base1": [
          150,
          100
        ],
        "base2": [
          150,
          0
        ]
      },
      "type": "417",
      "fields": {},
      "parameters": {},
      "sign": null
    },
    "ota": {
      "name": "OTA (LM13700 style)",
      "prefix": "U",
      "drawingScale": 1,
      "pins": {
        "plus": [
          -150,
          -100
        ],
        "minus": [
          -150,
          100
        ],
        "linearization": [
          -150,
          0
        ],
        "bias": [
          100,
          -100
        ],
        "out": [
          150,
          0
        ]
      },
      "type": "402",
      "fields": {
        "negativeSupply": {
          "label": "Negative internal supply · V",
          "type": "number",
          "default": -9
        },
        "positiveSupply": {
          "label": "Positive internal supply · V",
          "type": "number",
          "default": 9
        }
      },
      "parameters": {
        "negativeSupply": -9,
        "positiveSupply": 9
      },
      "sign": null
    },
    "optocoupler": {
      "name": "Optocoupler",
      "prefix": "U",
      "drawingScale": 1,
      "pins": {
        "anode": [
          -150,
          -50
        ],
        "cathode": [
          -150,
          50
        ],
        "collector": [
          150,
          -50
        ],
        "emitter": [
          150,
          50
        ]
      },
      "type": "407",
      "fields": {
        "ctr": {
          "label": "Current transfer ratio scale",
          "type": "number",
          "exclusiveMin": 0,
          "default": 1
        },
        "diodeModel": {
          "label": "LED model",
          "type": "string",
          "maxLength": 32,
          "choices": [
            "default-optocoupler-led",
            "default"
          ],
          "default": "default-optocoupler-led"
        }
      },
      "parameters": {
        "ctr": 1,
        "diodeModel": "default-optocoupler-led"
      },
      "sign": null
    },
    "busInput": {
      "name": "Bus Input",
      "prefix": "BUS",
      "drawingScale": 1,
      "pins": {
        "bus": [
          150,
          0
        ]
      },
      "type": "bli",
      "fields": {
        "bits": {
          "label": "Bus width",
          "type": "number",
          "integer": true,
          "min": 2,
          "max": 32,
          "default": 4
        },
        "value": {
          "label": "Value",
          "type": "number",
          "integer": true,
          "min": 0,
          "max": 4294967295,
          "default": 0
        },
        "highVoltage": {
          "label": "High voltage · V",
          "type": "number",
          "default": 5
        },
        "lowVoltage": {
          "label": "Low voltage · V",
          "type": "number",
          "default": 0
        }
      },
      "parameters": {
        "bits": 4,
        "value": 0,
        "highVoltage": 5,
        "lowVoltage": 0
      },
      "sign": null
    },
    "busSplitter": {
      "name": "Bus Splitter",
      "prefix": "BUS",
      "drawingScale": 1,
      "pins": {
        "bus": [
          -150,
          -50
        ],
        "B0": [
          150,
          100
        ],
        "B1": [
          150,
          50
        ],
        "B2": [
          150,
          0
        ],
        "B3": [
          150,
          -50
        ]
      },
      "type": "433",
      "fields": {
        "bits": {
          "label": "Bus width",
          "type": "number",
          "integer": true,
          "min": 2,
          "max": 32,
          "default": 4
        }
      },
      "parameters": {
        "bits": 4
      },
      "sign": null
    }
  };
  const basicDefinitions = {
    "subcircuit": {
      "drawingScale": 2,
      "prefix": "X",
      "name": "Subcircuit",
      "pins": {},
      "parameters": {}
    },
    "npn": {
      "drawingScale": 0.5,
      "prefix": "Q",
      "name": "NPN transistor",
      "pins": {
        "base": [
          -100,
          0
        ],
        "collector": [
          50,
          -100
        ],
        "emitter": [
          50,
          100
        ]
      },
      "parameters": {
        "beta": 100,
        "model": "default",
        "swapTerminals": false,
        "drawCircle": false
      }
    },
    "pnp": {
      "drawingScale": 0.5,
      "prefix": "Q",
      "name": "PNP transistor",
      "pins": {
        "base": [
          -100,
          0
        ],
        "collector": [
          50,
          -100
        ],
        "emitter": [
          50,
          100
        ]
      },
      "parameters": {
        "beta": 100,
        "model": "default",
        "swapTerminals": false,
        "drawCircle": false
      }
    },
    "nmos": {
      "drawingScale": 0.5,
      "prefix": "Q",
      "name": "NMOS",
      "pins": {
        "gate": [
          -100,
          0
        ],
        "source": [
          50,
          100
        ],
        "drain": [
          50,
          -100
        ]
      },
      "parameters": {
        "threshold": 1.5,
        "beta": 0.02,
        "bodyDiode": true,
        "bodyTerminal": false,
        "showBulk": true,
        "digitalSymbol": false,
        "showBodyDiode": true,
        "swapTerminals": false
      }
    },
    "pmos": {
      "drawingScale": 0.5,
      "prefix": "Q",
      "name": "PMOS",
      "pins": {
        "gate": [
          -100,
          0
        ],
        "source": [
          50,
          100
        ],
        "drain": [
          50,
          -100
        ]
      },
      "parameters": {
        "threshold": 1.5,
        "beta": 0.02,
        "bodyDiode": true,
        "bodyTerminal": false,
        "showBulk": true,
        "digitalSymbol": false,
        "showBodyDiode": true,
        "swapTerminals": false
      }
    },
    "njfet": {
      "drawingScale": 0.5,
      "prefix": "Q",
      "name": "NJFET",
      "pins": {
        "gate": [
          -100,
          0
        ],
        "source": [
          50,
          100
        ],
        "drain": [
          50,
          -100
        ]
      },
      "parameters": {
        "threshold": -4,
        "beta": 0.00125
      }
    },
    "pjfet": {
      "drawingScale": 0.5,
      "prefix": "Q",
      "name": "PJFET",
      "pins": {
        "gate": [
          -100,
          0
        ],
        "source": [
          50,
          100
        ],
        "drain": [
          50,
          -100
        ]
      },
      "parameters": {
        "threshold": -4,
        "beta": 0.00125
      }
    },
    "andGate": {
      "prefix": "U",
      "name": "AND gate",
      "pins": {
        "a": [
          -150,
          -50
        ],
        "b": [
          -150,
          50
        ],
        "out": [
          150,
          0
        ]
      },
      "parameters": {
        "highVoltage": 5,
        "inputCount": 2,
        "propagationDelay": 0,
        "schmittInputs": false,
        "invertInputs": false
      }
    },
    "nandGate": {
      "prefix": "U",
      "name": "NAND gate",
      "pins": {
        "a": [
          -150,
          -50
        ],
        "b": [
          -150,
          50
        ],
        "out": [
          150,
          0
        ]
      },
      "parameters": {
        "highVoltage": 5,
        "inputCount": 2,
        "propagationDelay": 0,
        "schmittInputs": false,
        "invertInputs": false
      }
    },
    "orGate": {
      "prefix": "U",
      "name": "OR gate",
      "pins": {
        "a": [
          -150,
          -50
        ],
        "b": [
          -150,
          50
        ],
        "out": [
          150,
          0
        ]
      },
      "parameters": {
        "highVoltage": 5,
        "inputCount": 2,
        "propagationDelay": 0,
        "schmittInputs": false,
        "invertInputs": false
      }
    },
    "norGate": {
      "prefix": "U",
      "name": "NOR gate",
      "pins": {
        "a": [
          -150,
          -50
        ],
        "b": [
          -150,
          50
        ],
        "out": [
          150,
          0
        ]
      },
      "parameters": {
        "highVoltage": 5,
        "inputCount": 2,
        "propagationDelay": 0,
        "schmittInputs": false,
        "invertInputs": false
      }
    },
    "xorGate": {
      "prefix": "U",
      "name": "XOR gate",
      "pins": {
        "a": [
          -150,
          -50
        ],
        "b": [
          -150,
          50
        ],
        "out": [
          150,
          0
        ]
      },
      "parameters": {
        "highVoltage": 5,
        "inputCount": 2,
        "propagationDelay": 0,
        "schmittInputs": false,
        "invertInputs": false
      }
    },
    "inverter": {
      "prefix": "U",
      "name": "Inverter",
      "pins": {
        "input": [
          -150,
          0
        ],
        "out": [
          150,
          0
        ]
      },
      "parameters": {
        "highVoltage": 5,
        "slewRate": 0.5
      }
    },
    "transformer": {
      "drawingScale": 3.125,
      "prefix": "T",
      "name": "Transformer",
      "pins": {
        "p1": [
          -100,
          -150
        ],
        "s1": [
          100,
          -150
        ],
        "p2": [
          -100,
          150
        ],
        "s2": [
          100,
          150
        ]
      },
      "parameters": {
        "inductance": 4,
        "ratio": 1,
        "coupling": 0.999,
        "integration": "backwardEuler"
      }
    },
    "spdtSwitch": {
      "prefix": "S",
      "name": "SPDT switch",
      "pins": {
        "common": [
          -100,
          0
        ],
        "a": [
          100,
          -50
        ],
        "b": [
          100,
          50
        ]
      },
      "parameters": {
        "onResistance": 0,
        "momentary": false,
        "linkLabel": "",
        "iecSymbol": false,
        "group": 0,
        "throwCount": 2,
        "centerOff": false,
        "position": 0
      }
    },
    "dpdtSwitch": {
      "prefix": "S",
      "name": "DPDT switch",
      "pins": {
        "common1": [
          -100,
          -100
        ],
        "a1": [
          100,
          -50
        ],
        "b1": [
          100,
          -150
        ],
        "common2": [
          -100,
          100
        ],
        "a2": [
          100,
          150
        ],
        "b2": [
          100,
          50
        ]
      },
      "parameters": {
        "onResistance": 0,
        "momentary": false,
        "linkLabel": "",
        "iecSymbol": false,
        "poleCount": 2,
        "position": 0
      }
    },
    "led": {
      "prefix": "D",
      "name": "LED",
      "pins": {
        "anode": [
          -100,
          0
        ],
        "cathode": [
          100,
          0
        ]
      },
      "parameters": {
        "model": "default-led",
        "red": 1,
        "green": 0,
        "blue": 0,
        "maxCurrent": 0.01
      }
    },
    "zener": {
      "prefix": "D",
      "name": "Zener diode",
      "pins": {
        "anode": [
          -100,
          0
        ],
        "cathode": [
          100,
          0
        ]
      },
      "parameters": {
        "model": "default-zener"
      }
    },
    "resistor": {
      "prefix": "R",
      "name": "Resistor",
      "pins": {
        "a": [
          100,
          0
        ],
        "b": [
          -100,
          0
        ]
      },
      "parameters": {
        "resistance": 1000
      }
    },
    "inductor": {
      "prefix": "L",
      "name": "Inductor",
      "pins": {
        "a": [
          -100,
          0
        ],
        "b": [
          100,
          0
        ]
      },
      "parameters": {
        "inductance": 1,
        "initialCurrent": 0,
        "integration": "backwardEuler"
      }
    },
    "diode": {
      "prefix": "D",
      "name": "Diode",
      "pins": {
        "anode": [
          -100,
          0
        ],
        "cathode": [
          100,
          0
        ]
      },
      "parameters": {
        "model": "default"
      }
    },
    "currentSource": {
      "prefix": "I",
      "name": "DC current source",
      "pins": {
        "a": [
          -150,
          0
        ],
        "b": [
          150,
          0
        ]
      },
      "parameters": {
        "current": 0.01,
        "maxVoltage": 0
      }
    },
    "potentiometer": {
      "prefix": "RV",
      "name": "Potentiometer",
      "pins": {
        "a": [
          -100,
          0
        ],
        "b": [
          100,
          0
        ],
        "wiper": [
          0,
          100
        ]
      },
      "parameters": {
        "resistance": 1000,
        "position": 0.5,
        "label": "",
        "showValues": false
      }
    },
    "polarizedCapacitor": {
      "prefix": "C",
      "name": "Polarized capacitor",
      "pins": {
        "positive": [
          -100,
          0
        ],
        "negative": [
          100,
          0
        ]
      },
      "parameters": {
        "capacitance": 0.000001,
        "initialVoltage": 0,
        "integration": "backwardEuler",
        "maxReverseVoltage": 1
      }
    },
    "analogSwitch": {
      "prefix": "S",
      "name": "Analog switch (SPST)",
      "pins": {
        "a": [
          -100,
          0
        ],
        "b": [
          100,
          0
        ],
        "control": [
          0,
          -100
        ]
      },
      "parameters": {
        "onResistance": 20,
        "offResistance": 10000000000,
        "threshold": 2.5,
        "inverted": false,
        "pulldown": true
      }
    },
    "analogSpdtSwitch": {
      "prefix": "S",
      "name": "Analog switch (SPDT)",
      "pins": {
        "common": [
          -100,
          0
        ],
        "a": [
          100,
          -50
        ],
        "b": [
          100,
          50
        ],
        "control": [
          0,
          100
        ]
      },
      "parameters": {
        "onResistance": 20,
        "offResistance": 10000000000,
        "threshold": 2.5,
        "inverted": false,
        "pulldown": true
      }
    },
    "output": {
      "prefix": "O",
      "name": "Output marker",
      "pins": {
        "in": [
          -100,
          0
        ]
      },
      "parameters": {
        "showVoltage": true
      }
    },
    "logicOutput": {
      "drawingScale": 3.125,
      "prefix": "M",
      "name": "Logic output",
      "pins": {
        "in": [
          -150,
          0
        ]
      },
      "parameters": {
        "threshold": 2.5,
        "mode": "logic",
        "pulldown": false
      }
    },
    "logicInput": {
      "prefix": "L",
      "name": "Logic input",
      "pins": {
        "out": [
          0,
          0
        ]
      },
      "parameters": {
        "state": 1,
        "highVoltage": 5,
        "lowVoltage": 0,
        "mode": "logic"
      }
    },
    "pushSwitch": {
      "prefix": "S",
      "name": "Push switch",
      "pins": {
        "a": [
          -100,
          0
        ],
        "b": [
          100,
          0
        ]
      },
      "parameters": {
        "onResistance": 0,
        "momentary": true,
        "linkLabel": "",
        "iecSymbol": false,
        "normallyClosed": false
      }
    },
    "mbbSwitch": {
      "prefix": "S",
      "name": "Make-before-break switch",
      "pins": {
        "common": [
          -100,
          0
        ],
        "a": [
          100,
          -50
        ],
        "b": [
          100,
          50
        ]
      },
      "parameters": {
        "onResistance": 0,
        "momentary": false,
        "linkLabel": "",
        "iecSymbol": false,
        "group": 0,
        "position": 0
      }
    },
    "tappedTransformer": {
      "drawingScale": 3.125,
      "prefix": "T",
      "name": "Tapped transformer",
      "pins": {
        "p1": [
          -100,
          -150
        ],
        "p2": [
          -100,
          150
        ],
        "s1": [
          100,
          -150
        ],
        "tap": [
          100,
          0
        ],
        "s2": [
          100,
          150
        ]
      },
      "parameters": {
        "inductance": 4,
        "ratio": 1,
        "coupling": 0.99,
        "integration": "backwardEuler"
      }
    },
    "customTransformer": {
      "drawingScale": 3.125,
      "prefix": "T",
      "name": "Custom transformer (three windings)",
      "pins": {
        "p1a": [
          -100,
          -200
        ],
        "p1b": [
          -100,
          -100
        ],
        "p2a": [
          -100,
          0
        ],
        "p2b": [
          -100,
          200
        ],
        "sa": [
          100,
          -200
        ],
        "sb": [
          100,
          200
        ]
      },
      "parameters": {
        "inductance": 4,
        "coupling": 0.999,
        "turns1": 1,
        "turns2": 1,
        "turns3": 1,
        "integration": "backwardEuler"
      }
    },
    "transmissionLine": {
      "drawingScale": 3.125,
      "prefix": "TL",
      "name": "Transmission line",
      "pins": {
        "leftReturn": [
          -150,
          50
        ],
        "rightReturn": [
          150,
          50
        ],
        "left": [
          -150,
          -50
        ],
        "right": [
          150,
          -50
        ]
      },
      "parameters": {
        "delay": 0.001,
        "impedance": 75
      }
    },
    "counter": {
      "prefix": "U",
      "name": "Counter",
      "pins": {
        "clock": [
          -150,
          -150
        ],
        "reset": [
          -150,
          150
        ],
        "Q3": [
          150,
          -150
        ],
        "Q2": [
          150,
          -50
        ],
        "Q1": [
          150,
          50
        ],
        "Q0": [
          150,
          150
        ]
      },
      "parameters": {
        "highVoltage": 5,
        "initialValue": 0,
        "modulus": 0,
        "invertReset": true,
        "negativeEdge": false,
        "bits": 4,
        "upDown": false,
        "lsbFirst": false
      }
    },
    "latch": {
      "prefix": "U",
      "name": "Latch / register (4 bit)",
      "pins": {
        "I0": [
          -150,
          100
        ],
        "I1": [
          -150,
          0
        ],
        "I2": [
          -150,
          -100
        ],
        "I3": [
          -150,
          -200
        ],
        "O0": [
          150,
          100
        ],
        "O1": [
          150,
          0
        ],
        "O2": [
          150,
          -100
        ],
        "O3": [
          150,
          -200
        ],
        "load": [
          -150,
          200
        ]
      },
      "parameters": {
        "highVoltage": 5,
        "initialValue": 0,
        "edgeTriggered": true
      }
    },
    "halfAdder": {
      "prefix": "U",
      "name": "Half adder",
      "pins": {
        "sum": [
          150,
          -50
        ],
        "carry": [
          150,
          50
        ],
        "A": [
          -150,
          -50
        ],
        "B": [
          -150,
          50
        ]
      },
      "parameters": {
        "highVoltage": 5
      }
    },
    "fullAdder": {
      "prefix": "U",
      "name": "Adder (4 bit)",
      "pins": {
        "A0": [
          -150,
          -100
        ],
        "A1": [
          -150,
          -200
        ],
        "A2": [
          -150,
          -300
        ],
        "A3": [
          -150,
          -400
        ],
        "B0": [
          -150,
          300
        ],
        "B1": [
          -150,
          200
        ],
        "B2": [
          -150,
          100
        ],
        "B3": [
          -150,
          0
        ],
        "S0": [
          150,
          100
        ],
        "S1": [
          150,
          0
        ],
        "S2": [
          150,
          -100
        ],
        "S3": [
          150,
          -200
        ],
        "carryIn": [
          -150,
          400
        ],
        "carryOut": [
          150,
          -400
        ]
      },
      "parameters": {
        "highVoltage": 5
      }
    },
    "dFlipFlop": {
      "prefix": "U",
      "name": "D flip-flop",
      "pins": {
        "D": [
          -150,
          -100
        ],
        "clock": [
          -150,
          0
        ],
        "Q": [
          150,
          -100
        ],
        "Qn": [
          150,
          100
        ]
      },
      "parameters": {
        "highVoltage": 5,
        "initialState": false
      }
    },
    "jkFlipFlop": {
      "prefix": "U",
      "name": "JK flip-flop",
      "pins": {
        "J": [
          -150,
          -100
        ],
        "clock": [
          -150,
          0
        ],
        "K": [
          -150,
          100
        ],
        "Q": [
          150,
          -100
        ],
        "Qn": [
          150,
          100
        ]
      },
      "parameters": {
        "highVoltage": 5,
        "initialState": false,
        "positiveEdge": false
      }
    },
    "tFlipFlop": {
      "prefix": "U",
      "name": "T flip-flop",
      "pins": {
        "T": [
          -150,
          -100
        ],
        "clock": [
          -150,
          0
        ],
        "Q": [
          150,
          -100
        ],
        "Qn": [
          150,
          100
        ]
      },
      "parameters": {
        "highVoltage": 5,
        "initialState": false
      }
    },
    "capacitor": {
      "prefix": "C",
      "name": "Capacitor",
      "pins": {
        "a": [
          -100,
          0
        ],
        "b": [
          100,
          0
        ]
      },
      "parameters": {
        "capacitance": 0.000001,
        "initialVoltage": 0,
        "integration": "backwardEuler"
      }
    },
    "voltageSource": {
      "prefix": "V",
      "name": "DC source (2 terminals)",
      "pins": {
        "p": [
          0,
          -100
        ],
        "n": [
          0,
          100
        ]
      },
      "parameters": {
        "waveform": {
          "kind": "dc",
          "voltage": 5
        }
      }
    },
    "voltageRail": {
      "prefix": "V",
      "name": "DC source (1 terminal)",
      "pins": {
        "p": [
          0,
          0
        ]
      },
      "parameters": {
        "waveform": {
          "kind": "dc",
          "voltage": 5
        }
      }
    },
    "switch": {
      "prefix": "S",
      "name": "Switch",
      "pins": {
        "a": [
          -100,
          0
        ],
        "b": [
          100,
          0
        ]
      },
      "parameters": {
        "onResistance": 0,
        "momentary": false,
        "linkLabel": "",
        "iecSymbol": false,
        "closed": false
      }
    },
    "opamp": {
      "drawingScale": 0.5,
      "prefix": "U",
      "name": "Op-amp",
      "pins": {
        "plus": [
          -150,
          -50
        ],
        "minus": [
          -150,
          50
        ],
        "out": [
          150,
          0
        ]
      },
      "parameters": {
        "gain": 100000,
        "minOutput": -15,
        "maxOutput": 15
      }
    },
    "ground": {
      "prefix": "G",
      "name": "Ground",
      "pins": {
        "g": [
          0,
          0
        ]
      },
      "parameters": {}
    },
    "xnorGate": {
      "prefix": "U",
      "name": "XNOR gate",
      "pins": {
        "a": [
          -150,
          -50
        ],
        "b": [
          -150,
          50
        ],
        "out": [
          150,
          0
        ]
      },
      "parameters": {
        "highVoltage": 5,
        "inputCount": 2,
        "propagationDelay": 0,
        "schmittInputs": false,
        "invertInputs": false
      }
    },
    "ringCounter": {
      "prefix": "U",
      "name": "Ring counter",
      "pins": {
        "clock": [
          -500,
          100
        ],
        "reset": [
          500,
          200
        ],
        "Q0": [
          -400,
          -100
        ],
        "Q1": [
          -300,
          -100
        ],
        "Q2": [
          -200,
          -100
        ],
        "Q3": [
          -100,
          -100
        ],
        "Q4": [
          0,
          -100
        ],
        "Q5": [
          100,
          -100
        ],
        "Q6": [
          200,
          -100
        ],
        "Q7": [
          300,
          -100
        ],
        "Q8": [
          400,
          -100
        ],
        "Q9": [
          500,
          -100
        ],
        "inhibit": [
          -300,
          200
        ]
      },
      "parameters": {
        "highVoltage": 5,
        "bits": 10,
        "initialValue": 1,
        "invertReset": true,
        "clockInhibit": true
      }
    },
    "loadCounter": {
      "prefix": "U",
      "name": "Counter with load",
      "pins": {
        "Q3": [
          150,
          -100
        ],
        "Q2": [
          150,
          -50
        ],
        "Q1": [
          150,
          0
        ],
        "Q0": [
          150,
          50
        ],
        "I3": [
          -150,
          -100
        ],
        "I2": [
          -150,
          -50
        ],
        "I1": [
          -150,
          0
        ],
        "I0": [
          -150,
          50
        ],
        "clock": [
          -150,
          -150
        ],
        "clear": [
          -150,
          100
        ],
        "enableP": [
          -150,
          150
        ],
        "carry": [
          150,
          -150
        ],
        "load": [
          150,
          100
        ],
        "enableT": [
          150,
          150
        ]
      },
      "parameters": {
        "highVoltage": 5,
        "bits": 4,
        "initialValue": 0,
        "modulus": 0,
        "lsbFirst": false,
        "busMode": false
      }
    },
    "multiplexer": {
      "prefix": "U",
      "name": "Multiplexer",
      "pins": {
        "I0": [
          -100,
          -100
        ],
        "I1": [
          -100,
          -50
        ],
        "I2": [
          -100,
          0
        ],
        "I3": [
          -100,
          50
        ],
        "S0": [
          0,
          150
        ],
        "S1": [
          50,
          150
        ],
        "Q": [
          100,
          -100
        ]
      },
      "parameters": {
        "highVoltage": 5,
        "selectBits": 2,
        "invertedOutput": false,
        "strobePin": false
      }
    },
    "demultiplexer": {
      "prefix": "U",
      "name": "Demultiplexer",
      "pins": {
        "Q0": [
          100,
          -100
        ],
        "Q1": [
          100,
          -50
        ],
        "Q2": [
          100,
          0
        ],
        "Q3": [
          100,
          50
        ],
        "S0": [
          -50,
          150
        ],
        "S1": [
          0,
          150
        ],
        "input": [
          -100,
          -100
        ]
      },
      "parameters": {
        "highVoltage": 5,
        "selectBits": 2
      }
    },
    "adc": {
      "prefix": "U",
      "name": "Analog-to-digital converter",
      "pins": {
        "D0": [
          100,
          100
        ],
        "D1": [
          100,
          50
        ],
        "D2": [
          100,
          0
        ],
        "D3": [
          100,
          -50
        ],
        "input": [
          -50,
          -50
        ],
        "reference": [
          -50,
          100
        ]
      },
      "parameters": {
        "highVoltage": 5,
        "bits": 4,
        "lsbFirst": false
      }
    },
    "dac": {
      "prefix": "U",
      "name": "Digital-to-analog converter",
      "pins": {
        "D0": [
          -50,
          100
        ],
        "D1": [
          -50,
          50
        ],
        "D2": [
          -50,
          0
        ],
        "D3": [
          -50,
          -50
        ],
        "out": [
          100,
          -50
        ],
        "reference": [
          100,
          100
        ]
      },
      "parameters": {
        "highVoltage": 5,
        "bits": 4,
        "lsbFirst": false
      }
    },
    "sevenSegmentDecoder": {
      "prefix": "U",
      "name": "7-Segment decoder",
      "pins": {
        "a": [
          100,
          -150
        ],
        "b": [
          100,
          -100
        ],
        "c": [
          100,
          -50
        ],
        "d": [
          100,
          0
        ],
        "e": [
          100,
          50
        ],
        "f": [
          100,
          100
        ],
        "g": [
          100,
          150
        ],
        "I3": [
          -100,
          -150
        ],
        "I2": [
          -100,
          -100
        ],
        "I1": [
          -100,
          -50
        ],
        "I0": [
          -100,
          0
        ]
      },
      "parameters": {
        "highVoltage": 5,
        "segmentMode": 0,
        "blankPin": false,
        "blankOnF": false,
        "lsbFirst": false
      }
    },
    "phaseComparator": {
      "prefix": "U",
      "name": "Phase comparator",
      "pins": {
        "I1": [
          -50,
          0
        ],
        "I2": [
          -50,
          50
        ],
        "out": [
          100,
          0
        ]
      },
      "parameters": {
        "highVoltage": 5
      }
    },
    "analogMultiplexer": {
      "prefix": "U",
      "name": "Analog multiplexer",
      "pins": {
        "I0": [
          -100,
          -100
        ],
        "I1": [
          -100,
          -50
        ],
        "I2": [
          -100,
          0
        ],
        "I3": [
          -100,
          50
        ],
        "S0": [
          0,
          150
        ],
        "S1": [
          50,
          150
        ],
        "out": [
          100,
          -100
        ]
      },
      "parameters": {
        "selectBits": 2,
        "onResistance": 20,
        "offResistance": 10000000000,
        "threshold": 2.5
      }
    },
    "voltageControlledOscillator": {
      "prefix": "U",
      "name": "Voltage-controlled oscillator",
      "pins": {
        "input": [
          -50,
          -50
        ],
        "out": [
          -50,
          100
        ],
        "capA": [
          100,
          -50
        ],
        "capB": [
          100,
          0
        ],
        "resistor1": [
          100,
          50
        ],
        "resistor2": [
          100,
          100
        ]
      },
      "parameters": {
        "highVoltage": 5
      }
    },
    "monostable": {
      "prefix": "U",
      "name": "Monostable",
      "pins": {
        "trigger": [
          -50,
          0
        ],
        "Q": [
          100,
          0
        ],
        "Qn": [
          100,
          50
        ]
      },
      "parameters": {
        "highVoltage": 5,
        "retriggerable": false,
        "delay": 0.01
      }
    },
    "sipoShift": {
      "prefix": "U",
      "name": "Serial-in parallel-out shift register",
      "pins": {
        "data": [
          -250,
          0
        ],
        "clock": [
          -250,
          50
        ],
        "Q0": [
          -150,
          -100
        ],
        "Q1": [
          -100,
          -100
        ],
        "Q2": [
          -50,
          -100
        ],
        "Q3": [
          0,
          -100
        ],
        "Q4": [
          50,
          -100
        ],
        "Q5": [
          100,
          -100
        ],
        "Q6": [
          150,
          -100
        ],
        "Q7": [
          200,
          -100
        ]
      },
      "parameters": {
        "highVoltage": 5,
        "bits": 8,
        "initialValue": 0
      }
    },
    "pisoShift": {
      "prefix": "U",
      "name": "Parallel-in serial-out shift register",
      "pins": {
        "load": [
          -250,
          0
        ],
        "clock": [
          -250,
          50
        ],
        "out": [
          300,
          0
        ],
        "serial": [
          -250,
          -50
        ],
        "D7": [
          200,
          -100
        ],
        "D6": [
          150,
          -100
        ],
        "D5": [
          100,
          -100
        ],
        "D4": [
          50,
          -100
        ],
        "D3": [
          0,
          -100
        ],
        "D2": [
          -50,
          -100
        ],
        "D1": [
          -100,
          -100
        ],
        "D0": [
          -150,
          -100
        ]
      },
      "parameters": {
        "highVoltage": 5,
        "bits": 8,
        "initialValue": 0,
        "serialInput": true
      }
    },
    "sequenceGenerator": {
      "prefix": "U",
      "name": "Sequence generator",
      "pins": {
        "clock": [
          -50,
          0
        ],
        "Q": [
          100,
          50
        ],
        "reset": [
          -50,
          50
        ]
      },
      "parameters": {
        "highVoltage": 5,
        "sequence": "00000000",
        "playOnce": false,
        "resetPin": true
      }
    },
    "crossSwitch": {
      "name": "Crossover switch",
      "prefix": "S",
      "pins": {
        "inA": [
          -150,
          -50
        ],
        "outA": [
          150,
          -100
        ],
        "inB": [
          -150,
          50
        ],
        "outB": [
          150,
          100
        ]
      },
      "parameters": {
        "position": 0,
        "onResistance": 0,
        "momentary": false,
        "linkLabel": "",
        "iecSymbol": false
      }
    },
    "customLogic": {
      "name": "Custom logic",
      "prefix": "U",
      "pins": {
        "I0": [
          -50,
          0
        ],
        "I1": [
          -50,
          50
        ],
        "Q0": [
          100,
          0
        ]
      },
      "parameters": {
        "highVoltage": 5,
        "modelName": "Custom logic",
        "inputLabels": "A,B",
        "outputLabels": "Q",
        "rules": "11=1\n??=0",
        "initialOutputs": ""
      }
    },
    "sram": {
      "name": "Static RAM",
      "prefix": "U",
      "pins": {
        "write": [
          -50,
          -100
        ],
        "enable": [
          100,
          -100
        ],
        "A3": [
          -50,
          -50
        ],
        "A2": [
          -50,
          0
        ],
        "A1": [
          -50,
          50
        ],
        "A0": [
          -50,
          100
        ],
        "D3": [
          100,
          -50
        ],
        "D2": [
          100,
          0
        ],
        "D1": [
          100,
          50
        ],
        "D0": [
          100,
          100
        ]
      },
      "parameters": {
        "highVoltage": 5,
        "dataBits": 4,
        "lsbFirst": false,
        "addressBits": 4,
        "contents": "",
        "hexDisplay": false,
        "reloadOnReset": true
      }
    },
    "rom": {
      "name": "ROM",
      "prefix": "U",
      "pins": {
        "enable": [
          -50,
          -100
        ],
        "A3": [
          -50,
          -50
        ],
        "A2": [
          -50,
          0
        ],
        "A1": [
          -50,
          50
        ],
        "A0": [
          -50,
          100
        ],
        "D3": [
          100,
          -50
        ],
        "D2": [
          100,
          0
        ],
        "D1": [
          100,
          50
        ],
        "D0": [
          100,
          100
        ]
      },
      "parameters": {
        "highVoltage": 5,
        "dataBits": 4,
        "lsbFirst": false,
        "addressBits": 4,
        "contents": "",
        "hexDisplay": false,
        "reloadOnReset": true
      }
    },
    "busTransceiver": {
      "name": "Bus transceiver",
      "prefix": "U",
      "pins": {
        "enable": [
          -50,
          -100
        ],
        "direction": [
          100,
          -100
        ],
        "A3": [
          -50,
          0
        ],
        "A2": [
          -50,
          50
        ],
        "A1": [
          -50,
          100
        ],
        "A0": [
          -50,
          150
        ],
        "B3": [
          100,
          0
        ],
        "B2": [
          100,
          50
        ],
        "B1": [
          100,
          100
        ],
        "B0": [
          100,
          150
        ]
      },
      "parameters": {
        "highVoltage": 5,
        "dataBits": 4,
        "lsbFirst": false
      }
    }
  };
  const placementPresets = {
    "acSource": {
      "kind": "voltageSource",
      "name": "AC source (2 terminals)",
      "parameters": {
        "waveform": {
          "kind": "sine",
          "amplitude": 1,
          "frequency": 1000,
          "offset": 0
        }
      }
    },
    "squareRail": {
      "kind": "voltageRail",
      "name": "Square wave source (1 terminal)",
      "parameters": {
        "waveform": {
          "kind": "square",
          "amplitude": 5,
          "frequency": 40,
          "offset": 0,
          "dutyCycle": 0.5
        }
      }
    },
    "clockRail": {
      "kind": "voltageRail",
      "name": "Clock",
      "parameters": {
        "waveform": {
          "kind": "square",
          "amplitude": 2.5,
          "frequency": 100,
          "offset": 2.5,
          "dutyCycle": 0.5
        }
      }
    },
    "opampPlusTop": {
      "kind": "opamp",
      "name": "Op-amp (+ on top)"
    },
    "acRail": {
      "kind": "voltageRail",
      "name": "AC source (1 terminal)",
      "parameters": {
        "waveform": {
          "kind": "sine",
          "amplitude": 1,
          "frequency": 1000,
          "offset": 0
        }
      }
    },
    "negativeCurrentConveyor": {
      "kind": "currentConveyor",
      "name": "CCII−",
      "parameters": {
        "gain": -1
      }
    },
    "opampMinusTop": {
      "kind": "opamp",
      "name": "Op-amp (− on top)"
    }
  };
  // END GENERATED SYMBOL CATALOG
  const definitions={
    ...Object.fromEntries(Object.entries(outputSpecs).map(([kind,spec])=>[kind,{prefix:spec.prefix,name:spec.name,drawingScale:spec.drawingScale,pins:spec.pins,parameters:spec.parameters}])),
    ...basicDefinitions
  };
  // Public models copied from the bundled Falstad DiodeModel, excluding internal entries.
  const diodeModelSpecs = Object.freeze({
    'default': {saturationCurrent:1.7143528192808883e-7,seriesResistance:0,emissionCoefficient:2,breakdownVoltage:0},
    'spice-default': {saturationCurrent:1e-14,seriesResistance:0,emissionCoefficient:1,breakdownVoltage:0},
    'default-zener': {saturationCurrent:1.7143528192808883e-7,seriesResistance:0,emissionCoefficient:2,breakdownVoltage:5.6},
    'default-led': {saturationCurrent:93.2e-12,seriesResistance:.042,emissionCoefficient:3.73,breakdownVoltage:0},
    'default-optocoupler-led': {saturationCurrent:1.714e-7,seriesResistance:0,emissionCoefficient:4.077,breakdownVoltage:0},
    '1N5711': {saturationCurrent:315e-9,seriesResistance:2.8,emissionCoefficient:2.03,breakdownVoltage:70},
    '1N5712': {saturationCurrent:680e-12,seriesResistance:12,emissionCoefficient:1.003,breakdownVoltage:20},
    'BAT85': {saturationCurrent:2.076e-7,seriesResistance:2.326,emissionCoefficient:1.023,breakdownVoltage:33},
    '1N4004': {saturationCurrent:18.8e-9,seriesResistance:28.6e-3,emissionCoefficient:2,breakdownVoltage:400},
    '1N4148': {saturationCurrent:4.352e-9,seriesResistance:.6458,emissionCoefficient:1.906,breakdownVoltage:75}
  });
  const diodeModels = Object.freeze(Object.keys(diodeModelSpecs));
  const diodeKind=kind=>['diode','led','zener'].includes(kind);
  function resolveDiodeModel(model) {
    if(typeof model==='string') {
      if(!Object.hasOwn(diodeModelSpecs,model))throw new Error('Unknown diode model');
      return {...diodeModelSpecs[model]};
    }
    if(!model||typeof model!=='object'||Array.isArray(model))throw new Error('Invalid custom diode model');
    const keys=['name','mode','saturationCurrent','breakdownVoltage',...(model.mode==='simple'?['forwardVoltage','forwardCurrent']:['seriesResistance','emissionCoefficient'])];
    if(Object.keys(model).length!==keys.length||!keys.every(k=>Object.hasOwn(model,k))||
        !['simple','advanced'].includes(model.mode)||typeof model.name!=='string'||!model.name.trim()||model.name.length>80||/[\x00-\x1f]/.test(model.name)||diodeModels.includes(model.name))
      throw new Error('Custom diode models need a unique name and simple or advanced parameters');
    const positive=v=>Number.isFinite(v)&&v>0&&Number.isFinite(1/v);
    if(!positive(model.saturationCurrent)||!Number.isFinite(model.breakdownVoltage)||model.breakdownVoltage<0)
      throw new Error('Diode saturation current must be positive and breakdown voltage nonnegative');
    const emissionCoefficient=model.mode==='simple'?
      model.forwardVoltage/(Math.log1p(model.forwardCurrent/model.saturationCurrent)*.025865):model.emissionCoefficient;
    const seriesResistance=model.mode==='simple'?0:model.seriesResistance;
    if(model.mode==='simple'&&(!positive(model.forwardVoltage)||!positive(model.forwardCurrent)))
      throw new Error('Simple diode forward voltage and current must be positive');
    if(!positive(emissionCoefficient)||!Number.isFinite(seriesResistance)||seriesResistance<0||
        seriesResistance>0&&!Number.isFinite(1/seriesResistance)||
        !Number.isFinite(1/(emissionCoefficient*.025865))||
        !Number.isFinite(Math.log1p(1/model.saturationCurrent)*emissionCoefficient*.025865))
      throw new Error('Invalid diode series resistance or emission coefficient');
    return {saturationCurrent:model.saturationCurrent,seriesResistance,emissionCoefficient,breakdownVoltage:model.breakdownVoltage};
  }
  function validateDiodeParameters(kind,p) {
    if(!p||typeof p!=='object'||Array.isArray(p))throw new Error('Invalid diode parameters');
    const named=Object.hasOwn(p,'model');
    const keys=kind==='diode'?(named?['model']:[]):named?
      (kind==='led'?['model','maxCurrent','red','green','blue']:['model']):
      ['forwardVoltage',kind==='led'?'maxCurrent':'breakdownVoltage'];
    if(Object.keys(p).length!==keys.length||!keys.every(k=>Object.hasOwn(p,k)))throw new Error('Unexpected or missing diode parameters');
    if(named){const model=resolveDiodeModel(p.model);if(kind==='zener'&&model.breakdownVoltage<=0)throw new Error('Zener models require a positive breakdown voltage');}
    if(!named&&kind!=='diode'&&(!Number.isFinite(p.forwardVoltage)||p.forwardVoltage<=0||!Number.isFinite(p[kind==='led'?'maxCurrent':'breakdownVoltage'])||p[kind==='led'?'maxCurrent':'breakdownVoltage']<=0))throw new Error('Invalid legacy diode parameters');
    if(named&&kind==='led'&&(!Number.isFinite(p.maxCurrent)||p.maxCurrent<=0||!['red','green','blue'].every(k=>Number.isFinite(p[k])&&p[k]>=0&&p[k]<=1)))throw new Error('LED colors must be from 0 to 1 and brightness current positive');
    return structuredClone(p);
  }
  function diodeEditorParameters(kind,p) {
    if(Object.hasOwn(p,'model'))return structuredClone(p);
    if(kind==='diode')return {model:'default'};
    // Preserve the I/V curve of existing forward-voltage-based saved components.
    return {model:{name:'Imported '+kind+' '+p.forwardVoltage+(kind==='zener'?' / '+p.breakdownVoltage:''),mode:'simple',saturationCurrent:1/Math.expm1(p.forwardVoltage/(2*.025865)),breakdownVoltage:kind==='zener'?p.breakdownVoltage:0,forwardVoltage:p.forwardVoltage,forwardCurrent:1},
      ...(kind==='led'?{maxCurrent:p.maxCurrent,red:1,green:0,blue:0}:{})};
  }
  function validateSharedDiodeModels(components) {
    const models=new Map();
    for(const c of components){
      if(!diodeKind(c.kind))continue;
      validateDiodeParameters(c.kind,c.parameters);
      const model=c.parameters.model;
      if(!model||typeof model!=='object')continue;
      const definition=JSON.stringify([model.mode,...Object.entries(model).filter(([k])=>k!=='name').sort(([a],[b])=>a.localeCompare(b))]);
      if(models.has(model.name)&&models.get(model.name)!==definition)throw new Error('Conflicting definitions for diode model '+model.name);
      models.set(model.name,definition);
    }
  }
  const transistorModelFields = {
    saturationCurrent:{label:'Transport saturation current (IS) · A',default:1e-13,positive:true},
    reverseBeta:{label:'Reverse beta (BR)',default:1,positive:true},
    forwardEarlyVoltage:{label:'Forward Early voltage (VAF) · V (0 = disabled)',default:0},
    reverseEarlyVoltage:{label:'Reverse Early voltage (VAR) · V (0 = disabled)',default:0},
    forwardRollOff:{label:'Forward beta roll-off current (IKF) · A (0 = disabled)',default:0},
    reverseRollOff:{label:'Reverse beta roll-off current (IKR) · A (0 = disabled)',default:0},
    forwardEmissionCoefficient:{label:'Forward emission coefficient (NF)',default:1,positive:true},
    reverseEmissionCoefficient:{label:'Reverse emission coefficient (NR)',default:1,positive:true},
    beLeakageCurrent:{label:'B-E leakage saturation current (ISE) · A',default:0},
    beLeakageEmissionCoefficient:{label:'B-E leakage emission coefficient (NE)',default:1.5,positive:true},
    bcLeakageCurrent:{label:'B-C leakage saturation current (ISC) · A',default:0},
    bcLeakageEmissionCoefficient:{label:'B-C leakage emission coefficient (NC)',default:2,positive:true},
    beCapacitance:{label:'B-E zero-bias junction capacitance (CJE) · F',default:0},
    beJunctionPotential:{label:'B-E junction potential (VJE) · V',default:.75,positive:true},
    beGradingCoefficient:{label:'B-E grading coefficient (MJE)',default:.33,positive:true},
    bcCapacitance:{label:'B-C zero-bias junction capacitance (CJC) · F',default:0},
    bcJunctionPotential:{label:'B-C junction potential (VJC) · V',default:.75,positive:true},
    bcGradingCoefficient:{label:'B-C grading coefficient (MJC)',default:.33,positive:true},
    forwardTransitTime:{label:'Forward transit time (TF) · s',default:0},
    reverseTransitTime:{label:'Reverse transit time (TR) · s',default:0}
  };
  const transistorModels=['default','spice-default'];
  const transistorKind=kind=>['npn','pnp'].includes(kind);
  function resolveTransistorModel(model) {
    if(typeof model==='string') {
      if(!transistorModels.includes(model))throw new Error('Unknown transistor model');
      return {...Object.fromEntries(Object.entries(transistorModelFields).map(([k,f])=>[k,f.default])),saturationCurrent:model==='default'?1e-13:1e-16};
    }
    const fields=Object.keys(transistorModelFields);
    if(!model||typeof model!=='object'||Array.isArray(model)||Object.keys(model).length!==fields.length+1||
        !fields.every(k=>Object.hasOwn(model,k))||typeof model.name!=='string'||!model.name.trim()||model.name.length>80||/[\x00-\x1f]/.test(model.name)||transistorModels.includes(model.name))
      throw new Error('Invalid custom transistor model name or fields');
    for(const [key,field] of Object.entries(transistorModelFields)){
      const v=model[key];
      if(!Number.isFinite(v)||v<0||(field.positive&&v===0)||(v>0&&!Number.isFinite(1/v)))throw new Error('Invalid '+field.label);
    }
    return Object.fromEntries(fields.map(k=>[k,model[k]]));
  }
  function validateTransistorParameters(p) {
    const named=Object.hasOwn(p,'model'),keys=['beta',...(named?['model']:[]),...['swapTerminals','drawCircle'].filter(k=>Object.hasOwn(p,k))];
    if(Object.keys(p).length!==keys.length||!keys.every(k=>Object.hasOwn(p,k))||!Number.isFinite(p.beta)||p.beta<=0||!Number.isFinite(1/p.beta))throw new Error('Invalid transistor parameters');
    if(['swapTerminals','drawCircle'].some(k=>Object.hasOwn(p,k)&&typeof p[k]!=='boolean'))throw new Error('Invalid transistor swap option');
    if(named)resolveTransistorModel(p.model);
    return structuredClone(p);
  }
  function validateSharedTransistorModels(components) {
    const models=new Map();
    for(const c of components){
      if(!transistorKind(c.kind))continue;
      validateTransistorParameters(c.parameters);
      const m=c.parameters.model;
      if(!m||typeof m!=='object')continue;
      const definition=JSON.stringify(resolveTransistorModel(m));
      if(models.has(m.name)&&models.get(m.name)!==definition)throw new Error('Conflicting definitions for transistor model '+m.name);
      models.set(m.name,definition);
    }
  }
  const gateKind=kind=>['andGate','nandGate','orGate','norGate','xorGate','xnorGate'].includes(kind);
  function gateOffsets(count) {
    let i=-Math.floor(count/2);
    return Array.from({length:count},()=>{if(i===0&&count%2===0)i++;return 16*i++;});
  }
  function validateGateParameters(p) {
    const optional=['inputCount','propagationDelay','schmittInputs','invertInputs','initialOutputVoltage'];
    if(!p||Object.keys(p).some(k=>!['highVoltage',...optional].includes(k))||!Number.isFinite(p.highVoltage)||p.highVoltage<=0||
      !Number.isInteger(p.inputCount??2)||(p.inputCount??2)<1||(p.inputCount??2)>8||
      !Number.isFinite(p.propagationDelay??0)||(p.propagationDelay??0)<0||
      Object.hasOwn(p,'initialOutputVoltage')&&!Number.isFinite(p.initialOutputVoltage)||
      ['schmittInputs','invertInputs'].some(k=>Object.hasOwn(p,k)&&typeof p[k]!=='boolean'))throw new Error('Invalid gate input count, delay or logic parameters');
    return structuredClone(p);
  }
  const timerPostOffsets=Object.freeze([[-1,1],[-1,3],[-1,4],[1,-1],[1,5],[3,2],[3,1],[2,5]].map(Object.freeze));
  const conveyorPostOffsets=Object.freeze([[-1,0],[-1,2],[2,1]].map(Object.freeze));
  const displayChipKind=kind=>['decimalDisplay','instructionDisplay','sevenSegment','ledArray'].includes(kind);
  function displayChipLayout(kind,p){
    const dimension=(value,min)=>{
      if(!Number.isInteger(value)||value<min||value>16)throw new Error('Invalid display dimension');
      return value;
    };
    if(kind==='decimalDisplay'||kind==='instructionDisplay'){
      const rows=dimension(p.bitCount??4,1);
      const pins=Array.from({length:rows},(_,i)=>['I'+i,-1,p.lsbFirst?i:rows-1-i]);
      return {columns:3,rows,pins};
    }
    if(kind==='ledArray'){
      const columns=dimension(p.columns??8,2),rows=dimension(p.rows??8,2);
      const pins=[...Array.from({length:columns},(_,i)=>['C'+i,i,rows]),
        ...Array.from({length:rows},(_,i)=>['R'+i,-1,i])];
      return {columns,rows,pins};
    }
    const {segments,extra,diodeDirection}=p;
    if(![7,14,16].includes(segments)||![0,1,2].includes(extra)||![0,1,-1].includes(diodeDirection))
      throw new Error('Invalid segment display configuration');
    const activeCount=segments+(extra?1:0),count=activeCount+(diodeDirection?1:0);
    const left=Math.ceil(segments/2),rows=left+(count>left*2?1:0),columns=count===7?4:5;
    const pins=Array.from({length:activeCount},(_,i)=>{
      const name=i===segments?(extra===1?'dp':'colon'):String.fromCharCode(97+i);
      if(i<left)return [name,-1,i];
      return count===7?[name,1+i-left,rows]:[name,columns,i-left];
    });
    if(diodeDirection)pins.push(activeCount===7?['common',columns,activeCount-left]:['common',-1,left]);
    return {columns,rows,pins};
  }
  const discreteChips = {multiplexer:'184',demultiplexer:'185',adc:'167',dac:'166',sevenSegmentDecoder:'197',phaseComparator:'161',voltageControlledOscillator:'158',analogMultiplexer:'432',monostable:'194',sipoShift:'189',pisoShift:'186',sequenceGenerator:'188',customLogic:'208',sram:'413',rom:'436',busTransceiver:'BusTransceiver'};
  const discreteChipKind=kind=>Object.hasOwn(discreteChips,kind);
  const shiftChipKind=kind=>kind==='sipoShift'||kind==='pisoShift';
  const memoryChipKind=kind=>kind==='sram'||kind==='rom';
  const logicLabels=text=>text.split(',').map(pin=>pin.trim()).filter(Boolean);
  function logicRules(p){
    const inputs=logicLabels(p.inputLabels),outputs=logicLabels(p.outputLabels);
    if(inputs.length>16||outputs.length<1||outputs.length>16||[...inputs,...outputs].some(pin=>pin.length>24)||
      [p.inputLabels,p.outputLabels,p.modelName].some(s=>s.length>400||/[\x00-\x1f]/.test(s))||
      !p.modelName.trim()||p.rules.length>8192||p.rules.includes('\0')||
      p.initialOutputs&&(!/^[01]+$/.test(p.initialOutputs)||p.initialOutputs.length!==outputs.length))
      throw new Error('Invalid custom logic pins, name or initial outputs');
    const states=[];
    for(const row of p.rules.split(/\r?\n/)){
      const text=row.trim().replace(/ /g,'').toLowerCase();
      if(!text||text.startsWith('#'))continue;
      const [lhs,rhs,...rest]=text.split('=');
      if(rest.length||rhs===undefined||lhs.length<inputs.length||lhs.length>inputs.length+outputs.length||
        !/^[01?+a-z-]*$/.test(lhs)||rhs.length!==outputs.length||!/^[01_a-z]+$/.test(rhs))
        throw new Error('Invalid custom logic rule: '+row);
      states.push(rhs);
    }
    return states;
  }
  function memoryWords(p){
    if(p.contents.length>65536)throw new Error('Memory contents exceed 65536 characters');
    const words=new Map();
    const parse=text=>{
      if(/^0x[0-9a-f]+$/i.test(text))return Number.parseInt(text.slice(2),16);
      if(/^0b[01]+$/i.test(text))return Number.parseInt(text.slice(2),2);
      if(p.hexDisplay&&/^[0-9a-f]+$/i.test(text))return Number.parseInt(text,16);
      return !p.hexDisplay&&/^\d+$/.test(text)?Number(text):NaN;
    };
    for(const row of p.contents.split(/\r?\n/)){
      if(!row.trim())continue;
      const match=/^\s*([^\s:]+)\s*:\s*(\S.*?)\s*$/.exec(row);
      if(!match)throw new Error('Expected a memory address followed by its data');
      let address=parse(match[1]);
      for(const token of match[2].split(/\s+/)){
        const word=parse(token);
        if(!Number.isInteger(address)||address<0||address>=2**p.addressBits||!Number.isInteger(word)||word<0||word>=2**p.dataBits)
          throw new Error('Memory address or word is outside the configured width');
        words.set(address++,word);
      }
    }
    return words;
  }
  function validateDiscreteChip(kind,p){
    const defaults=definitions[kind].parameters;
    const optional=kind==='multiplexer'?['inputMode','dataBusWidth','busSelect']:kind==='rom'?['busMode']:[];
    if(!p||Object.keys(p).some(key=>!Object.hasOwn(defaults,key)&&!optional.includes(key))||Object.entries(defaults).some(([key,value])=>typeof p[key]!==typeof value)||
      (Object.hasOwn(defaults,'highVoltage')&&(!Number.isFinite(p.highVoltage)||p.highVoltage<=0))||
      (kind==='analogMultiplexer'&&(![p.onResistance,p.offResistance].every(r=>r>0&&Number.isFinite(r)&&Number.isFinite(1/r))||!Number.isFinite(p.threshold)))||
      (kind==='monostable'&&(!Number.isFinite(p.delay)||p.delay<=0))||
      (Object.hasOwn(p,'selectBits')&&(!Number.isInteger(p.selectBits)||p.selectBits<1||p.selectBits>6))||
      (Object.hasOwn(p,'bits')&&(!Number.isInteger(p.bits)||p.bits<(shiftChipKind(kind)?1:2)||p.bits>30))||
      (shiftChipKind(kind)&&(!Number.isInteger(p.initialValue)||p.initialValue<0||p.initialValue>=2**p.bits))||
      (kind==='sequenceGenerator'&&(p.sequence.length>4096||/[^01]/.test(p.sequence)))||
      (kind==='sevenSegmentDecoder'&&![0,1,2].includes(p.segmentMode)))throw new Error('Invalid '+definitions[kind].name+' settings');
    if(kind==='multiplexer'&&(![0,1,2].includes(p.inputMode??0)||
      (p.inputMode===1&&p.selectBits>5)||
      (Object.hasOwn(p,'dataBusWidth')&&(!Number.isInteger(p.dataBusWidth)||p.dataBusWidth<2||p.dataBusWidth>32))||
      (Object.hasOwn(p,'busSelect')&&typeof p.busSelect!=='boolean')))
      throw new Error('Invalid multiplexer bus settings');
    if(kind==='rom'&&Object.hasOwn(p,'busMode')&&typeof p.busMode!=='boolean')throw new Error('Invalid ROM bus mode');
    if(kind==='customLogic')logicRules(p);
    if(memoryChipKind(kind)||kind==='busTransceiver'){
      const widths=memoryChipKind(kind)?[p.addressBits,p.dataBits]:[p.dataBits];
      if(widths.some(bits=>!Number.isInteger(bits)||bits<2||bits>16))throw new Error('Chip width must be 2 to 16 bits');
      if(memoryChipKind(kind))memoryWords(p);
    }
    return {...p};
  }
  // Pin order follows the native ChipElm model. Column -1 and column count
  // are the west/east posts, and row count is the south post.
  function discreteChipLayout(kind,p){
    if(kind==='multiplexer'||kind==='demultiplexer'||kind==='analogMultiplexer'){
      const analog=kind==='analogMultiplexer',mux=kind!=='demultiplexer',count=2**p.selectBits,columns=p.selectBits+1,rows=p.inputMode===1?3:count+1;
      const data=p.inputMode===1?[['I',-1,0]]:Array.from({length:count},(_,i)=>mux?['I'+i,-1,i]:['Q'+i,columns,i,true]);
      const select=p.busSelect?[['S',0,rows]]:Array.from({length:p.selectBits},(_,i)=>['S'+i,i+(mux?1:0),rows]);
      const extra=mux?[
        [analog?'out':'Q',columns,0,!analog],
        ...(p.invertedOutput?[['Qn',columns,1,true]]:[]),
        ...(p.strobePin?[['strobe',0,rows]]:[]),
      ]:[['input',-1,0]];
      return {columns,rows,pins:[...data,...select,...extra]};
    }
    if(kind==='adc'||kind==='dac'){
      const adc=kind==='adc',side=adc?2:-1,other=adc?-1:2;
      const pins=Array.from({length:p.bits},(_,i)=>['D'+i,side,p.lsbFirst?i:p.bits-1-i,adc]);
      return {columns:2,rows:p.bits,pins:[...pins,[adc?'input':'out',other,0,!adc],['reference',other,p.bits-1]]};
    }
    if(kind==='sevenSegmentDecoder'){
      const count=[7,14,16][p.segmentMode];
      const outputs=Array.from({length:count},(_,i)=>[String.fromCharCode(97+i),3,i,true]);
      const inputs=Array.from({length:4},(_,i)=>['I'+(3-i),-1,p.lsbFirst?3-i:i]);
      return {columns:3,rows:count,pins:[...outputs,...inputs,...(p.blankPin?[['blank',-1,4]]:[])]};
    }
    if(kind==='customLogic'){
      const inputs=logicLabels(p.inputLabels),outputs=logicLabels(p.outputLabels);
      const triState=logicRules(p).some(word=>word.includes('_'));
      return {columns:2,rows:Math.max(inputs.length,outputs.length),pins:[
        ...inputs.map((_,i)=>['I'+i,-1,i]),...outputs.map((_,i)=>['Q'+i,2,i,!triState]),
      ]};
    }
    if(memoryChipKind(kind)||kind==='busTransceiver'){
      const transceiver=kind==='busTransceiver',ram=kind==='sram';
      if(kind==='rom'&&p.busMode)return {columns:2,rows:2,pins:[['enable',-1,0],['A',-1,1],['D',2,1]]};
      const rows=transceiver?p.dataBits+2:Math.max(p.addressBits,p.dataBits)+1;
      const posts=(name,bits,col)=>Array.from({length:bits},(_,i)=>[name+(bits-1-i),col,rows-bits+(p.lsbFirst?bits-1-i:i)]);
      const pins=transceiver?[['enable',-1,0],['direction',2,0]]:ram?[['write',-1,0],['enable',2,0]]:[['enable',-1,0]];
      return {columns:2,rows,pins:[...pins,...posts('A',transceiver?p.dataBits:p.addressBits,-1),...posts(transceiver?'B':'D',p.dataBits,2)]};
    }
    if(shiftChipKind(kind)){
      if(kind==='sipoShift')return {columns:p.bits+1,rows:3,pins:[
        ['data',-1,1],['clock',-1,2],
        ...Array.from({length:p.bits},(_,i)=>['Q'+i,i+1,-1,true]),
      ]};
      return {columns:p.bits+2,rows:3,pins:[
        ['load',-1,1],['clock',-1,2],['out',p.bits+2,1,true],...(p.serialInput?[['serial',-1,0]]:[]),
        ...Array.from({length:p.bits},(_,i)=>['D'+(p.bits-1-i),p.bits-i,-1]),
      ]};
    }
    if(kind==='sequenceGenerator')return {columns:2,rows:2,pins:[
      ['clock',-1,0],['Q',2,1,true],...(p.resetPin?[['reset',-1,1]]:[]),
    ]};
    if(kind==='voltageControlledOscillator')return {columns:2,rows:4,pins:[
      ['input',-1,0],['out',-1,3,true],['capA',2,0],['capB',2,1],['resistor1',2,2],['resistor2',2,3,true],
    ]};
    if(kind==='monostable')return {columns:2,rows:2,pins:[['trigger',-1,0],['Q',2,0,true],['Qn',2,1,true]]};
    return {columns:2,rows:2,pins:[['I1',-1,0],['I2',-1,1],['out',2,0,true]]};
  }
  function discreteChipAnchor({columns,rows}){
    return {column:Math.floor((columns-1)/2),row:Math.floor((rows-1)/2)};
  }
  const counterKind=kind=>['counter','ringCounter','loadCounter'].includes(kind);
  function counterWidth(kind,p){
    const bits=Object.hasOwn(p,'bits')?p.bits:4;
    if(!Number.isInteger(bits)||bits<(kind==='counter'?3:2)||bits>30)
      throw new Error('Unsupported counter width');
    return bits;
  }
  function validateCounterParameters(kind,p){
    const ring=kind==='ringCounter',binary=kind==='counter';
    const required=['highVoltage','initialValue',...(ring?['bits','invertReset','clockInhibit']:
      ['modulus',...(binary?['invertReset','negativeEdge']:['bits','lsbFirst'])])];
    const optional=binary?['bits','upDown','lsbFirst']:ring?[]:['busMode'];
    if(!p||required.some(key=>!Object.hasOwn(p,key))||
      Object.keys(p).some(key=>!required.includes(key)&&!optional.includes(key)))throw new Error('Invalid counter parameters');
    const limit=2**counterWidth(kind,p);
    const booleans=['invertReset','negativeEdge','upDown','lsbFirst','clockInhibit','busMode'];
    if(!Number.isFinite(p.highVoltage)||p.highVoltage<=0||
      !Number.isInteger(p.initialValue)||p.initialValue<0||p.initialValue>=limit||
      !ring&&(!Number.isInteger(p.modulus)||p.modulus<0||p.modulus>limit)||
      booleans.some(key=>Object.hasOwn(p,key)&&typeof p[key]!=='boolean'))
      throw new Error('Invalid counter width, voltage, initial outputs or modulus');
    return Object.fromEntries([...required,...optional].filter(key=>Object.hasOwn(p,key)).map(key=>[key,p[key]]));
  }
  // Native ChipElm post order and local grid positions. A column/row outside
  // the body is the end of a lead, including north/south posts on the ring.
  function counterLayout(kind,p){
    const bits=counterWidth(kind,p);
    if(kind==='ringCounter'){
      const columns=bits;
      const pins=[['clock',-1,1],['reset',columns-1,2],
        ...Array.from({length:bits},(_,n)=>['Q'+n,n,-1])];
      if(p.clockInhibit&&bits>=3)pins.push(['inhibit',1,2]);
      return {columns,rows:2,anchorColumn:Math.floor((columns-1)/2),anchorRow:0,pins};
    }
    const load=kind==='loadCounter',grouped=load&&p.busMode,bitRows=grouped?1:bits,rows=load?bitRows+3:bits;
    const bitRow=index=>(load?1:0)+(p.lsbFirst?bits-1-index:index);
    const bitPins=(prefix,column)=>grouped?[[prefix,column,1]]:Array.from({length:bits},(_,index)=>[prefix+(bits-1-index),column,bitRow(index)]);
    const pins=load?[...bitPins('Q',2),...bitPins('I',-1),['clock',-1,0],['clear',-1,bitRows+1],
      ['enableP',-1,bitRows+2],['carry',2,0],['load',2,bitRows+1],['enableT',2,bitRows+2]]:
      [['clock',-1,0],['reset',-1,bits-1],...bitPins('Q',2)];
    if(!load&&p.upDown)pins.push(['direction',-1,bits-2]);
    return {columns:2,rows,anchorColumn:.5,anchorRow:grouped?Math.floor((rows-1)/2):(rows-1)/2,pins};
  }
  const controlledSourceKind=kind=>['vcvs','vccs','ccvs','cccs'].includes(kind);
  const currentControlled=kind=>kind==='ccvs'||kind==='cccs';
  const controlledVoltageOutput=kind=>kind==='vcvs'||kind==='ccvs';
  function controlledSourcePosts(kind,count){
    const inputs=Array.from({length:count},(_,row)=>{
      const current=currentControlled(kind);
      const letter=String.fromCharCode(97+(current?Math.floor(row/2):row));
      return [letter+(current?(row%2?'Minus':'Plus'):''),-1,row];
    });
    return [...inputs,['outPlus',2,0],['outMinus',2,1]];
  }
  function validateControlledInputCount(kind,count){
    if(!Number.isInteger(count)||count<0||count>8||currentControlled(kind)&&count%2)
      throw new Error('Expected zero to eight input terminals, in pairs for current sensing');
  }
  // Check the native expression grammar before an import can replace the open
  // circuit. The worker parses and evaluates the expression with Falstad's Expr.
  const expressionOperators=[
    ['||'],['&&'],['|'],['&'],['=='],['<=','>=','!=','<','>'],['>>'],['+','-'],['*','/'],
  ];
  const expressionFunctions={
    sin:[1,1],cos:[1,1],asin:[1,1],acos:[1,1],atan:[1,1],sinh:[1,1],cosh:[1,1],tanh:[1,1],
    abs:[1,1],exp:[1,1],log:[1,1],sqrt:[1,1],tan:[1,1],tri:[1,1],saw:[1,1],floor:[1,1],ceil:[1,1],
    min:[2,Infinity],max:[2,Infinity],pwl:[5,Infinity],mod:[2,2],step:[1,2],select:[3,3],clamp:[3,3],pwr:[2,2],pwrs:[2,2],
  };
  function validateControlledExpression(source){
    const invalid=()=>{throw new Error('Invalid controlled-source output expression');};
    if(typeof source!=='string'||source.length>512||/[^ -~]/.test(source))invalid();
    const tokenPattern=/ *(\d+(?:\.\d*)?(?:e[+-]?\d+)?|\.\d+(?:e[+-]?\d+)?|[a-z]+|\|\||&&|==|!=|<=|>=|>>|[()+*/^?:,!<>|&-])/iy;
    const tokens=[],text=source.trim();
    while(tokenPattern.lastIndex<text.length){
      const match=tokenPattern.exec(text);
      if(!match)invalid();
      tokens.push(match[1].toLowerCase());
    }
    if(!tokens.length)return;
    let at=0,depth=0;
    const skip=token=>{
      if(tokens[at]!==token)return false;
      at++;
      return true;
    };
    const expect=token=>{if(!skip(token))invalid();};
    function nested(parse){
      if(++depth>32)invalid();
      parse();
      depth--;
    }
    function term(){
      if(skip('(')){nested(conditional);expect(')');return;}
      const token=tokens[at++];
      if(!token)invalid();
      if(/^(?:[a-i]|last[a-i]|d[a-i]dt|pi|t|timestep|lastoutput)$/.test(token)||
        /^[.0-9]/.test(token)&&Number.isFinite(Number(token)))return;
      if(!Object.hasOwn(expressionFunctions,token))invalid();
      const [min,max]=expressionFunctions[token];
      expect('(');
      let count=0;
      do{nested(conditional);count++;}while(skip(','));
      expect(')');
      if(count<min||count>max||token==='pwl'&&count%2!==1)invalid();
    }
    function unary(){
      skip('+');
      if(skip('!')||skip('-')){nested(unary);return;}
      term();
      while(skip('^'))term();
    }
    function binary(level){
      if(level===expressionOperators.length){unary();return;}
      binary(level+1);
      while(expressionOperators[level].includes(tokens[at])){
        at++;
        binary(level+1);
        if(level===4||level===5)break;
      }
    }
    function conditional(){
      binary(0);
      if(skip('?')){binary(0);expect(':');nested(conditional);}
    }
    conditional();
    if(at!==tokens.length)invalid();
  }
  function relayPostOffsets(poleCount,coilStyle){
    const offsets=[];
    for(let i=0;i<poleCount;i++){
      const y=-3*i;
      offsets.push([0,y],[1,y-1],[1,y+1]);
    }
    const side=coilStyle===2?1:0;
    offsets.push([side,2],coilStyle===0?[1,2]:[side,3]);
    return offsets;
  }
  const flipFlopKind=kind=>['dFlipFlop','jkFlipFlop','tFlipFlop'].includes(kind);
  function flipFlopLayout(kind,p) {
    if(kind==='jkFlipFlop')return [['J',-1,0],['clock',-1,1],['K',-1,2],['Q',2,0],['Qn',2,2],...(p.resetPin?[['reset',2,1]]:[])];
    return [[kind==='dFlipFlop'?'D':'T',-1,0],['Q',2,0],['Qn',2,p.setPin?1:2],['clock',-1,1],
      ...(p.setPin?[['reset',2,2],['set',-1,2]]:p.resetPin?[['reset',-1,2]]:[])];
  }
  function flipFlopParameters(kind,p){
    const required=['highVoltage','initialState',...(kind==='jkFlipFlop'?['positiveEdge']:[])];
    const options=['resetPin',...(kind==='jkFlipFlop'?[]:['setPin']),...(kind==='tFlipFlop'?[]:['invertReset'])];
    if(!Number.isFinite(p?.highVoltage)||p.highVoltage<=0||typeof p.initialState!=='boolean'||
      kind==='jkFlipFlop'&&typeof p.positiveEdge!=='boolean'||Object.keys(p).some(key=>!required.includes(key)&&(!options.includes(key)||typeof p[key]!=='boolean')))
      throw new Error('Invalid flip-flop parameters');
    return Object.fromEntries([...required,...options.filter(key=>p[key])].map(key=>[key,p[key]]));
  }
  function componentPins(component, definition=definitions[component.kind]) {
    const kind=component.kind,p=component.parameters||{};
    if(kind==='subcircuit'&&p.ports){
      const left=Math.floor((p.columns-1)/2),top=Math.floor((p.rows-1)/2);
      const pitch=50*definitions.subcircuit.drawingScale;
      return Object.fromEntries(p.ports.map(({side,position},i)=>[
        `p${i}`,[[position,-1],[position,p.rows],[-1,position],[p.columns,position]][side].map((value,axis)=>pitch*(value-(axis?top:left))),
      ]));
    }
    if(flipFlopKind(kind)&&(p.resetPin||p.setPin))return Object.fromEntries(flipFlopLayout(kind,p).map(([pin,column,row])=>[pin,[column<0?-150:150,(row-1)*100]]));
    if(kind==='busSplitter'){
      const bits=busWidth(p.bits);
      const top=-50*Math.floor((bits-1)/2);
      return {bus:[-150,top],...Object.fromEntries(Array.from({length:bits},(_,i)=>['B'+i,[150,top+50*(bits-1-i)]]))};
    }
    if(kind==='instructionDisplay'&&p.busMode)return {bus:[-150,0]};
    if(kind==='fullAdder'&&p.busMode)return Object.fromEntries(fullAdderBusPosts.map(([pin,column,row])=>[pin,[column<0?-150:150,(row-1)*50]]));
    if(displayChipKind(kind)){
      const {columns,rows,pins}=displayChipLayout(kind,p);
      const bitDisplay=kind==='decimalDisplay'||kind==='instructionDisplay';
      if(bitDisplay&&rows===4&&!p.lsbFirst)return definition.pins;
      return Object.fromEntries(pins.map(([name,column,row])=>{
        if(bitDisplay)return [name,[-150,100*(row-(rows-1)/2)]];
        if(kind==='ledArray')return [name,[
          column<0?-50*(columns+2):100*(column-(columns-1)/2),
          row===rows?50*(rows+2):100*(row-(rows-1)/2),
        ]];
        return [name,[100*(column-(columns-1)/2),100*(row-(rows-1)/2)]];
      }));
    }
    if(discreteChipKind(kind)){
      const layout=discreteChipLayout(kind,validateDiscreteChip(kind,p));
      const {column,row}=discreteChipAnchor(layout);
      return Object.fromEntries(layout.pins.map(([name,x,y])=>[name,[50*(x-column),50*(y-row)]]));
    }
    if(counterKind(kind)){
      const {anchorColumn,anchorRow,pins}=counterLayout(kind,p);
      return Object.fromEntries(pins.map(([name,column,row])=>[name,[
        kind==='ringCounter'?(column-anchorColumn)*100:column===-1?-150:150,
        (row-anchorRow)*(kind==='loadCounter'?50:100),
      ]]));
    }
    if(controlledSourceKind(kind)){
      validateControlledInputCount(kind,p.inputCount);
      return Object.fromEntries(controlledSourcePosts(kind,p.inputCount).map(([pin,column,row])=>[pin,[column===-1?-100:100,50*row]]));
    }
    if(kind==='relay'){
      if(!Number.isInteger(p.poleCount)||p.poleCount<1||p.poleCount>4)throw new Error('Invalid relay pole count');
      const pins=Array.from({length:p.poleCount},(_,i)=>['common','nc','no'].map(name=>name+(i+1))).flat();
      pins.push('coilA','coilB');
      return Object.fromEntries(relayPostOffsets(p.poleCount,p.coilStyle).map(([x,y],i)=>[pins[i],[(x-.5)*200,y*50]]));
    }
    if(kind==='timer555'){
      const pins={...definition.pins};
      if(!p.groundPin){
        delete pins.ground;
        if(!p.resetPin)delete pins.reset;
      }
      return pins;
    }
    if(gateKind(kind)) {
      if(!Number.isInteger(p.inputCount??2)||(p.inputCount??2)<1||(p.inputCount??2)>8)throw new Error('Gate input count must be 1 to 8');
      if((p.inputCount??2)===2)return definition.pins;
      const count=p.inputCount??2,{a,b,out}=definition.pins;
      const pitch=b[1]-a[1];
      const inputs=Array.from({length:count},(_,i)=>[String.fromCharCode(97+i),[a[0],out[1]+(i-(count-1)/2)*pitch]]);
      return {...Object.fromEntries(inputs),out};
    }
    if(kind==='spdtSwitch'&&(p.throwCount??2)!==2){
      const count=p.throwCount;
      if(!Number.isInteger(count)||count<2||count>10)throw new Error('Invalid throw count');
      return {common:definition.pins.common,...Object.fromEntries(Array.from({length:count},(_,i)=>[i<2?['a','b'][i]:'throw'+(i+1),[definition.pins.a[0],50*(i-Math.floor((count-1)/2))]]))};
    }
    if(kind==='dpdtSwitch'&&(p.poleCount??2)!==2){
      if(!Number.isInteger(p.poleCount)||p.poleCount<1||p.poleCount>8)throw new Error('Invalid pole count');
      const spacing=definition.pins.common2[1]-definition.pins.common1[1];
      return Object.fromEntries(Array.from({length:p.poleCount},(_,i)=>['common','a','b'].map(name=>{
        const pin=i<2?definition.pins[name+(i+1)]:[definition.pins[name+'1'][0],definition.pins[name+'1'][1]+i*spacing];
        return [name+(i+1),pin];
      })).flat());
    }
    if((kind==='opampReal'||kind==='comparator'||kind==='nortonAmp')&&p.swapInputs)
      return {...definition.pins,minus:definition.pins.plus,plus:definition.pins.minus};
    if(transistorKind(kind)&&p.swapTerminals){const pins=definition.pins;return {...pins,collector:pins.emitter,emitter:pins.collector};}
    if(kind==='transformer'&&p.reverseSecondary){const pins=definition.pins;return {...pins,s1:pins.s2,s2:pins.s1};}
    if(mosfetKind(kind)) {
      const pins={...definition.pins};
      if(p.swapTerminals){const source=pins.source;pins.source=pins.drain;pins.drain=source;}
      if(activeBody(p))pins.body=pins.source.map((value,index)=>(value+pins.drain[index])/2);
      return pins;
    }
    return definition.pins;
  }
  function componentModel(component) {
    const model=simulationModels[component.kind];
    if(flipFlopKind(component.kind))return {...model,postOrder:flipFlopLayout(component.kind,component.parameters??{}).map(([pin])=>pin)};
    if(component.kind==='subcircuit'){
      const pins=Object.keys(componentPins(component));
      return {...model,pins,postOrder:pins};
    }
    if(component.kind==='busSplitter'||['instructionDisplay','fullAdder'].includes(component.kind)&&component.parameters.busMode){const pins=Object.keys(componentPins(component));return {...model,pins,postOrder:pins};}
    if(discreteChipKind(component.kind)||displayChipKind(component.kind)||counterKind(component.kind)||controlledSourceKind(component.kind)||gateKind(component.kind)||mosfetKind(component.kind)||['spdtSwitch','dpdtSwitch','timer555','relay'].includes(component.kind)){const pins=Object.keys(componentPins(component));return {...model,pins,postOrder:pins};}
    return model;
  }
  function busWidth(width) {
    if(!Number.isInteger(width)||width<2||width>32)throw new Error('Bus width must be 2 to 32 bits');
    return width;
  }
  const fullAdderBusPosts=Object.freeze([['A',-1,0],['B',-1,1],['S',2,2],['carryIn',-1,2],['carryOut',2,0]].map(Object.freeze));
  function busPins(component) {
    const {kind,parameters:p}=component;
    if(kind==='subcircuit')return Object.fromEntries((p.ports??[]).flatMap(({width},i)=>width>1?[[`p${i}`,width]]:[]));
    if(kind==='busInput'||kind==='busSplitter')return {bus:busWidth(p.bits)};
    if(kind==='instructionDisplay'&&p.busMode)return {bus:p.bitCount??4};
    if(kind==='loadCounter'&&p.busMode)return {Q:p.bits,I:p.bits};
    if(kind==='fullAdder'&&p.busMode)return {A:4,B:4,S:4};
    if(kind==='rom'&&p.busMode)return {A:p.addressBits,D:p.dataBits};
    if(kind==='multiplexer'){
      const pins=p.busSelect&&p.selectBits>1?{S:p.selectBits}:{};
      if(p.inputMode===1)pins.I=2**p.selectBits;
      if(p.inputMode===2){
        const width=p.dataBusWidth??4;
        for(let i=0;i<2**p.selectBits;i++)pins['I'+i]=width;
        pins.Q=width;
        if(p.invertedOutput)pins.Qn=width;
      }
      return pins;
    }
    return {};
  }
  function pinWidth(component,pinId) { return busPins(component)[pinId]??1; }
  const mosfetKind=kind=>['nmos','pmos'].includes(kind);
  const mosfetOptions={bodyDiode:true,bodyTerminal:false,showBulk:true,digitalSymbol:false,showBodyDiode:false,swapTerminals:false};
  const activeBody=p=>p.bodyDiode===true&&p.bodyTerminal===true&&p.showBulk!==false&&!p.digitalSymbol;
  function validateMosfetParameters(p) {
    if(!p||Object.keys(p).some(k=>!['threshold','beta',...Object.keys(mosfetOptions)].includes(k))||
      !Number.isFinite(p.threshold)||!Number.isFinite(p.beta)||p.beta<=0||!Number.isFinite(1/p.beta)||
      Object.keys(mosfetOptions).some(k=>Object.hasOwn(p,k)&&typeof p[k]!=='boolean'))throw new Error('Invalid MOSFET parameters');
    return structuredClone(p);
  }
  const switchKind=kind=>['switch','pushSwitch','spdtSwitch','dpdtSwitch','mbbSwitch','crossSwitch'].includes(kind);
  function switchDefaults(kind){return {onResistance:0,momentary:kind==='pushSwitch',linkLabel:'',iecSymbol:false,
    ...(kind==='spdtSwitch'?{group:0,throwCount:2,centerOff:false}:kind==='mbbSwitch'?{group:0}:kind==='dpdtSwitch'?{poleCount:2}:{})};}
  const switchPositionCount=c=>c.kind==='spdtSwitch'?((c.parameters.centerOff??false)&&(c.parameters.throwCount??2)===2?3:c.parameters.throwCount??2):c.kind==='mbbSwitch'?4:c.kind==='logicInput'&&c.parameters.mode==='ternary'?3:2;
  const momentary=c=>c?.kind==='logicInput'?c.parameters.momentary===true:switchKind(c?.kind)&&(c.parameters.momentary??c.kind==='pushSwitch');
  function validateSwitchParameters(kind,p){
    const defaults=switchDefaults(kind),state=kind==='switch'?'closed':kind==='pushSwitch'?'normallyClosed':'position';
    if(!p||Object.keys(p).some(k=>![state,...Object.keys(defaults)].includes(k)))throw new Error('Unexpected switch parameters');
    const v={...defaults,...p},positive=v=>Number.isFinite(v)&&v>=0&&(v===0||Number.isFinite(1/v));
    if(!positive(v.onResistance)||typeof v.momentary!=='boolean'||typeof v.iecSymbol!=='boolean'||
      typeof v.linkLabel!=='string'||v.linkLabel.length>80||/[\x00-\x1f]/.test(v.linkLabel)||
      (['switch','pushSwitch'].includes(kind)?typeof v[state]!=='boolean':!Number.isInteger(v.position)||v.position<0||v.position>=switchPositionCount({kind,parameters:v})))throw new Error('Invalid switch state, resistance, label or shortcut');
    if(kind==='spdtSwitch'&&(!Number.isInteger(v.throwCount)||v.throwCount<2||v.throwCount>10||typeof v.centerOff!=='boolean'||v.throwCount>2&&v.momentary))throw new Error('Switch requires 2 to 10 throws; momentary operation requires 2 throws');
    if(kind==='dpdtSwitch'&&(!Number.isInteger(v.poleCount)||v.poleCount<1||v.poleCount>8))throw new Error('Switch requires 1 to 8 poles');
    if(['spdtSwitch','mbbSwitch'].includes(kind)&&(!Number.isInteger(v.group)||v.group<0||v.group>1000))throw new Error('Switch group must be from 0 to 1000');
    return structuredClone(p);
  }
  function switchPairs(c){
    const p=c.pins,v=c.parameters;
    if(c.kind==='spdtSwitch')return (v.centerOff??false)&&(v.throwCount??2)===2&&v.position===2?[]:[[p.common,p[v.position<2?['a','b'][v.position]:'throw'+(v.position+1)]]];
    if(c.kind==='dpdtSwitch')return Array.from({length:v.poleCount??2},(_,i)=>[p['common'+(i+1)],p[(v.position===0?'a':'b')+(i+1)]]);
    if(c.kind==='crossSwitch')return v.position===0?[[p.inA,p.outA],[p.inB,p.outB]]:[[p.inA,p.outB],[p.inB,p.outA]];
    if(c.kind==='mbbSwitch')return v.position%2?[[p.common,p.a],[p.common,p.b]]:[[p.common,v.position===0?p.a:p.b]];
    return [];
  }
  function switchPostPoints(c,x){
    const v=c.parameters;
    if(c.kind==='spdtSwitch'){
      const count=v.throwCount??2;
      return [[x,32],...Array.from({length:count},(_,i)=>[x+64,count===2?(i===0?16:48):32+16*(i-Math.floor((count-1)/2))])];
    }
    if(c.kind==='dpdtSwitch')return Array.from({length:v.poleCount??2},(_,i)=>[[x,32+i*48],[x+64,48+i*48],[x+64,16+i*48]]).flat();
    if(c.kind==='crossSwitch')return [[x,32],[x+112,16],[x,80],[x+112,96]];
    if(c.kind==='mbbSwitch')return [[x,32],[x+64,16],[x+64,48]];
    return null;
  }
  const graphic=kind=>['text','box','line'].includes(kind);
  function validateOutput(component,timeStep){
    const spec=outputSpecs[component.kind],fields=Object.keys(spec.fields),raw=component.parameters;
    if(!raw||typeof raw!=='object'||Array.isArray(raw))throw new Error('Invalid component parameters');
    const p={...Object.fromEntries(Object.entries(spec.fields).filter(([,f])=>f.optional).map(([k,f])=>[k,f.default])),...raw};
    if(!p||typeof p!=='object'||Array.isArray(p)||Object.keys(p).length!==fields.length||!fields.every(k=>Object.hasOwn(p,k)))throw new Error('Unexpected or missing '+component.kind+' parameters');
    for(const [key,f] of Object.entries(spec.fields)){
      const v=p[key];
      if(f.choices&&!f.choices.includes(v))throw new Error('Invalid '+f.label);
      if(f.type==='string'){if(typeof v!=='string'||v.length>f.maxLength||v.includes('\0'))throw new Error('Invalid '+f.label);}
      else if(f.type==='boolean'){if(typeof v!=='boolean')throw new Error('Invalid '+f.label);}
      else if(!Number.isFinite(v)||(f.integer&&!Number.isInteger(v))||(f.min!==undefined&&v<f.min)||(f.max!==undefined&&v>f.max)||(f.exclusiveMin!==undefined&&v<=f.exclusiveMin))throw new Error('Invalid '+f.label);
    }
    if(component.kind==='gyrator'&&!Number.isFinite(1/p.resistance))throw new Error('Invalid gyration resistance');
    if(component.kind==='crystal'&&(![p.parallelCapacitance,p.seriesCapacitance,p.inductance,p.resistance].every(x=>Number.isFinite(1/x))||
      !Number.isFinite(timeStep/p.inductance)||[p.parallelCapacitance,p.seriesCapacitance].some(x=>!Number.isFinite(x*2/timeStep)||!Number.isFinite(timeStep/(2*x)))))
      throw new Error('Invalid crystal equivalent-circuit values');
    if(component.kind==='tristateBuffer'&&(![p.onResistance,p.offResistance].every(r=>Number.isFinite(1/r))||
      p.pulldownResistance>0&&!Number.isFinite(1/p.pulldownResistance)))throw new Error('Invalid tristate buffer resistance');
    if(controlledSourceKind(component.kind)){
      validateControlledInputCount(component.kind,p.inputCount);
      validateControlledExpression(p.expression);
    }
    if(component.kind==='ota'&&(!(p.positiveSupply>p.negativeSupply)||!Number.isFinite(p.positiveSupply-p.negativeSupply)))
      throw new Error('Invalid OTA supply range');
    if(component.kind==='opampReal'&&(!Number.isFinite(1/p.slewRate)||!Number.isFinite(1/p.currentLimit)||
      !Number.isFinite(p.currentLimit/.0231*100)||!Number.isFinite(30e-12*.6/p.slewRate)))
      throw new Error('Invalid real op amp settings');
    if(['relayCoil','relayContact','timeDelayRelay','motorProtectionSwitch'].includes(component.kind)){
      if(['coilResistance','onResistance','offResistance','resistance','inductance','i2t'].some(key=>Object.hasOwn(p,key)&&!Number.isFinite(1/p[key]))||
        (Object.hasOwn(p,'label')&&/[\x00-\x1f]/.test(p.label))||
        (component.kind==='relayCoil'&&(!Number.isFinite(timeStep/p.inductance)||!Number.isFinite(timeStep*p.initialCoilCurrent/p.inductance))))
        throw new Error('Invalid relay or motor protection parameters');
    }
    if(component.kind==='relay'&&(['inductance','onResistance','offResistance','coilResistance','onCurrent','offCurrent'].some(key=>!Number.isFinite(1/p[key]))||
      !Number.isFinite(timeStep/p.inductance)||(p.switchingTime>0&&!Number.isFinite(timeStep/p.switchingTime))))
      throw new Error('Invalid relay electrical parameters');
    if(component.kind==='variableVoltage'&&(p.minVoltage===p.maxVoltage||!Number.isFinite(p.maxVoltage-p.minVoltage)||p.voltage<Math.min(p.minVoltage,p.maxVoltage)||p.voltage>Math.max(p.minVoltage,p.maxVoltage)))throw new Error('Voltage must lie between distinct source endpoints');
    if (component.kind==='sweepSource') {
      const {minFrequency:min,maxFrequency:max,sweepTime:duration,logarithmic}=p;
      if (!(max>=min && Number.isFinite(2*Math.PI*max) && duration>=timeStep) ||
          (logarithmic ? !Number.isFinite(max/min) || !Number.isFinite(Math.pow(max/min,timeStep/duration)*max) :
            !Number.isFinite(timeStep*(max-min)/duration+max)))
        throw new Error('Sweep requires ordered frequencies, a finite sweep rate and a duration of at least one timestep');
    }
    if (component.kind==='amSource'||component.kind==='fmSource') {
      if (!Number.isFinite(2*Math.PI*(p.carrierFrequency+(p.deviation??0))) ||
          !Number.isFinite(2*Math.PI*p.signalFrequency)) throw new Error('Invalid modulation frequency');
    }
    if (component.kind==='noiseSource'&&(!Number.isFinite(p.offset+p.amplitude)||!Number.isFinite(p.offset-p.amplitude)))
      throw new Error('Noise voltage range must be finite');
    if (['schmittTrigger','invertingSchmittTrigger'].includes(component.kind)&&
        (!(p.lowerThreshold<p.upperThreshold)||!(p.lowVoltage<p.highVoltage)||!Number.isFinite(p.highVoltage-p.lowVoltage)))
      throw new Error('Schmitt trigger thresholds and output levels must be ordered');
    if (['sparkGap','diac','memristor'].includes(component.kind)&&
        (p.offResistance<p.onResistance || !Number.isFinite(1/p.onResistance) || !Number.isFinite(1/p.offResistance)))
      throw new Error('Expected positive, ordered on and off resistances');
    if (['sparkGap','diac'].includes(component.kind)&&!Number.isFinite(1/p.breakdownVoltage))
      throw new Error('Invalid breakdown voltage');
    if (component.kind==='memristor'&&(p.initialDopedWidth>p.totalWidth||!Number.isFinite(1/p.totalWidth)||
        !Number.isFinite(timeStep*p.mobility*p.onResistance/p.totalWidth)))
      throw new Error('Invalid memristor width or mobility');
    if (component.kind==='fuse'&&(!Number.isFinite(1/p.resistance)||!Number.isFinite(1/p.i2t)))
      throw new Error('Invalid fuse resistance or melting I²t');
    if (component.kind==='thermistor') {
      const {resistance25:r25,resistance50:r50,minTemperature:min,maxTemperature:max}=p;
      const beta=(Math.log(r25)-Math.log(r50))/(1/298.15-1/323.15);
      const resistance=t=>r25*Math.exp(beta*(1/(Math.round(t)+273.15)-1/298.15));
      if (!(r25>r50 && max>min && Number.isFinite(max-min) && Number.isFinite(1/r25) && Number.isFinite(1/r50) &&
          resistance(max)>=.5 && Number.isFinite(resistance(min))))
        throw new Error('Thermistor needs ordered resistance and temperature values with positive resistance throughout');
    }
    if (['scr','triac'].includes(component.kind)&&
        ![p.triggerCurrent,p.holdingCurrent,p.gateResistance].every(v=>Number.isFinite(1/v)))
      throw new Error('Invalid thyristor current or gate resistance');
    if (component.kind==='varactor'&&(!Number.isFinite(1/p.capacitance)||!Number.isFinite(timeStep/p.capacitance)))
      throw new Error('Invalid varactor capacitance');
    if (component.kind==='triode'&&(!Number.isFinite(1/p.mu)||!Number.isFinite(1/p.kg1)))
      throw new Error('Invalid triode parameters');
    if(component.kind==='labeledNode'&&!p.name.trim())throw new Error('Enter a net name');
    if(component.kind==='busInput'&&(p.value>=2**p.bits||!Number.isFinite(p.highVoltage-p.lowVoltage)))throw new Error('Bus input value or voltage is out of range');
    if(component.kind==='voltmeter'&&p.resistance!==0&&!Number.isFinite(1/p.resistance))throw new Error('Invalid meter resistance');
    if(component.kind==='audioOutput'&&(Math.floor(p.duration*p.sampleRate)<1||p.duration*p.sampleRate>1000000||timeStep>1/p.sampleRate))throw new Error('Audio capture needs 1 to 1000000 samples and a timestep no larger than its sample period');
    if(component.kind==='threePhaseMotor'&&(!Number.isFinite(p.statorInductance*p.rotorInductance)||p.statorInductance*p.rotorInductance<=p.mutualInductance*p.mutualInductance))throw new Error('Motor inductance matrix must be positive definite');
    if(component.kind==='instructionDisplay')for(const line of p.lookup.split('\n').filter(line=>line.trim())){
      const match=/^\s*(0x[0-9a-f]+|\d+)(?:\s*-\s*(0x[0-9a-f]+|\d+))?\s*=(.*)$/i.exec(line);
      if(!match||Number(match[1])>65535||Number(match[2]??match[1])>65535||Number(match[2]??match[1])<Number(match[1]))throw new Error('Lookup entries must use values/ranges from 0 to 65535');
    }
    return Object.fromEntries(fields.map(key=>[key,p[key]]));
  }

  const waveformNames = { dc: 'DC', sine: 'Sine', square: 'Square', triangle: 'Triangle', sawtooth: 'Sawtooth', pulse: 'Pulse' };
  function createSubcircuitParameters(title='Subcircuit',left=['In'],right=['Out']) {
    const labels=[...left,...right];
    if(!title.trim()||title.length>80||left.length>32||right.length>32||
      labels.some(label=>!label.trim()||label.length>80)||new Set(labels).size!==labels.length)
      throw new Error('Enter a name and unique terminal names, with up to 32 terminals on each side');
    const ports=labels.map((label,i)=>({label,side:i<left.length?2:3,position:i<left.length?i:i-left.length,width:1,terminal:`port-${i+1}`}));
    const components=ports.map(({label,terminal})=>({id:terminal,kind:'labeledNode',modelVersion:1,parameters:{name:label,scope:'hierarchical'}}));
    const poses=Object.fromEntries(ports.map(({side,position,terminal})=>[terminal,{x:side===2?0:600,y:100*position,rotation:side===2?180:0,mirror:false}]));
    return {columns:3,rows:Math.max(2,left.length,right.length),ports,circuit:{
      schemaVersion:1,id:`subcircuit:${title}`,title,electrical:{components,junctions:[],wires:[]},
      layout:{components:poses,junctions:{},wires:{}},probes:[],simulation:{timeStep:5e-6},
    }};
  }

  const placementDefinitions = {
    ...definitions,
    ...Object.fromEntries([['local','Local label'],['hierarchical','Hierarchical label'],['global','Global label']].map(([scope,name])=>[
      scope+'Label',{...definitions.labeledNode,kind:'labeledNode',name,parameters:{name:definitions.labeledNode.parameters.name,scope}}
    ])),
    subcircuit:{...definitions.subcircuit,parameters:createSubcircuitParameters()},
    ...Object.fromEntries(Object.entries(placementPresets).map(([key,preset])=>[key,{
      ...definitions[preset.kind],...preset
    }]))
  };
  function validDutyCycle(value) {
    return Number.isFinite(value) && value >= 0 && value <= 1;
  }
  function validWaveform(w) {
    return w?.kind === 'dc' ? Number.isFinite(w.voltage) : ['sine', 'square', 'triangle', 'sawtooth', 'pulse'].includes(w?.kind) &&
      Number.isFinite(w.amplitude) && (w.kind !== 'sine' || w.amplitude >= 0) && Number.isFinite(w.frequency) && w.frequency > 0 && Number.isFinite(2 * Math.PI * w.frequency) &&
      (!Object.hasOwn(w,'phase')||Number.isFinite(w.phase)) && Number.isFinite(w.offset) && Number.isFinite(w.offset + w.amplitude) && Number.isFinite(w.offset - w.amplitude) &&
      (!['square', 'pulse'].includes(w.kind) || validDutyCycle(w.dutyCycle));
  }
  // Engine ordering is only specified where it differs from display pin order.
  const engineMetadata={
    subcircuit:{type:'cc',sign:null},
  "xnorGate": {
    "type": "431",
    "sign": -1
  },
  "npn": {
    "type": "t",
    "sign": null
  },
  "pnp": {
    "type": "t",
    "sign": null
  },
  "nmos": {
    "type": "f",
    "sign": 1
  },
  "pmos": {
    "type": "f",
    "sign": 1
  },
  "njfet": {
    "type": "j",
    "sign": 1
  },
  "pjfet": {
    "type": "j",
    "sign": 1
  },
  "andGate": {
    "type": "150",
    "sign": -1
  },
  "nandGate": {
    "type": "151",
    "sign": -1
  },
  "orGate": {
    "type": "152",
    "sign": -1
  },
  "norGate": {
    "type": "153",
    "sign": -1
  },
  "xorGate": {
    "type": "154",
    "sign": -1
  },
  "inverter": {
    "type": "I",
    "sign": -1
  },
  "transformer": {
    "type": "T",
    "sign": null
  },
  "spdtSwitch": {
    "type": "S",
    "sign": 1
  },
  "crossSwitch": { "type": "430", "sign": null },
  "dpdtSwitch": {
    "type": "429",
    "sign": null
  },
  "led": {
    "type": "162",
    "sign": 1
  },
  "zener": {
    "type": "z",
    "sign": 1
  },
  "polarizedCapacitor": {
    "type": "209",
    "sign": 1
  },
  "analogSwitch": {
    "type": "159",
    "sign": 1
  },
  "analogSpdtSwitch": {
    "type": "160",
    "sign": 1
  },
  "output": {
    "type": "O",
    "sign": null
  },
  "logicOutput": {
    "type": "M",
    "sign": null
  },
  "logicInput": {
    "type": "L",
    "sign": -1
  },
  "pushSwitch": {
    "type": "s",
    "sign": 1
  },
  "mbbSwitch": {
    "type": "416",
    "sign": null
  },
  "tappedTransformer": {
    "type": "169",
    "sign": null
  },
  "customTransformer": {
    "type": "406",
    "sign": null
  },
  "transmissionLine": {
    "type": "171",
    "sign": null
  },
  "counter": {
    "type": "164",
    "sign": null
  },
  ...Object.fromEntries(Object.entries(discreteChips).map(([kind,type])=>[kind,{type,sign:null}])),
  "ringCounter": { "type": "163", "sign": null },
  "loadCounter": { "type": "421", "sign": null },
  "latch": {
    "type": "168",
    "sign": null
  },
  "halfAdder": {
    "type": "195",
    "sign": null
  },
  "fullAdder": {
    "type": "196",
    "sign": null
  },
  "dFlipFlop": {
    "type": "155",
    "sign": null,
    "postOrder": [
      "D",
      "Q",
      "Qn",
      "clock"
    ]
  },
  "jkFlipFlop": {
    "type": "156",
    "sign": null
  },
  "tFlipFlop": {
    "type": "193",
    "sign": null,
    "postOrder": [
      "T",
      "Q",
      "Qn",
      "clock"
    ]
  },
  "resistor": {
    "type": "r",
    "sign": 1
  },
  "inductor": {
    "type": "l",
    "sign": 1
  },
  "diode": {
    "type": "d",
    "sign": 1
  },
  "currentSource": {
    "type": "i",
    "sign": 1
  },
  "potentiometer": {
    "type": "174",
    "sign": null
  },
  "capacitor": {
    "type": "c",
    "sign": 1
  },
  "switch": {
    "type": "s",
    "sign": 1
  },
  "voltageSource": {
    "type": "v",
    "sign": -1,
    "postOrder": [
      "n",
      "p"
    ]
  },
  "voltageRail": {
    "type": "R",
    "sign": -1
  },
  "opamp": {
    "type": "a",
    // CircuitJS posts are inverting, non-inverting, output, independent of artwork.
    "postOrder": ["minus", "plus", "out"],
    "sign": -1
  },
  "ground": {
    "type": "g",
    "sign": null
  }
};
  const simulationModels=Object.fromEntries(Object.entries(definitions).map(([kind,definition])=>{
    const metadata=outputSpecs[kind]||engineMetadata[kind],pins=Object.keys(definition.pins);
    if(!metadata)throw new Error('Missing simulation metadata: '+kind);
    const postOrder=metadata.postOrder||pins;
    if(pins.length!==postOrder.length||pins.some(pin=>!postOrder.includes(pin)))throw new Error('Catalog pin mismatch: '+kind);
    return [kind,{type:metadata.type,sign:metadata.sign,pins,postOrder}];
  }));
  // Placement grid: five 10-unit symbol design steps per interval.
  function subcircuitParameters(document,component){
    const parameters=component.parameters;
    if(!Object.hasOwn(parameters,'modelId'))return parameters;
    const model=document.subcircuitModels?.find(model=>model.id===parameters.modelId);
    if(!model)throw new Error('Missing subcircuit model '+parameters.modelId);
    return model.parameters;
  }
  const api=Object.freeze({grid:50,relayPostOffsets,timerPostOffsets,conveyorPostOffsets,displayChipKind,displayChipLayout,discreteChipKind,discreteChipLayout,discreteChipAnchor,validateDiscreteChip,memoryChipKind,shiftChipKind,counterKind,counterLayout,validateCounterParameters,controlledSourcePosts,controlledSourceKind,currentControlled,controlledVoltageOutput,switchKind,switchDefaults,switchPositionCount,momentary,validateSwitchParameters,switchPairs,switchPostPoints,mosfetKind,mosfetOptions,activeBody,validateMosfetParameters,gateKind,gateOffsets,validateGateParameters,flipFlopKind,flipFlopLayout,flipFlopParameters,componentPins,componentModel,fullAdderBusPosts,busPins,pinWidth,transistorModels,transistorModelFields,transistorKind,resolveTransistorModel,validateTransistorParameters,validateSharedTransistorModels,diodeModels,diodeModelSpecs,diodeKind,resolveDiodeModel,validateDiodeParameters,diodeEditorParameters,validateSharedDiodeModels,definitions,placementDefinitions,createSubcircuitParameters,subcircuitParameters,outputSpecs,graphic,validateOutput,validDutyCycle,validWaveform,waveformNames,simulationModels});

  registry.catalog=api;
  if(typeof module==='object'&&module.exports)module.exports=api;
})();
