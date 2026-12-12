// Activities Data File

export const activitiesData = {
  drill: {
    title: "Parade & Drill Training",
    description: "Drill forms the foundation of all military training, instilling absolute coordination, posture, command response, and ceremonial dignity.",
    highlights: [
      "Foot Drill & Squad Synchronisation",
      "Ceremonial Guard of Honour Practices",
      "Arms Drill & Sword Exercise",
      "Word of Command & Parade Inspection"
    ]
  },

  firing: {
    title: "Institutional Range Firing Safety",
    description: "Range firing training is conducted under strict safety protocols and official military range supervision. It emphasizes discipline, concentration, eye-hand coordination, and safety awareness.",
    disclaimer: "This institutional overview focuses strictly on range discipline, safety rules, and marksman posture. No weapon operational or handling instructions are published.",
    rules: [
      "Strict compliance with Range Officer commands at all times",
      "Compulsory safety gear, ear protection, and line discipline",
      "Emphasis on breath control, trigger press, and target alignment",
      "Zero tolerance for safety violations on the firing line"
    ]
  },

  aeromodelling: {
    tabs: [
      {
        id: "STATIC",
        name: "STATIC MODELS",
        title: "Static Aircraft Aeromodelling",
        description: "Static aeromodelling focuses on constructing exact scale replicas of civilian and military aircraft. Cadets study blueprint reading, structural framing, aerodynamics, and precise surface finishing.",
        features: [
          "Exact scale blueprint reading and drafting",
          "Balsa wood, fiberglass, and composite materials crafting",
          "Aerodynamic surface profiling and weight balance calculation",
          "Display exhibition prep and structural evaluation"
        ],
        imagePlaceholder: "[UPLOAD STATIC AEROMODELLING PHOTO]"
      },
      {
        id: "CONTROL_LINE",
        name: "CONTROL LINE",
        title: "Control Line Powered Flying",
        description: "Control line aeromodelling involves flying powered model aircraft tethered by steel wires to a central handle held by the cadet pilot. The pilot directly controls the elevator for loops and stunts.",
        features: [
          "Dual-wire line tension and control handle operation",
          "Small aero-engine fuel mixing and tuning",
          "Flight circle maneuver execution (level flight, loops, wingovers)",
          "Real-time physical flight feedback and elevator control"
        ],
        imagePlaceholder: "[UPLOAD CONTROL LINE PHOTO]"
      },
      {
        id: "RC",
        name: "RADIO CONTROLLED (RC)",
        title: "Radio-Controlled (RC) Aircraft",
        description: "RC aeromodelling trains cadets in remote wireless flight control using multi-channel transmitters. Aircraft feature functional ailerons, elevators, rudders, and throttles.",
        features: [
          "2.4GHz multi-channel transmitter binding and setup",
          "Aileron, elevator, rudder, and throttle coordination",
          "Airfield pattern flying, wind correction, and landing approaches",
          "Telemetry analysis and receiver battery monitoring"
        ],
        imagePlaceholder: "[UPLOAD RC AIRCRAFT PHOTO]"
      },
      {
        id: "DRONE",
        name: "DRONE / UAV",
        title: "Unmanned Aerial Vehicles (Drones)",
        description: "Drone aeromodelling equips cadets with modern multi-rotor technology, flight controller programming, electronic speed controller (ESC) setup, and GPS flight modes.",
        features: [
          "Quadcopter and hexacopter frame assembly",
          "Flight controller calibration (gyroscope, accelerometer, compass)",
          "Autonomous waypoint navigation and return-to-home programming",
          "Safe operation in designated airspaces under regulations"
        ],
        imagePlaceholder: "[UPLOAD DRONE AEROMODELLING PHOTO]"
      }
    ]
  }
};
