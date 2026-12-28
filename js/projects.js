/**
 * AUTO CARE MOTORS — Workshop Transformation Projects
 * Each vehicle has a clear label for the selection list, a Then/Now comparison pair,
 * and stage cards so customers can switch between vehicles anytime.
 */

const WORKSHOP_PROJECTS = [
  {
    id: "mitsubishi-colt-black-respray",
    vehicle: "MITSUBISHI COLT (BLACK — FILLER PREP & GLOSS)",
    badge: "BODY FILLER, PANEL PREP & GLOSS FINISH • LILONGWE",
    summary:
      "Body filler and sanding prep under the workshop bay through gloss black exterior rollout in the yard and compound.",
    thenImage: "images/colt-black-body-filler-sanded.jpg",
    nowImage: "images/colt-black-front-gloss-canopy.jpg",
    thenLabel: "FILLER & SANDING PREP",
    nowLabel: "GLOSS FINISH ROLLOUT",
    stages: [
      {
        title: "01. Body Filler & Sanding Prep",
        img: "images/colt-black-body-filler-sanded.jpg",
        desc: "Body filler spots and sanded panels inside the shaded workshop bay."
      },
      {
        title: "02. Left Side & Rear Arch Prep",
        img: "images/colt-black-left-side-scuffs.jpg",
        desc: "Left side doors and rear wheel arch showing surface scuffs and steel spare wheel during prep."
      },
      {
        title: "03. Rear Hatch & Dust Check",
        img: "images/colt-black-rear-dust-arch.jpg",
        desc: "Rear hatch and left quarter panel inside the canopy bay before final wash and polish."
      },
      {
        title: "04. Gravel Yard Front Angle",
        img: "images/colt-black-front-gravel-yard.jpg",
        desc: "Front three-quarter view parked on gravel in the workshop yard."
      },
      {
        title: "05. Gloss Front Under Canopy",
        img: "images/colt-black-front-gloss-canopy.jpg",
        desc: "Finished glossy front hood, headlamps, and grille under the workshop canopy."
      },
      {
        title: "06. Right Side Gloss Reflection",
        img: "images/colt-black-right-side-gloss.jpg",
        desc: "Right side doors and rear quarter showing smooth paint reflection beside the blue canopy."
      },
      {
        title: "07. Compound Gloss Side View",
        img: "images/colt-black-compound-gloss.jpg",
        desc: "Side profile finished in the workshop compound near the green gate."
      }
    ]
  },
  {
    id: "bmw-320i-white-restoration",
    vehicle: "BMW 320i (WHITE — PANEL PREP & FINISHED)",
    badge: "MASKING, SURFACE PREP & REFINISHING • LILONGWE",
    summary:
      "Hood sanding and paint-prep masking through finished white exterior presentation on the BMW 320i.",
    thenImage: "images/bmw-320i-front-masked.jpg",
    nowImage: "images/bmw-320i-front-angle.jpg",
    thenLabel: "MASKED & PREP IN BAY",
    nowLabel: "FINISHED EXTERIOR ROLLOUT",
    stages: [
      {
        title: "01. Hood Prep & Sanding",
        img: "images/bmw-320i-hood-sanded.jpg",
        desc: "Hood surface leveled and sanded during bodywork preparation."
      },
      {
        title: "02. Front Grille & Lamp Masking",
        img: "images/bmw-320i-front-masked.jpg",
        desc: "Front fascia, grille openings, headlamps, and glass masked for refinishing."
      },
      {
        title: "03. Side, Wheel Masking & Canopy Prep",
        img: "images/bmw-320i-canopy-masked.jpg",
        desc: "Side profile, windows, and wheels masked during body preparation under the workshop canopy shelter alongside shop equipment."
      },
      {
        title: "04. Workshop Bay Prep",
        img: "images/bmw-320i-bay-masked.jpg",
        desc: "Front-three-quarter masked prep inside the workshop bay."
      },
      {
        title: "05. Rear Trunk & Lamp Masking",
        img: "images/bmw-320i-rear-masked.jpg",
        desc: "Rear window, tail lamps, and trunk area masked during prep."
      },
      {
        title: "06. Finished Front Three-Quarter",
        img: "images/bmw-320i-front-angle.jpg",
        desc: "Completed white exterior parked under the shaded workshop canopy."
      },
      {
        title: "07. Finished Side Profile",
        img: "images/bmw-320i-side-profile.jpg",
        desc: "Clean side body lines and gloss-and-machined alloy wheels on rollout."
      },
      {
        title: "08. Finished 320i Rear View",
        img: "images/bmw-320i-rear-320i.jpg",
        desc: "Completed rear 320i badge, tail lamps, and rear bumper finish."
      }
    ]
  },
  {
    id: "nissan-primera-bs339-restoration",
    vehicle: "NISSAN PRIMERA (BS 339 — DAMAGE REPAIR & TEAL RESPRAY)",
    badge: "REAR REPAIR, MASKING & TEAL RESPRAY • LILONGWE",
    summary:
      "From a dark blue Primera with peeling rear paint, through sanding, lamp removal and masking, to a finished teal exterior on Nissan Primera BS 339.",
    thenImage: "images/primera-front-masked-bay.jpg",
    nowImage: "images/primera-bs339-left-front-yard.jpg",
    thenLabel: "FRONT MASKED IN BAY",
    nowLabel: "FINISHED BS 339 EXTERIOR",
    stages: [
      {
        title: "01. Left Side Before Work",
        img: "images/primera-bs339-left-side-before.jpg",
        desc: "Left side of the Primera as it arrived, parked under the workshop canopy with its original dark blue paint."
      },
      {
        title: "02. Right Side Before Work",
        img: "images/primera-bs339-right-side-before.jpg",
        desc: "Right side profile in the workshop yard before any bodywork started, with the Auto Care Motors building behind."
      },
      {
        title: "03. Rear Quarter Paint Damage",
        img: "images/primera-bs339-rear-quarter-damage.jpg",
        desc: "Rear three-quarter showing old paint lifting on the right rear corner and a worn rear bumper."
      },
      {
        title: "04. Sanding & Primer on Rear Corner",
        img: "images/primera-bs339-rear-sanding-primer.jpg",
        desc: "Close-up of the rear corner being sanded back, with primer on the bumper edge and sanding tools on the ground."
      },
      {
        title: "05. Rear Lamps Removed",
        img: "images/primera-bs339-rear-lamps-off.jpg",
        desc: "Rear view with both tail lamps taken out and the damaged paint patch exposed before refinishing."
      },
      {
        title: "06. Rear Plate & Lamps Off",
        img: "images/primera-bs339-rear-plate-off.jpg",
        desc: "Rear of the car stripped down for bodywork, with number plate and tail lamps removed."
      },
      {
        title: "07. Front Masking & Lamp Removal",
        img: "images/primera-front-masked-bay.jpg",
        desc: "Windshield, side glass, and wheel masked with front headlamps removed over the workshop pit."
      },
      {
        title: "08. Service Bay Alignment Check",
        img: "images/primera-bs339-bay.jpg",
        desc: "Front end aligned over the concrete inspection bay."
      },
      {
        title: "09. Masked Side & Teal Paint Coat",
        img: "images/primera-bs339-side-masked-teal-coat.jpg",
        desc: "Windows and wheel arches covered in newspaper while the teal coat goes on, with the bonnet raised and the rear bumper off the car."
      },
      {
        title: "10. Front View in Workshop Yard",
        img: "images/primera-bs339-front-yard.jpg",
        desc: "Front view of BS 339 in the yard facing the workshop wall and carwash bays."
      },
      {
        title: "11. Left Front Three-Quarter Yard View",
        img: "images/primera-bs339-left-front-yard.jpg",
        desc: "Left side, hood, headlamps, and alloy wheels parked in the workshop yard."
      },
      {
        title: "12. Front Left Angle with Alloy Wheels",
        img: "images/primera-bs339-front-left-angle-yard.jpg",
        desc: "Finished teal Primera seen from the front left, parked in the yard with its alloy wheels clean."
      },
      {
        title: "13. Rear View & PRIMERA Badge",
        img: "images/primera-bs339-rear-yard.jpg",
        desc: "Rear hatch, tail lamps, bumper, and PRIMERA badge on BS 339 in the yard."
      },
      {
        title: "14. Right Rear Bay View Under Canopy",
        img: "images/primera-bs339-right-rear-canopy.jpg",
        desc: "Right rear quarter, window tint, and BS 339 rear plate under the workshop canopy."
      },
      {
        title: "15. Left Rear Bay View Under Canopy",
        img: "images/primera-bs339-left-rear-canopy.jpg",
        desc: "Left rear angle of BS 339 parked under the shaded workshop canopy bay."
      }
    ]
  },
  {
    id: "vw-jetta-silver-respray",
    vehicle: "VW JETTA (SILVER — BODY REPAIR & RESPRAY)",
    badge: "FRONT & REAR REPAIR, PRIMER, PAINT & POLISH • LILONGWE",
    summary:
      "A VW Jetta that arrived with a buckled bonnet, a damaged tail lamp area and a scuffed bumper, taken through stripping, primer, silver paint and machine polishing.",
    thenImage: "images/jetta-front-damage-before.jpg",
    nowImage: "images/jetta-left-side-gloss-polish.jpg",
    thenLabel: "FRONT DAMAGE BEFORE",
    nowLabel: "GLOSS SILVER AFTER POLISH",
    stages: [
      {
        title: "01. Front Damage Before Repair",
        img: "images/jetta-front-damage-before.jpg",
        desc: "Front of the Jetta as it arrived, with the bonnet buckled on the left side above the headlamp."
      },
      {
        title: "02. Rear Damage & Scuffed Bumper",
        img: "images/jetta-rear-damage-before.jpg",
        desc: "Rear view before work, showing the damaged tail lamp area and the scuffed black lower bumper."
      },
      {
        title: "03. Lifted on Stands",
        img: "images/jetta-right-side-wheels-off.jpg",
        desc: "Right side with the wheels off and the car supported on stands in the workshop bay."
      },
      {
        title: "04. Front Stripped & in Primer",
        img: "images/jetta-front-stripped-primer.jpg",
        desc: "Front bumper and lamps removed with the body in primer, inside the Auto Care Motors workshop."
      },
      {
        title: "05. Rear Primer & Lamp Panels",
        img: "images/jetta-rear-primer-lamp-panels.jpg",
        desc: "Rear quarter and boot lid in primer, with the tail lamp panels exposed for repair."
      },
      {
        title: "06. Side Panels in Primer",
        img: "images/jetta-side-primer.jpg",
        desc: "Full side of the Jetta sanded and primed, ready for the colour coat."
      },
      {
        title: "07. Gloss Silver Coat & Polishing",
        img: "images/jetta-left-side-gloss-polish.jpg",
        desc: "Fresh silver paint on the left side with windows masked while the polisher works the panels."
      },
      {
        title: "08. Machine Polishing the Bonnet",
        img: "images/jetta-bonnet-machine-polish.jpg",
        desc: "Bonnet and front wing being buffed with a machine polisher after paint."
      },
      {
        title: "09. Smooth Gloss on the Rear Left",
        img: "images/jetta-rear-left-gloss.jpg",
        desc: "Rear door and quarter panel with a smooth, even silver finish and alloy wheel fitted."
      }
    ]
  },
  {
    id: "volvo-front-end-repair",
    vehicle: "VOLVO (FRONT-END BODYWORK — IN PROGRESS)",
    badge: "FRONT-END REPAIR, FILLER & PRIMER • LILONGWE",
    summary:
      "A Volvo front end being prepared for paint, with the bumper and wing masked, body filler applied and primer going on at the workshop.",
    thenImage: "images/volvo-front-masked-bodywork.jpg",
    nowImage: "images/volvo-front-left-primer-closeup.jpg",
    thenLabel: "FRONT MASKED & FILLED",
    nowLabel: "PRIMER & SANDING",
    stages: [
      {
        title: "01. Front Masked for Bodywork",
        img: "images/volvo-front-masked-bodywork.jpg",
        desc: "Grille, headlamps and bumper edges masked in newspaper with body filler and primer on the front wing."
      },
      {
        title: "02. Sanding the Front Left Wing",
        img: "images/volvo-front-left-sanding.jpg",
        desc: "Technician hand-sanding the front left wing and door edge, with the wheel masked and bonnet raised."
      },
      {
        title: "03. Primer Close-Up, Front Left",
        img: "images/volvo-front-left-primer-closeup.jpg",
        desc: "Close view of the primed front left wing and bumper corner with filler tin and tape at hand."
      }
    ]
  },
  {
    id: "nissan-xtrail-front-repair",
    vehicle: "NISSAN X-TRAIL (BLACK — FRONT-END REPAIR & PAINT)",
    badge: "FRONT WING & BUMPER REPAIR, PRIMER & BLACK FINISH • LILONGWE",
    summary:
      "A black Nissan X-Trail with its front wing and bumper taken through masking and primer, then finished in gloss black and washed in our shaded bay.",
    thenImage: "images/xtrail-front-primer.jpg",
    nowImage: "images/xtrail-front-left-gloss-wash-bay.jpg",
    thenLabel: "FRONT IN PRIMER",
    nowLabel: "BLACK FINISH, WASHED",
    stages: [
      {
        title: "01. Front Wing & Bumper in Primer",
        img: "images/xtrail-front-primer.jpg",
        desc: "Front wing and bumper sanded and primed in grey, with the wheel covered and the door edge masked in newspaper."
      },
      {
        title: "02. Side View, Masked for Paint",
        img: "images/xtrail-side-masked-primer.jpg",
        desc: "Grey primer on the front wing and bumper next to the original black body, with the windscreen pillar masked."
      },
      {
        title: "03. Black Finish, Left Front",
        img: "images/xtrail-left-front-gloss.jpg",
        desc: "Front left with the black finish back on the wing and bumper, wet and glossy after washing."
      },
      {
        title: "04. Finished & Washed in the Bay",
        img: "images/xtrail-front-left-gloss-wash-bay.jpg",
        desc: "Left front three-quarter of the finished X-Trail under the shaded wash canopy at sunset."
      }
    ]
  },
  {
    id: "toyota-hilux-blue-respray",
    vehicle: "TOYOTA HILUX DOUBLE CAB (BLUE — FULL RESPRAY)",
    badge: "BODYWORK, PRIMER & FULL BLUE RESPRAY • LILONGWE",
    summary:
      "A Toyota Hilux double cab taken from faded, worn paint through sanding, primer and masking to a glossy blue finish.",
    thenImage: "images/hilux-before-faded-blue.jpg",
    nowImage: "images/hilux-finished-front-left.jpg",
    thenLabel: "FADED BEFORE",
    nowLabel: "GLOSS BLUE AFTER",
    stages: [
      {
        title: "01. Before: Faded Paint & Worn Panels",
        img: "images/hilux-before-faded-blue.jpg",
        desc: "Hilux double cab as it arrived, with faded blue paint, scuffed front panels and a worn bull bar."
      },
      {
        title: "02. Primer & Masking",
        img: "images/hilux-primer-masked.jpg",
        desc: "Body sanded and in grey primer, with the windows and mirror masked in newspaper and the front end covered."
      },
      {
        title: "03. Painted & Front Stripped",
        img: "images/hilux-painted-front-stripped.jpg",
        desc: "Fresh blue paint on the bonnet, bumper and body with the front end and windscreen out for the final work."
      },
      {
        title: "04. Finished: Front Left",
        img: "images/hilux-finished-front-left.jpg",
        desc: "Glossy blue finish with the bull bar, lights and chrome grille fitted back on."
      },
      {
        title: "05. Finished: Right Side",
        img: "images/hilux-finished-right-side.jpg",
        desc: "Right side of the double cab with a smooth even finish, HILUX roll bar and silver alloy-style wheels."
      },
      {
        title: "06. Finished: Left Side",
        img: "images/hilux-finished-left-side.jpg",
        desc: "Left side profile showing the clean paint, side steps and black roll bar after the respray."
      }
    ]
  }
];


/**
 * Wash-bay products shown on the photo shelf. Edit names/text here.
 * pins = [x%, y%] positions on images/wash-products-shelf.jpg
 */
const WASH_PRODUCTS = [
  {
    name: "Tyre Shine",
    type: "TYRE CARE",
    summary: "Deep black, glossy tyre sidewalls.",
    use: "Applied after the wash and dry, so the tyres look as clean as the paintwork when the vehicle rolls out.",
    pins: [[40.1, 44.9]]
  },
  {
    name: "Dashboard & Vinyl Protectant",
    type: "INTERIOR & TRIM",
    summary: "Clean, protected plastic and vinyl.",
    use: "Used on dashboards, door panels and trim to leave an even, clean finish after interior cleaning. Two bottles are shown.",
    pins: [[50, 43.5], [63.2, 43.5]]
  },
  {
    name: "Engine Cleaner Spray",
    type: "ENGINE BAY",
    summary: "Loosens oil and grime before rinsing.",
    use: "Sprayed onto dirty engine-bay surfaces and rinsed off, leaving the bay cleaner after servicing.",
    pins: [[59.9, 81.2]]
  }
];
