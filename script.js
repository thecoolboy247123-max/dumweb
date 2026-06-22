const STORAGE_KEY = "cubix-timer-session-v1";
const APP_STATE_KEY = "cubix-timer-app-state-v1";
const BLUETOOTH_CONFIG_KEY = "cubix-bluetooth-config-v1";
const ALGORITHM_PROGRESS_KEY = "cubix-algorithm-progress-v1";
const HOLD_TO_READY_MS = 550;
const EVENT_OPTIONS = [
  "2x2",
  "3x3",
  "4x4",
  "5x5",
  "6x6",
  "7x7",
  "3x3 OH",
  "Clock",
  "Megaminx",
  "Pyraminx",
  "Skewb",
  "Square-1",
  "PLL",
  "OLL",
  "F2L",
  "Cross",
  "Roux",
  "ZZ",
  "Blind",
];
const OLL_SIDE_STRIPS = {
  front: ["g", "g", "g"],
  right: ["r", "r", "r"],
  back: ["b", "b", "b"],
  left: ["o", "o", "o"],
};
const PLL_SOLID_TOP = ["y", "y", "y", "y", "y", "y", "y", "y", "y"];
const ALGORITHM_LIBRARY = {
  PLL: [
    {
      name: "T Perm",
      recognition: "Solved headlights on one side and a block at the front-left.",
      algorithm: "R U R' U' R' F R2 U' R' U' R U R' F'",
      speed: "Fast Regrip",
      difficulty: "Intermediate",
      imagePattern: {
        top: PLL_SOLID_TOP,
        front: ["g", "g", "g", "g", "g", "g", "r", "r", "r"],
        right: ["r", "r", "r", "b", "b", "b", "b", "b", "b"],
        back: ["b", "b", "b"],
        left: ["o", "o", "o"],
      },
      imageCaption: "Top layer shows side headlights and a front-left block.",
    },
    {
      name: "Ua Perm",
      recognition: "Three corners solved and edges cycle clockwise.",
      algorithm: "R U' R U R U R U' R' U' R2",
      speed: "One-Hand Friendly",
      difficulty: "Easy",
      imagePattern: {
        top: PLL_SOLID_TOP,
        front: ["g", "g", "g", "o", "g", "g", "g", "g", "g"],
        right: ["r", "r", "r", "r", "b", "r", "r", "r", "r"],
        back: ["b", "r", "b"],
        left: ["o", "o", "g"],
      },
      imageCaption: "Edge cycle case with clean corners and one directional swap.",
    },
    {
      name: "Ub Perm",
      recognition: "Three corners solved and edges cycle the opposite way.",
      algorithm: "R2 U R U R' U' R' U' R' U R'",
      speed: "One-Hand Friendly",
      difficulty: "Easy",
      imagePattern: {
        top: PLL_SOLID_TOP,
        front: ["g", "g", "g", "g", "o", "g", "g", "g", "g"],
        right: ["r", "r", "r", "b", "r", "r", "r", "r", "r"],
        back: ["b", "b", "o"],
        left: ["o", "g", "o"],
      },
      imageCaption: "Opposite directional edge cycle with corners already solved.",
    },
    {
      name: "H Perm",
      recognition: "All corners solved, opposite edges swapped.",
      algorithm: "M2 U M2 U2 M2 U M2",
      speed: "Slice Heavy",
      difficulty: "Intermediate",
      imagePattern: {
        top: PLL_SOLID_TOP,
        front: ["g", "b", "g", "g", "g", "g", "g", "g", "g"],
        right: ["r", "o", "r", "r", "r", "r", "r", "r", "r"],
        back: ["b", "o", "b"],
        left: ["o", "b", "o"],
      },
      imageCaption: "All corners are solved while opposite edges need to swap.",
    },
    {
      name: "F Perm",
      recognition: "One solved side, one headlights side, and a front-right block.",
      algorithm: "R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R",
      speed: "Recognition Heavy",
      difficulty: "Advanced",
      imagePattern: {
        top: PLL_SOLID_TOP,
        front: ["g", "g", "g", "g", "g", "g", "g", "r", "r"],
        right: ["r", "r", "r", "r", "r", "r", "b", "b", "b"],
        back: ["b", "b", "o"],
        left: ["o", "o", "g"],
      },
      imageCaption: "A solved side plus one headlights side gives the F recognition.",
    },
    {
      name: "Jb Perm",
      recognition: "Headlights on the right and one solved block at the back.",
      algorithm: "R U R' F' R U R' U' R' F R2 U' R' U'",
      speed: "Favorite Main",
      difficulty: "Intermediate",
      imagePattern: {
        top: ["y", "y", "g", "o", "y", "y", "y", "y", "y"],
        front: ["g", "g", "g", "g", "g", "r", "g", "g", "r"],
        right: ["r", "r", "r", "r", "r", "r", "b", "b", "b"],
        back: ["b", "b", "o"],
        left: ["o", "o", "g"],
      },
      imageCaption: "Headlights on the right side with one adjacent solved block.",
    },
    {
      name: "Ja Perm",
      recognition: "Headlights on the left with a solved bar on the front.",
      algorithm: "R' U L' U2 R U' R' U2 R L U'",
      speed: "Bar Recognition",
      difficulty: "Intermediate",
      imagePattern: {
        top: PLL_SOLID_TOP,
        front: ["g", "g", "g", "g", "g", "g", "r", "r", "g"],
        right: ["r", "r", "r", "r", "r", "b", "r", "r", "b"],
        back: ["b", "b", "b"],
        left: ["o", "o", "o"],
      },
      imageCaption: "Mirror J case with left headlights and a front bar.",
    },
    {
      name: "Y Perm",
      recognition: "Diagonal corner swap and edge cycle with no headlights.",
      algorithm: "F R U' R' U' R U R' F' R U R' U' R' F R F'",
      speed: "Recognition Heavy",
      difficulty: "Advanced",
      imagePattern: {
        top: PLL_SOLID_TOP,
        front: ["g", "g", "g", "o", "g", "g", "g", "g", "g"],
        right: ["r", "r", "r", "r", "b", "r", "r", "r", "r"],
        back: ["b", "b", "o"],
        left: ["o", "g", "o"],
      },
      imageCaption: "No headlights and a diagonal corner mismatch on top.",
    },
    {
      name: "V Perm",
      recognition: "One headlights side and a diagonal corner swap with a front block.",
      algorithm: "R' U R' d' R' F' R2 U' R' U R' F R F",
      speed: "Advanced",
      difficulty: "Advanced",
      imagePattern: {
        top: PLL_SOLID_TOP,
        front: ["g", "g", "g", "g", "g", "r", "g", "g", "r"],
        right: ["r", "r", "r", "b", "r", "r", "b", "r", "r"],
        back: ["b", "o", "b"],
        left: ["o", "o", "g"],
      },
      imageCaption: "Diagonal swap case with one anchor block and one headlights side.",
    },
    {
      name: "Z Perm",
      recognition: "Opposite edge swap with all corners solved and no blocks.",
      algorithm: "M2 U M2 U M' U2 M2 U2 M' U2",
      speed: "Slice Drill",
      difficulty: "Advanced",
      imagePattern: {
        top: PLL_SOLID_TOP,
        front: ["g", "g", "g", "g", "g", "g", "g", "g", "g"],
        right: ["r", "r", "r", "r", "r", "r", "r", "r", "r"],
        back: ["b", "o", "b"],
        left: ["o", "b", "o"],
      },
      imageCaption: "Opposite edge pattern with corners already finished.",
    },
    {
      name: "Ra Perm",
      recognition: "Headlights on the left with an offset two-sticker bar.",
      algorithm: "R U' R' U' R U R D R' U' R D' R' U2 R'",
      speed: "Bar + Headlights",
      difficulty: "Advanced",
      imagePattern: {
        top: PLL_SOLID_TOP,
        front: ["g", "g", "g", "g", "g", "r", "g", "g", "g"],
        right: ["r", "r", "r", "r", "r", "b", "r", "r", "b"],
        back: ["b", "b", "o"],
        left: ["o", "o", "o"],
      },
      imageCaption: "Ra recognition usually shows headlights plus a shifted bar.",
    },
    {
      name: "Rb Perm",
      recognition: "Headlights on the right with an offset bar on the side.",
      algorithm: "R' U2 R U2 R' F R U R' U' R' F' R2",
      speed: "Bar + Headlights",
      difficulty: "Advanced",
      imagePattern: {
        top: PLL_SOLID_TOP,
        front: ["g", "g", "g", "g", "g", "g", "g", "r", "g"],
        right: ["r", "r", "r", "b", "r", "r", "r", "r", "b"],
        back: ["b", "o", "b"],
        left: ["o", "o", "o"],
      },
      imageCaption: "Mirror Ra recognition with the bar and headlights reversed.",
    },
    {
      name: "Ga Perm",
      recognition: "Headlights on the back and a front-right solved block.",
      algorithm: "R2 U R' U R' U' R U' R2 D U' R' U R D'",
      speed: "G Perm",
      difficulty: "Advanced",
      imagePattern: {
        top: PLL_SOLID_TOP,
        front: ["g", "g", "g", "g", "g", "r", "g", "g", "r"],
        right: ["r", "r", "r", "r", "b", "r", "b", "b", "b"],
        back: ["b", "b", "o"],
        left: ["o", "o", "g"],
      },
      imageCaption: "One G-perm flavor with a front-right block and back headlights.",
    },
    {
      name: "Gb Perm",
      recognition: "Headlights on the back and a front-left solved block.",
      algorithm: "R' U' R U D' R2 U R' U R U' R U' R2 D",
      speed: "G Perm",
      difficulty: "Advanced",
      imagePattern: {
        top: PLL_SOLID_TOP,
        front: ["g", "g", "g", "r", "g", "g", "r", "g", "g"],
        right: ["r", "r", "r", "r", "b", "r", "r", "b", "b"],
        back: ["b", "b", "o"],
        left: ["o", "g", "o"],
      },
      imageCaption: "Block placement flips compared with Ga, but headlights stay opposite.",
    },
    {
      name: "Gc Perm",
      recognition: "Headlights on the front with a solved block on the back-right.",
      algorithm: "R2 U' R U' R U R' U R2 D' U R U' R' D",
      speed: "G Perm",
      difficulty: "Advanced",
      imagePattern: {
        top: PLL_SOLID_TOP,
        front: ["g", "g", "g", "g", "g", "g", "r", "r", "o"],
        right: ["r", "r", "r", "r", "r", "b", "r", "b", "b"],
        back: ["b", "b", "b"],
        left: ["o", "o", "g"],
      },
      imageCaption: "Front headlights plus a rear solved block is the common Gc read.",
    },
    {
      name: "Gd Perm",
      recognition: "Headlights on the front with a solved block on the back-left.",
      algorithm: "R U R' U' D R2 U' R U' R' U R' U R2 D'",
      speed: "G Perm",
      difficulty: "Advanced",
      imagePattern: {
        top: PLL_SOLID_TOP,
        front: ["g", "g", "g", "g", "g", "g", "o", "r", "r"],
        right: ["r", "r", "r", "b", "r", "r", "b", "b", "r"],
        back: ["b", "b", "b"],
        left: ["o", "g", "o"],
      },
      imageCaption: "Mirror of Gc with the rear block shifted to the opposite side.",
    },
    {
      name: "Na Perm",
      recognition: "No solved side, but one side has matching corner stickers across the top.",
      algorithm: "R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'",
      speed: "N Perm",
      difficulty: "Advanced",
      imagePattern: {
        top: PLL_SOLID_TOP,
        front: ["g", "g", "g", "o", "g", "g", "r", "g", "g"],
        right: ["r", "r", "r", "b", "r", "r", "r", "b", "r"],
        back: ["b", "o", "b"],
        left: ["o", "g", "o"],
      },
      imageCaption: "An N-perm has no clean bar, so the corner relationships matter more.",
    },
    {
      name: "Nb Perm",
      recognition: "No solved side, with the mirrored corner relationship of Na.",
      algorithm: "R' U R U' R' F' U' F R U R' F R' F' R U' R",
      speed: "N Perm",
      difficulty: "Advanced",
      imagePattern: {
        top: PLL_SOLID_TOP,
        front: ["g", "g", "g", "g", "o", "g", "g", "r", "g"],
        right: ["r", "r", "r", "r", "b", "r", "b", "r", "r"],
        back: ["b", "o", "b"],
        left: ["o", "g", "o"],
      },
      imageCaption: "Mirror N recognition with no solved side and mirrored corner pairing.",
    },
    {
      name: "Aa Perm",
      recognition: "All corners cycle clockwise with one solved block at the back-left.",
      algorithm: "x R' U R' D2 R U' R' D2 R2 x'",
      speed: "Corner Focus",
      difficulty: "Intermediate",
      imagePattern: {
        top: PLL_SOLID_TOP,
        front: ["g", "g", "g", "g", "g", "g", "o", "g", "o"],
        right: ["r", "r", "r", "r", "r", "r", "b", "r", "b"],
        back: ["b", "b", "b"],
        left: ["o", "o", "o"],
      },
      imageCaption: "Corner cycle case with edges solved and a stable back block.",
    },
    {
      name: "Ab Perm",
      recognition: "All corners cycle the other way with one solved block at the back-right.",
      algorithm: "x R2 D2 R U R' D2 R U' R x'",
      speed: "Corner Focus",
      difficulty: "Intermediate",
      imagePattern: {
        top: PLL_SOLID_TOP,
        front: ["g", "g", "g", "g", "g", "g", "g", "o", "g"],
        right: ["r", "r", "r", "r", "r", "r", "r", "b", "r"],
        back: ["b", "b", "b"],
        left: ["o", "o", "o"],
      },
      imageCaption: "Mirror corner-only cycle with the anchor block on the opposite side.",
    },
    {
      name: "E Perm",
      recognition: "No solved blocks and diagonal corner swap with a four-edge cycle.",
      algorithm: "x' R U' R' D R U R' D' R U R' D R U' R' D' x",
      speed: "Full Cycle",
      difficulty: "Advanced",
      imagePattern: {
        top: PLL_SOLID_TOP,
        front: ["g", "g", "g", "r", "g", "g", "g", "g", "g"],
        right: ["r", "r", "r", "b", "r", "r", "r", "r", "r"],
        back: ["b", "o", "b"],
        left: ["o", "g", "o"],
      },
      imageCaption: "A full-cycle PLL with no obvious solved side to anchor immediately.",
    },
  ],
  OLL: [
    {
      name: "Sune",
      recognition: "Single fish with one sticker facing up at the front-right.",
      algorithm: "R U R' U R U2 R'",
      speed: "Beginner Core",
      difficulty: "Easy",
      imagePattern: {
        top: ["y", "d", "y", "d", "y", "y", "d", "d", "y"],
        ...OLL_SIDE_STRIPS,
      },
      imageCaption: "Single fish shape with one corner pair already oriented.",
    },
    {
      name: "Anti-Sune",
      recognition: "Mirror fish case with the corner sticker facing left.",
      algorithm: "R U2 R' U' R U' R'",
      speed: "Beginner Core",
      difficulty: "Easy",
      imagePattern: {
        top: ["y", "d", "d", "y", "y", "d", "y", "d", "y"],
        ...OLL_SIDE_STRIPS,
      },
      imageCaption: "Mirror fish pattern, commonly paired with Sune practice.",
    },
    {
      name: "T Shape 1",
      recognition: "Top layer forms a T with one extra corner oriented.",
      algorithm: "r U R' U' r' F R F'",
      speed: "Recognition Drill",
      difficulty: "Intermediate",
      imagePattern: {
        top: ["d", "y", "d", "y", "y", "y", "d", "y", "d"],
        ...OLL_SIDE_STRIPS,
      },
      imageCaption: "One of the common T-shape OLLs from the Cube Academy set.",
    },
    {
      name: "T Shape 2",
      recognition: "The mirrored T-shape with the side hook flipped.",
      algorithm: "r U R' U' M2 U R U' R' U' M'",
      speed: "Recognition Drill",
      difficulty: "Advanced",
      imagePattern: {
        top: ["d", "y", "d", "y", "y", "y", "y", "d", "d"],
        ...OLL_SIDE_STRIPS,
      },
      imageCaption: "Mirror T-shape case with the hook offset to the other side.",
    },
    {
      name: "Bowtie",
      recognition: "Two diagonal corners oriented with a bowtie shape on top.",
      algorithm: "f R U R' U' f' U' F R U R' U' F'",
      speed: "Recognition Drill",
      difficulty: "Advanced",
      imagePattern: {
        top: ["d", "y", "d", "y", "y", "y", "d", "y", "d"],
        ...OLL_SIDE_STRIPS,
      },
      imageCaption: "Diagonal corners form a bowtie on the top face.",
    },
    {
      name: "Block Shape 1",
      recognition: "A 2x2 yellow block appears on the top layer.",
      algorithm: "r U r' U2 r U2 R' U2 R U' r'",
      speed: "Block Recognition",
      difficulty: "Intermediate",
      imagePattern: {
        top: ["y", "y", "d", "y", "y", "d", "d", "d", "d"],
        ...OLL_SIDE_STRIPS,
      },
      imageCaption: "One of Cube Academy's block-shape OLLs.",
    },
    {
      name: "Block Shape 2",
      recognition: "A mirrored 2x2 yellow block appears on the top layer.",
      algorithm: "M U' r U2 r' U' R U' R' M'",
      speed: "Block Recognition",
      difficulty: "Intermediate",
      imagePattern: {
        top: ["d", "y", "y", "d", "y", "y", "d", "d", "d"],
        ...OLL_SIDE_STRIPS,
      },
      imageCaption: "Mirror of the block case with the block anchored on the other side.",
    },
    {
      name: "Line OLL",
      recognition: "Straight yellow line through the middle of the top face.",
      algorithm: "F R U R' U' F'",
      speed: "Beginner Layering",
      difficulty: "Easy",
      imagePattern: {
        top: ["d", "d", "d", "y", "y", "y", "d", "d", "d"],
        ...OLL_SIDE_STRIPS,
      },
      imageCaption: "A simple line pattern that builds OLL rhythm early.",
    },
    {
      name: "L Shape OLL",
      recognition: "Two adjacent top stickers form an L on the top layer.",
      algorithm: "F U R U' R' F'",
      speed: "Starter OLL",
      difficulty: "Easy",
      imagePattern: {
        top: ["y", "y", "d", "y", "d", "d", "d", "d", "d"],
        ...OLL_SIDE_STRIPS,
      },
      imageCaption: "Classic adjacent L-shape on top before full orientation.",
    },
    {
      name: "P Shape 1",
      recognition: "Three oriented stickers make the classic P silhouette.",
      algorithm: "R U B' l U l2 x' U' R' F R F'",
      speed: "Pattern Recognition",
      difficulty: "Advanced",
      imagePattern: {
        top: ["y", "y", "d", "d", "y", "y", "d", "d", "y"],
        ...OLL_SIDE_STRIPS,
      },
      imageCaption: "P-shape OLL with the upper-left block oriented.",
    },
    {
      name: "P Shape 2",
      recognition: "Mirror P-shape with the vertical leg on the other side.",
      algorithm: "F U R U' R2 F' R U R U' R'",
      speed: "Pattern Recognition",
      difficulty: "Advanced",
      imagePattern: {
        top: ["d", "y", "y", "y", "y", "d", "y", "d", "d"],
        ...OLL_SIDE_STRIPS,
      },
      imageCaption: "Mirror of the P-shape recognition.",
    },
    {
      name: "W Shape 1",
      recognition: "Two fish-like corners create a W on the top layer.",
      algorithm: "R U R' U R U' R' U' R' F R F'",
      speed: "Pattern Recognition",
      difficulty: "Advanced",
      imagePattern: {
        top: ["y", "d", "y", "d", "y", "d", "y", "d", "y"],
        ...OLL_SIDE_STRIPS,
      },
      imageCaption: "One of the W-shape Cube Academy OLLs.",
    },
    {
      name: "W Shape 2",
      recognition: "Mirror W-shape with both diagonal wings visible.",
      algorithm: "F R' F' R U R U' R'",
      speed: "Pattern Recognition",
      difficulty: "Advanced",
      imagePattern: {
        top: ["d", "y", "d", "y", "y", "d", "d", "y", "y"],
        ...OLL_SIDE_STRIPS,
      },
      imageCaption: "Mirror W recognition with the wings shifted diagonally.",
    },
    {
      name: "C Shape 1",
      recognition: "Top stickers form a broad C curve around the center.",
      algorithm: "R U R2 U' R' F R U R U' F'",
      speed: "Curve Recognition",
      difficulty: "Advanced",
      imagePattern: {
        top: ["y", "y", "y", "y", "y", "d", "y", "d", "d"],
        ...OLL_SIDE_STRIPS,
      },
      imageCaption: "C-shape case with the open side facing front-right.",
    },
    {
      name: "C Shape 2",
      recognition: "Mirror C curve wrapping around the top center.",
      algorithm: "R' U' F U R U' R' F' R",
      speed: "Curve Recognition",
      difficulty: "Advanced",
      imagePattern: {
        top: ["y", "y", "y", "d", "y", "y", "d", "d", "y"],
        ...OLL_SIDE_STRIPS,
      },
      imageCaption: "Mirror C-shape with the open side facing front-left.",
    },
    {
      name: "Hook Shape 1",
      recognition: "A line plus a side hook creates the hook silhouette.",
      algorithm: "R U2 R2 F R F' U2 R' F R F'",
      speed: "Hook Recognition",
      difficulty: "Advanced",
      imagePattern: {
        top: ["y", "d", "d", "y", "y", "y", "d", "d", "d"],
        ...OLL_SIDE_STRIPS,
      },
      imageCaption: "Hook OLL with the hook wrapping around the right side.",
    },
    {
      name: "Hook Shape 2",
      recognition: "Mirror hook shape with the bend pointing left.",
      algorithm: "r U R' U R U2 r'",
      speed: "Hook Recognition",
      difficulty: "Intermediate",
      imagePattern: {
        top: ["d", "d", "y", "y", "y", "y", "d", "d", "d"],
        ...OLL_SIDE_STRIPS,
      },
      imageCaption: "Mirror hook case with the bend on the opposite side.",
    },
    {
      name: "Lightning Shape 1",
      recognition: "The top layer makes a zig-zag lightning path.",
      algorithm: "r U R' U R U2 r2 U' R U' R' U2 r",
      speed: "Zig-Zag",
      difficulty: "Advanced",
      imagePattern: {
        top: ["y", "d", "d", "d", "y", "y", "d", "y", "d"],
        ...OLL_SIDE_STRIPS,
      },
      imageCaption: "One of Cube Academy's lightning-bolt OLLs.",
    },
    {
      name: "Lightning Shape 2",
      recognition: "Mirror zig-zag lightning with the bend across the front.",
      algorithm: "r' R2 U R' U R U2 R' U M'",
      speed: "Zig-Zag",
      difficulty: "Advanced",
      imagePattern: {
        top: ["d", "d", "y", "y", "y", "d", "d", "y", "d"],
        ...OLL_SIDE_STRIPS,
      },
      imageCaption: "Mirror lightning shape with the zig-zag running the other direction.",
    },
    {
      name: "Dot OLL",
      recognition: "Only the center is oriented on the top face.",
      algorithm: "F R U R' U' F' f R U R' U' f'",
      speed: "Recognition Builder",
      difficulty: "Advanced",
      imagePattern: {
        top: ["d", "d", "d", "d", "y", "d", "d", "d", "d"],
        ...OLL_SIDE_STRIPS,
      },
      imageCaption: "Dot pattern with only the center oriented on the top.",
    },
  ],
};
const ALGORITHM_REFERENCE_PATTERNS = {
  PLL: {
    "T Perm": { top: ["y", "y", "y", "y", "y", "y", "y", "y", "y"], front: ["b", "g", "r"], right: ["b", "r", "g"], back: ["g", "b", "r"], left: ["o", "o", "o"] },
    "Ua Perm": { top: ["y", "y", "y", "y", "y", "y", "y", "y", "y"], front: ["b", "b", "b"], right: ["r", "o", "r"], back: ["g", "r", "g"], left: ["o", "g", "o"] },
    "Ub Perm": { top: ["y", "y", "y", "y", "y", "y", "y", "y", "y"], front: ["b", "b", "b"], right: ["r", "g", "r"], back: ["g", "o", "g"], left: ["o", "r", "o"] },
    "H Perm": { top: ["y", "y", "y", "y", "y", "y", "y", "y", "y"], front: ["r", "g", "r"], right: ["g", "r", "g"], back: ["o", "b", "o"], left: ["b", "o", "b"] },
    "F Perm": { top: ["y", "y", "y", "y", "y", "y", "y", "y", "y"], front: ["b", "b", "r"], right: ["b", "o", "g"], back: ["g", "g", "r"], left: ["o", "r", "o"] },
    "Jb Perm": { top: ["y", "y", "y", "y", "y", "y", "y", "y", "y"], front: ["o", "b", "b"], right: ["o", "o", "r"], back: ["r", "r", "b"], left: ["g", "g", "g"] },
    "Ja Perm": { top: ["y", "y", "y", "y", "y", "y", "y", "y", "y"], front: ["b", "b", "r"], right: ["b", "g", "g"], back: ["g", "r", "r"], left: ["o", "o", "o"] },
    "Y Perm": { top: ["y", "y", "y", "y", "y", "y", "y", "y", "y"], front: ["g", "b", "b"], right: ["o", "o", "r"], back: ["g", "g", "b"], left: ["o", "r", "r"] },
    "V Perm": { top: ["y", "y", "y", "y", "y", "y", "y", "y", "y"], front: ["b", "b", "g"], right: ["r", "o", "o"], back: ["b", "g", "g"], left: ["r", "r", "o"] },
    "Z Perm": { top: ["y", "y", "y", "y", "y", "y", "y", "y", "y"], front: ["b", "g", "b"], right: ["r", "o", "r"], back: ["g", "b", "g"], left: ["o", "r", "o"] },
    "Ra Perm": { top: ["y", "y", "y", "y", "y", "y", "y", "y", "y"], front: ["o", "o", "b"], right: ["o", "b", "r"], back: ["r", "g", "b"], left: ["g", "r", "g"] },
    "Rb Perm": { top: ["y", "y", "y", "y", "y", "y", "y", "y", "y"], front: ["o", "b", "o"], right: ["r", "o", "b"], back: ["b", "r", "g"], left: ["r", "g", "g"] },
    "Ga Perm": { top: ["y", "y", "y", "y", "y", "y", "y", "y", "y"], front: ["b", "g", "r"], right: ["b", "b", "g"], back: ["g", "o", "r"], left: ["o", "r", "o"] },
    "Gb Perm": { top: ["y", "y", "y", "y", "y", "y", "y", "y", "y"], front: ["b", "r", "r"], right: ["b", "o", "g"], back: ["g", "b", "r"], left: ["o", "g", "o"] },
    "Gc Perm": { top: ["y", "y", "y", "y", "y", "y", "y", "y", "y"], front: ["b", "o", "r"], right: ["b", "g", "g"], back: ["g", "b", "r"], left: ["o", "r", "o"] },
    "Gd Perm": { top: ["y", "y", "y", "y", "y", "y", "y", "y", "y"], front: ["b", "g", "r"], right: ["b", "o", "g"], back: ["g", "r", "r"], left: ["o", "b", "o"] },
    "Na Perm": { top: ["y", "y", "y", "y", "y", "y", "y", "y", "y"], front: ["b", "b", "g"], right: ["r", "r", "o"], back: ["b", "o", "g"], left: ["r", "g", "o"] },
    "Nb Perm": { top: ["y", "y", "y", "y", "y", "y", "y", "y", "y"], front: ["b", "b", "g"], right: ["r", "g", "o"], back: ["b", "r", "g"], left: ["r", "o", "o"] },
    "Aa Perm": { top: ["y", "y", "y", "y", "y", "y", "y", "y", "y"], front: ["b", "b", "r"], right: ["g", "r", "g"], back: ["b", "g", "o"], left: ["r", "o", "o"] },
    "Ab Perm": { top: ["y", "y", "y", "y", "y", "y", "y", "y", "y"], front: ["b", "b", "g"], right: ["b", "r", "o"], back: ["r", "g", "r"], left: ["g", "o", "o"] },
    "E Perm": { top: ["y", "y", "y", "y", "y", "y", "y", "y", "y"], front: ["o", "b", "r"], right: ["b", "r", "g"], back: ["o", "g", "r"], left: ["b", "o", "g"] },
  },
  OLL: {
    "Sune": { top: ["d", "y", "d", "y", "y", "y", "y", "y", "d"], front: ["d", "d", "y"], right: ["y", "d", "d"], back: ["y", "d", "d"], left: ["d", "d", "d"] },
    "Anti-Sune": { top: ["d", "y", "y", "y", "y", "y", "d", "y", "d"], front: ["y", "d", "d"], right: ["d", "d", "y"], back: ["d", "d", "d"], left: ["y", "d", "d"] },
    "T Shape 1": { top: ["d", "y", "d", "y", "y", "y", "y", "y", "y"], front: ["d", "d", "d"], right: ["y", "d", "d"], back: ["d", "d", "d"], left: ["y", "d", "d"] },
    "T Shape 2": { top: ["y", "y", "d", "y", "y", "y", "d", "y", "y"], front: ["d", "d", "d"], right: ["d", "d", "d"], back: ["d", "d", "y"], left: ["d", "d", "y"] },
    "Bowtie": { top: ["d", "d", "y", "y", "y", "y", "d", "d", "y"], front: ["y", "y", "d"], right: ["d", "d", "d"], back: ["y", "y", "d"], left: ["d", "d", "d"] },
    "Block Shape 1": { top: ["d", "d", "d", "d", "y", "y", "d", "y", "y"], front: ["d", "d", "d"], right: ["y", "d", "d"], back: ["y", "y", "d"], left: ["d", "y", "y"] },
    "Block Shape 2": { top: ["d", "y", "y", "d", "y", "y", "d", "d", "d"], front: ["y", "y", "d"], right: ["d", "d", "y"], back: ["d", "d", "d"], left: ["y", "y", "d"] },
    "Line OLL": { top: ["d", "y", "d", "y", "y", "y", "d", "y", "d"], front: ["d", "d", "d"], right: ["y", "d", "y"], back: ["d", "d", "d"], left: ["y", "d", "y"] },
    "L Shape OLL": { top: ["y", "y", "y", "y", "y", "d", "y", "d", "y"], front: ["d", "y", "d"], right: ["d", "y", "d"], back: ["d", "d", "d"], left: ["d", "d", "d"] },
    "P Shape 1": { top: ["y", "d", "y", "y", "y", "y", "y", "d", "y"], front: ["d", "y", "d"], right: ["d", "d", "d"], back: ["d", "y", "d"], left: ["d", "d", "d"] },
    "P Shape 2": { top: ["d", "y", "d", "y", "y", "d", "y", "d", "d"], front: ["d", "y", "y"], right: ["y", "y", "d"], back: ["y", "d", "d"], left: ["d", "d", "d"] },
    "W Shape 1": { top: ["d", "y", "d", "d", "y", "y", "d", "d", "y"], front: ["y", "y", "d"], right: ["d", "d", "d"], back: ["d", "d", "y"], left: ["y", "y", "d"] },
    "W Shape 2": { top: ["d", "d", "d", "d", "y", "y", "y", "y", "d"], front: ["d", "d", "y"], right: ["y", "d", "d"], back: ["y", "y", "d"], left: ["d", "y", "d"] },
    "C Shape 1": { top: ["y", "y", "d", "d", "y", "y", "d", "d", "d"], front: ["y", "y", "d"], right: ["d", "d", "y"], back: ["d", "d", "y"], left: ["d", "y", "d"] },
    "C Shape 2": { top: ["y", "d", "d", "y", "y", "y", "d", "d", "y"], front: ["y", "y", "d"], right: ["y", "d", "d"], back: ["d", "y", "d"], left: ["d", "d", "d"] },
    "Hook Shape 1": { top: ["d", "d", "y", "y", "y", "y", "y", "d", "d"], front: ["d", "y", "y"], right: ["d", "d", "d"], back: ["d", "y", "d"], left: ["y", "d", "d"] },
    "Hook Shape 2": { top: ["y", "y", "d", "y", "y", "d", "y", "d", "d"], front: ["d", "y", "d"], right: ["y", "y", "y"], back: ["d", "d", "d"], left: ["d", "d", "d"] },
    "Lightning Shape 1": { top: ["y", "y", "y", "y", "y", "d", "d", "d", "d"], front: ["y", "y", "y"], right: ["d", "y", "d"], back: ["d", "d", "d"], left: ["d", "d", "d"] },
    "Lightning Shape 2": { top: ["d", "d", "y", "d", "y", "y", "d", "y", "y"], front: ["y", "d", "d"], right: ["d", "d", "d"], back: ["y", "y", "d"], left: ["d", "y", "d"] },
    "Dot OLL": { top: ["d", "y", "y", "d", "y", "y", "d", "d", "y"], front: ["y", "y", "d"], right: ["d", "d", "d"], back: ["y", "d", "d"], left: ["d", "y", "d"] },
  },
};
const MOVES = ["R", "L", "U", "D", "F", "B"];
const AXIS_GROUPS = {
  R: "x",
  L: "x",
  U: "y",
  D: "y",
  F: "z",
  B: "z",
};
const MODIFIERS = ["", "'", "2"];
const ALGORITHM_PROGRESS_STATES = {
  NOT_LEARNED: "not_learned",
  LEARNING: "learning",
  LEARNED: "learned",
};
const TIMING_METHOD_LABELS = {
  typing: "Typing",
  normal: "Normal",
  bluetooth: "Bluetooth",
};
const DEFAULT_SESSION_SYMBOLS = ["◆", "●", "▲", "■", "✦", "⬢", "✿"];
const DEFAULT_SESSION_COLORS = ["#4f7cff", "#f2b400", "#38d4c4", "#ef3d34", "#9d6bff", "#17b978", "#ff9f1a"];
const ALGORITHM_REFERENCE_IMAGE_PATHS = {
  PLL: {
    "Aa Perm": "assets/algorithms/pll/Aa-Perm.png",
    "Ab Perm": "assets/algorithms/pll/Ab-Perm.png",
    "E Perm": "assets/algorithms/pll/E-Perm.png",
    "F Perm": "assets/algorithms/pll/F-Perm.png",
    "Ga Perm": "assets/algorithms/pll/Ga-Perm.png",
    "Gb Perm": "assets/algorithms/pll/Gb-Perm.png",
    "Gc Perm": "assets/algorithms/pll/Gc-Perm.png",
    "Gd Perm": "assets/algorithms/pll/Gd-Perm.png",
    "H Perm": "assets/algorithms/pll/H-Perm.png",
    "Ja Perm": "assets/algorithms/pll/Ja-Perm.png",
    "Jb Perm": "assets/algorithms/pll/Jb-Perm.png",
    "Na Perm": "assets/algorithms/pll/Na-Perm.png",
    "Nb Perm": "assets/algorithms/pll/Nb-Perm.png",
    "Ra Perm": "assets/algorithms/pll/Ra-Perm.png",
    "Rb Perm": "assets/algorithms/pll/Rb-Perm.png",
    "T Perm": "assets/algorithms/pll/T-Perm.png",
    "Ua Perm": "assets/algorithms/pll/Ua-Perm.png",
    "Ub Perm": "assets/algorithms/pll/Ub-Perm.png",
    "V Perm": "assets/algorithms/pll/V-Perm.png",
    "Y Perm": "assets/algorithms/pll/Y-Perm.png",
    "Z Perm": "assets/algorithms/pll/Z-Perm.png",
  },
};
const referencePatternCache = new Map();
const initialAppState = loadAppState();

const state = {
  sessions: initialAppState.sessions,
  currentSessionId: initialAppState.currentSessionId,
  solves: initialAppState.sessions.find((session) => session.id === initialAppState.currentSessionId)?.solves || [],
  currentScramble: "",
  pressStartedAt: 0,
  holdTimeoutId: null,
  bluetoothReadyTimeoutId: null,
  timerStart: 0,
  timerFrame: null,
  inspectionArmed: false,
  timerRunning: false,
  suppressSpaceKeyUp: false,
  activeTimerSource: null,
  timingMethod: initialAppState.timingMethod || "typing",
  theme: initialAppState.theme || "dark",
  typedTimeBuffer: "",
  algorithmCategory: "PLL",
  algorithmIndex: 0,
  algorithmFilter: "all",
  learnedAlgorithms: loadAlgorithmProgress(),
  bluetooth: createBluetoothState(),
  algorithmImageRequestId: 0,
};

const elements = {
  scramble: document.querySelector("#scramble"),
  timerButton: document.querySelector("#timer-button"),
  timerStatus: document.querySelector("#timer-status"),
  timerHint: document.querySelector(".timer-hint"),
  solveCount: document.querySelector("#solve-count"),
  bestTime: document.querySelector("#best-time"),
  sessionMean: document.querySelector("#session-mean"),
  avg5: document.querySelector("#avg-5"),
  avg12: document.querySelector("#avg-12"),
  lastSolveTime: document.querySelector("#last-solve-time"),
  solveTable: document.querySelector("#solve-table"),
  emptyState: document.querySelector("#empty-state"),
  sessionSwitcher: document.querySelector("#session-switcher"),
  eventLabel: document.querySelector("#event-label"),
  newScramble: document.querySelector("#new-scramble"),
  manageSessions: document.querySelector("#manage-sessions"),
  changeEvent: document.querySelector("#change-event"),
  openSettings: document.querySelector("#open-settings"),
  openTrainer: document.querySelector("#open-trainer"),
  undoSolve: document.querySelector("#undo-solve"),
  clearSession: document.querySelector("#clear-session"),
  plusTwo: document.querySelector("#plus-two"),
  markDnf: document.querySelector("#mark-dnf"),
  removePenalty: document.querySelector("#remove-penalty"),
  algorithmSubtitle: document.querySelector("#algorithm-subtitle"),
  algorithmCategories: document.querySelector("#algorithm-categories"),
  algorithmCategoryLabel: document.querySelector("#algorithm-category-label"),
  algorithmCaseName: document.querySelector("#algorithm-case-name"),
  algorithmRecognition: document.querySelector("#algorithm-recognition"),
  algorithmSequence: document.querySelector("#algorithm-sequence"),
  algorithmSpeed: document.querySelector("#algorithm-speed"),
  algorithmDifficulty: document.querySelector("#algorithm-difficulty"),
  algorithmProgress: document.querySelector("#algorithm-progress"),
  algorithmCaseImage: document.querySelector("#algorithm-case-image"),
  algorithmImageCaption: document.querySelector("#algorithm-image-caption"),
  algorithmChangeCase: document.querySelector("#algorithm-change-case"),
  algorithmRandomCase: document.querySelector("#algorithm-random-case"),
  algorithmCopy: document.querySelector("#algorithm-copy"),
  algorithmShowLearned: document.querySelector("#algorithm-show-learned"),
  algorithmMarkLearning: document.querySelector("#algorithm-mark-learning"),
  algorithmToggleLearned: document.querySelector("#algorithm-toggle-learned"),
  algorithmMarkNotLearned: document.querySelector("#algorithm-mark-not-learned"),
  algorithmStatusChip: document.querySelector("#algorithm-status-chip"),
  bluetoothChip: document.querySelector("#bluetooth-chip"),
  bluetoothStatusDetail: document.querySelector("#ble-status-detail"),
  bluetoothDeviceLabel: document.querySelector("#ble-device-label"),
  hardwareType: document.querySelector("#hardware-type"),
  hardwareFilterLabel: document.querySelector("#hardware-filter-label"),
  bluetoothDeviceName: document.querySelector("#ble-device-name"),
  bluetoothConnect: document.querySelector("#connect-ble"),
  bluetoothDisconnect: document.querySelector("#disconnect-ble"),
  menuOverlay: document.querySelector("#menu-overlay"),
  menuBackdrop: document.querySelector("#menu-backdrop"),
  closeMenu: document.querySelector("#close-menu"),
  menuTitle: document.querySelector("#menu-title"),
  menuKicker: document.querySelector("#menu-kicker"),
  sessionMenu: document.querySelector("#session-menu"),
  eventMenu: document.querySelector("#event-menu"),
  algorithmMenu: document.querySelector("#algorithm-menu"),
  settingsMenu: document.querySelector("#settings-menu"),
  sessionOptions: document.querySelector("#session-options"),
  eventOptions: document.querySelector("#event-options"),
  algorithmMenuCategories: document.querySelector("#algorithm-menu-categories"),
  algorithmCaseOptions: document.querySelector("#algorithm-case-options"),
  newSessionName: document.querySelector("#new-session-name"),
  newSessionSymbol: document.querySelector("#new-session-symbol"),
  newSessionColor: document.querySelector("#new-session-color"),
  createSession: document.querySelector("#create-session"),
  timingMethodButtons: document.querySelectorAll(".timing-method-button"),
  themeMethodButtons: document.querySelectorAll(".theme-method-button"),
  settingsBluetoothPanel: document.querySelector("#settings-bluetooth-panel"),
  trainerDrawer: document.querySelector("#trainer-drawer"),
  trainerBackdrop: document.querySelector("#trainer-backdrop"),
  closeTrainer: document.querySelector("#close-trainer"),
};
const DEFAULT_BLUETOOTH_CONFIG = {
  hardwareType: "bluetooth",
  profileKey: "gan-halo",
  deviceNamePrefix: "GAN",
  serviceUuid: "0000fff0-0000-1000-8000-00805f9b34fb",
  characteristicUuid: "0000fff6-0000-1000-8000-00805f9b34fb",
  parser: "gan-state",
  readMode: "notify",
  pollInterval: 250,
};

function createBluetoothState(overrides = {}) {
  return {
    device: null,
    server: null,
    service: null,
    characteristic: null,
    connected: false,
    profile: null,
    parser: null,
    resolvedUuid: null,
    readMode: null,
    lastPayloadSignature: "",
    pollTimerId: null,
    lastObservedTimeMs: null,
    stablePollCount: 0,
    hasSeenNonZero: false,
    rememberedDeviceId: null,
    rememberedDeviceName: null,
    shouldReconnect: false,
    manualDisconnect: false,
    reconnectInFlight: false,
    ...overrides,
  };
}

function applyAlgorithmReferencePatterns() {
  Object.entries(ALGORITHM_LIBRARY).forEach(([category, cases]) => {
    const patterns = ALGORITHM_REFERENCE_PATTERNS[category] || {};
    cases.forEach((item) => {
      if (patterns[item.name]) {
        item.imagePattern = patterns[item.name];
      }
    });
  });
}

function generateScramble(length = 20) {
  const moves = [];

  while (moves.length < length) {
    const face = MOVES[Math.floor(Math.random() * MOVES.length)];
    const previous = moves[moves.length - 1];
    const previousFace = previous ? previous.face : null;
    const previousAxis = previousFace ? AXIS_GROUPS[previousFace] : null;
    const twoBack = moves[moves.length - 2];
    const twoBackFace = twoBack ? twoBack.face : null;

    if (face === previousFace) {
      continue;
    }

    if (previousAxis && AXIS_GROUPS[face] === previousAxis && twoBackFace === face) {
      continue;
    }

    moves.push({
      face,
      modifier: MODIFIERS[Math.floor(Math.random() * MODIFIERS.length)],
    });
  }

  return moves.map((move) => `${move.face}${move.modifier}`).join(" ");
}

function generateMoveSetScramble(moveSet, length) {
  const moves = [];

  while (moves.length < length) {
    const face = moveSet[Math.floor(Math.random() * moveSet.length)];
    const previous = moves[moves.length - 1];
    const previousFace = previous ? previous.face : null;
    if (face === previousFace) {
      continue;
    }

    moves.push({
      face,
      modifier: MODIFIERS[Math.floor(Math.random() * MODIFIERS.length)],
    });
  }

  return moves.map((move) => `${move.face}${move.modifier}`).join(" ");
}

function generatePyraminxScramble() {
  const body = generateMoveSetScramble(["R", "L", "U", "B"], 10);
  const tips = ["r", "l", "u", "b"]
    .filter(() => Math.random() > 0.45)
    .map((move) => `${move}${Math.random() > 0.5 ? "'" : ""}`)
    .join(" ");
  return `${body}${tips ? ` ${tips}` : ""}`;
}

function generateSkewbScramble() {
  return generateMoveSetScramble(["R", "L", "U", "B"], 9);
}

function generateMegaminxScramble() {
  const lines = [];
  for (let row = 0; row < 7; row += 1) {
    const parts = [];
    for (let step = 0; step < 5; step += 1) {
      parts.push(Math.random() > 0.5 ? "R++" : "R--");
      parts.push(Math.random() > 0.5 ? "D++" : "D--");
    }
    parts.push(Math.random() > 0.5 ? "U" : "U'");
    lines.push(parts.join(" "));
  }
  return lines.join("\n");
}

function generateSquare1Scramble() {
  const turns = [];
  for (let index = 0; index < 12; index += 1) {
    const top = Math.floor(Math.random() * 7) - 3;
    const bottom = Math.floor(Math.random() * 7) - 3;
    turns.push(`(${top},${bottom}) /`);
  }
  return turns.join(" ");
}

function generateClockScramble() {
  const pins = ["UR", "DR", "DL", "UL", "U", "R", "D", "L", "ALL"];
  return pins
    .map((pin) => `${pin}${Math.random() > 0.5 ? "" : "'"}${Math.floor(Math.random() * 12)}`)
    .join(" ")
    .concat(" y2 ", pins.slice(0, 4).map((pin) => `${pin}${Math.random() > 0.5 ? "" : "'"}${Math.floor(Math.random() * 12)}`).join(" "));
}

function generateEventScramble(eventName) {
  switch (eventName) {
    case "2x2":
      return generateMoveSetScramble(MOVES, 9);
    case "3x3":
    case "3x3 OH":
    case "PLL":
    case "OLL":
    case "F2L":
    case "Cross":
    case "Roux":
    case "ZZ":
    case "Blind":
      return generateScramble(20);
    case "4x4":
      return generateMoveSetScramble(["R", "L", "U", "D", "F", "B", "Rw", "Lw", "Uw", "Dw", "Fw", "Bw"], 40);
    case "5x5":
      return generateMoveSetScramble(["R", "L", "U", "D", "F", "B", "Rw", "Lw", "Uw", "Dw", "Fw", "Bw"], 60);
    case "6x6":
      return generateMoveSetScramble(["R", "L", "U", "D", "F", "B", "Rw", "Lw", "Uw", "Dw", "Fw", "Bw", "3Rw", "3Lw", "3Uw", "3Dw"], 70);
    case "7x7":
      return generateMoveSetScramble(["R", "L", "U", "D", "F", "B", "Rw", "Lw", "Uw", "Dw", "Fw", "Bw", "3Rw", "3Lw", "3Uw", "3Dw"], 80);
    case "Clock":
      return generateClockScramble();
    case "Megaminx":
      return generateMegaminxScramble();
    case "Pyraminx":
      return generatePyraminxScramble();
    case "Skewb":
      return generateSkewbScramble();
    case "Square-1":
      return generateSquare1Scramble();
    default:
      return generateScramble(20);
  }
}

function formatDuration(ms) {
  if (typeof ms !== "number" || Number.isNaN(ms)) {
    return "-";
  }

  const totalCentiseconds = Math.round(ms / 10);
  const minutes = Math.floor(totalCentiseconds / 6000);
  const seconds = Math.floor((totalCentiseconds % 6000) / 100);
  const centiseconds = totalCentiseconds % 100;

  if (minutes > 0) {
    return `${minutes}:${String(seconds).padStart(2, "0")}.${String(centiseconds).padStart(2, "0")}`;
  }

  return `${seconds}.${String(centiseconds).padStart(2, "0")}`;
}

function getSolveValue(solve) {
  if (solve.penalty === "DNF") {
    return Number.POSITIVE_INFINITY;
  }

  return solve.time + (solve.penalty === "+2" ? 2000 : 0);
}

function getSolveLabel(solve) {
  if (solve.penalty === "DNF") {
    return "DNF";
  }

  const value = getSolveValue(solve);
  return solve.penalty === "+2" ? `${formatDuration(value)} +2` : formatDuration(value);
}

function loadSolves() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function buildSession(name, eventName, solves = []) {
  const sessionIndex = Math.floor(Math.random() * DEFAULT_SESSION_SYMBOLS.length);
  return {
    id: crypto.randomUUID(),
    name,
    eventName,
    solves,
    symbol: DEFAULT_SESSION_SYMBOLS[sessionIndex],
    color: DEFAULT_SESSION_COLORS[sessionIndex],
  };
}

function loadAppState() {
  try {
    const raw = localStorage.getItem(APP_STATE_KEY);
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.sessions) && parsed.sessions.length && parsed.currentSessionId) {
      const sessions = parsed.sessions.map((session, index) => ({
        ...session,
        symbol: session.symbol || DEFAULT_SESSION_SYMBOLS[index % DEFAULT_SESSION_SYMBOLS.length],
        color: session.color || DEFAULT_SESSION_COLORS[index % DEFAULT_SESSION_COLORS.length],
      }));
      return {
        ...parsed,
        sessions,
        timingMethod: ["typing", "normal", "bluetooth"].includes(parsed.timingMethod) ? parsed.timingMethod : "typing",
        theme: parsed.theme === "light" ? "light" : "dark",
      };
    }
  } catch (error) {
    // Fall back to legacy storage below.
  }

  const legacySolves = loadSolves();
  const defaultSession = buildSession("Session 1", "3x3", legacySolves);
  return {
    sessions: [defaultSession],
    currentSessionId: defaultSession.id,
    timingMethod: "typing",
    theme: "dark",
  };
}

function loadBluetoothConfig() {
  try {
    const raw = localStorage.getItem(BLUETOOTH_CONFIG_KEY);
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (error) {
    return {};
  }
}

function loadAlgorithmProgress() {
  try {
    const raw = localStorage.getItem(ALGORITHM_PROGRESS_KEY);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      return {};
    }

    const normalized = {};
    Object.entries(parsed).forEach(([key, value]) => {
      if (value === true) {
        normalized[key] = ALGORITHM_PROGRESS_STATES.LEARNED;
      } else if (
        value === ALGORITHM_PROGRESS_STATES.NOT_LEARNED
        || value === ALGORITHM_PROGRESS_STATES.LEARNING
        || value === ALGORITHM_PROGRESS_STATES.LEARNED
      ) {
        normalized[key] = value;
      }
    });
    return normalized;
  } catch (error) {
    return {};
  }
}

function saveAlgorithmProgress() {
  localStorage.setItem(ALGORITHM_PROGRESS_KEY, JSON.stringify(state.learnedAlgorithms));
}

function saveBluetoothConfig() {
  const config = {
    hardwareType: elements.hardwareType.value,
    deviceNamePrefix: elements.bluetoothDeviceName.value.trim(),
    serviceUuid: DEFAULT_BLUETOOTH_CONFIG.serviceUuid,
    characteristicUuid: DEFAULT_BLUETOOTH_CONFIG.characteristicUuid,
    parser: DEFAULT_BLUETOOTH_CONFIG.parser,
    readMode: DEFAULT_BLUETOOTH_CONFIG.readMode,
    pollInterval: DEFAULT_BLUETOOTH_CONFIG.pollInterval,
    rememberedDeviceId: state.bluetooth.rememberedDeviceId,
    rememberedDeviceName: state.bluetooth.rememberedDeviceName,
  };

  localStorage.setItem(BLUETOOTH_CONFIG_KEY, JSON.stringify(config));
}

function persistAllState() {
  saveSolves();
  saveBluetoothConfig();
  saveAlgorithmProgress();
}

function hydrateBluetoothConfig() {
  const saved = loadBluetoothConfig();
  elements.hardwareType.value = saved.hardwareType ?? DEFAULT_BLUETOOTH_CONFIG.hardwareType;
  elements.bluetoothDeviceName.value = saved.deviceNamePrefix ?? DEFAULT_BLUETOOTH_CONFIG.deviceNamePrefix;
  if (saved.rememberedDeviceId || saved.rememberedDeviceName) {
    state.bluetooth.rememberedDeviceId = saved.rememberedDeviceId ?? null;
    state.bluetooth.rememberedDeviceName = saved.rememberedDeviceName ?? null;
    state.bluetooth.shouldReconnect = true;
  }
}

function saveSolves() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.solves));
  localStorage.setItem(APP_STATE_KEY, JSON.stringify({
    sessions: state.sessions,
    currentSessionId: state.currentSessionId,
    timingMethod: state.timingMethod,
    theme: state.theme,
  }));
}

function getAlgorithmCases() {
  const cases = ALGORITHM_LIBRARY[state.algorithmCategory] || [];
  if (state.algorithmFilter !== "learned") {
    return cases;
  }

  return cases.filter((item) => getAlgorithmProgressState(state.algorithmCategory, item.name) === ALGORITHM_PROGRESS_STATES.LEARNED);
}

function getCurrentAlgorithm() {
  const cases = getAlgorithmCases();
  return cases[state.algorithmIndex] || cases[0] || null;
}

function getAlgorithmProgressKey(category, name) {
  return `${category}:${name}`;
}

function getAlgorithmProgressState(category, name) {
  const key = getAlgorithmProgressKey(category, name);
  return state.learnedAlgorithms[key] || ALGORITHM_PROGRESS_STATES.NOT_LEARNED;
}

function setAlgorithmProgressState(category, name, progressState) {
  const key = getAlgorithmProgressKey(category, name);
  if (progressState === ALGORITHM_PROGRESS_STATES.NOT_LEARNED) {
    delete state.learnedAlgorithms[key];
  } else {
    state.learnedAlgorithms[key] = progressState;
  }
  saveAlgorithmProgress();
}

function ensureValidAlgorithmSelection() {
  const cases = getAlgorithmCases();
  if (!cases.length) {
    state.algorithmIndex = 0;
    return;
  }

  if (state.algorithmIndex >= cases.length) {
    state.algorithmIndex = 0;
  }
}

function renderAlgorithmCategories() {
  elements.algorithmCategories.innerHTML = "";

  Object.keys(ALGORITHM_LIBRARY).forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `algorithm-filter${category === state.algorithmCategory ? " active" : ""}`;
    button.textContent = category;
    button.addEventListener("click", () => {
      state.algorithmCategory = category;
      state.algorithmIndex = 0;
      ensureValidAlgorithmSelection();
      renderAlgorithmTrainer();
    });
    elements.algorithmCategories.appendChild(button);
  });
}

function getStickerColor(token) {
  const palette = {
    y: "#fefe00",
    w: "#f8fbff",
    g: "#18d818",
    b: "#2d5fff",
    r: "#ef3d34",
    o: "#ff9f1a",
    d: "#4a4a4a",
  };

  return palette[token] || "#4a4a4a";
}

function getClosestColorToken(red, green, blue) {
  const candidates = {
    y: [254, 254, 0],
    g: [24, 216, 24],
    b: [45, 95, 255],
    r: [239, 61, 52],
    o: [255, 159, 26],
    d: [74, 74, 74],
  };

  let closestToken = "d";
  let closestDistance = Number.POSITIVE_INFINITY;

  Object.entries(candidates).forEach(([token, [targetRed, targetGreen, targetBlue]]) => {
    const distance = Math.hypot(red - targetRed, green - targetGreen, blue - targetBlue);
    if (distance < closestDistance) {
      closestDistance = distance;
      closestToken = token;
    }
  });

  return closestToken;
}

function samplePixelToken(context, x, y) {
  const [red, green, blue] = context.getImageData(x, y, 1, 1).data;
  return getClosestColorToken(red, green, blue);
}

async function loadPatternFromReferenceImage(category, caseName) {
  const cacheKey = `${category}:${caseName}`;
  if (referencePatternCache.has(cacheKey)) {
    return referencePatternCache.get(cacheKey);
  }

  const imagePath = ALGORITHM_REFERENCE_IMAGE_PATHS[category]?.[caseName];
  if (!imagePath) {
    return null;
  }

  try {
    const pattern = await new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0);
        const widthScale = image.naturalWidth / 360;
        const heightScale = image.naturalHeight / 360;
        const scaled = (x, y) => [Math.round(x * widthScale), Math.round(y * heightScale)];

        const topGrid = [
          scaled(107, 106), scaled(180, 106), scaled(253, 106),
          scaled(107, 180), scaled(180, 180), scaled(253, 180),
          scaled(107, 254), scaled(180, 254), scaled(253, 254),
        ];
        const backStrip = [scaled(104, 46), scaled(180, 46), scaled(256, 46)];
        const leftStrip = [scaled(28, 106), scaled(28, 180), scaled(28, 254)];
        const rightStrip = [scaled(332, 106), scaled(332, 180), scaled(332, 254)];
        const frontStrip = [scaled(104, 330), scaled(180, 330), scaled(256, 330)];

        resolve({
          top: topGrid.map(([x, y]) => samplePixelToken(context, x, y)),
          back: backStrip.map(([x, y]) => samplePixelToken(context, x, y)),
          left: leftStrip.map(([x, y]) => samplePixelToken(context, x, y)),
          right: rightStrip.map(([x, y]) => samplePixelToken(context, x, y)),
          front: frontStrip.map(([x, y]) => samplePixelToken(context, x, y)),
        });
      };
      image.onerror = reject;
      image.src = imagePath;
    });

    referencePatternCache.set(cacheKey, pattern);
    return pattern;
  } catch (error) {
    return null;
  }
}

function buildAlgorithmCaseImageFromPattern(sourcePattern) {
  const pattern = sourcePattern || {
    top: ["d", "d", "d", "d", "y", "d", "d", "d", "d"],
    front: ["g", "g", "g"],
    right: ["r", "r", "r"],
    back: ["b", "b", "b"],
    left: ["o", "o", "o"],
  };

  const topFace = (pattern.top || []).slice(0, 9);
  const frontEdge = (pattern.front || ["g", "g", "g"]).slice(0, 3);
  const rightEdge = (pattern.right || ["r", "r", "r"]).slice(0, 3);
  const backEdge = (pattern.back || ["b", "b", "b"]).slice(0, 3);
  const leftEdge = (pattern.left || ["o", "o", "o"]).slice(0, 3);
  const stickerSize = 62;
  const gap = 8;
  const startX = 109;
  const startY = 109;
  const faceSize = (stickerSize * 3) + (gap * 2);

  const topStickers = topFace.map((token, index) => {
    const row = Math.floor(index / 3);
    const col = index % 3;
    const x = startX + col * (stickerSize + gap);
    const y = startY + row * (stickerSize + gap);
    return `<rect x="${x}" y="${y}" width="${stickerSize}" height="${stickerSize}" rx="4" fill="${getStickerColor(token)}"/>`;
  }).join("");

  const topStrip = backEdge.map((token, index) => {
    const x = startX + index * (stickerSize + gap);
    return `<polygon points="${x + 8},60 ${x + stickerSize - 8},60 ${x + stickerSize - 14},92 ${x + 4},92" fill="${getStickerColor(token)}"/>`;
  }).join("");

  const bottomStrip = frontEdge.map((token, index) => {
    const x = startX + index * (stickerSize + gap);
    return `<polygon points="${x + 2},328 ${x + stickerSize - 2},328 ${x + stickerSize - 10},364 ${x + 10},364" fill="${getStickerColor(token)}"/>`;
  }).join("");

  const leftStrip = leftEdge.map((token, index) => {
    const y = startY + index * (stickerSize + gap);
    return `<polygon points="63,${y + 6} 95,${y} 95,${y + stickerSize} 63,${y + stickerSize - 6}" fill="${getStickerColor(token)}"/>`;
  }).join("");

  const rightStrip = rightEdge.map((token, index) => {
    const y = startY + index * (stickerSize + gap);
    return `<polygon points="325,${y} 357,${y + 6} 357,${y + stickerSize - 6} 325,${y + stickerSize}" fill="${getStickerColor(token)}"/>`;
  }).join("");

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 420">
      <rect width="420" height="420" rx="38" fill="#000000"/>
      ${topStrip}
      ${leftStrip}
      ${rightStrip}
      ${bottomStrip}
      ${topStickers}
    </svg>
  `.trim();

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function buildAlgorithmCaseImage(caseData) {
  return buildAlgorithmCaseImageFromPattern(caseData.imagePattern);
}

async function updateAlgorithmCaseVisual(caseData) {
  const requestId = ++state.algorithmImageRequestId;
  let pattern = caseData.imagePattern;

  const sampledPattern = await loadPatternFromReferenceImage(state.algorithmCategory, caseData.name);
  if (sampledPattern) {
    pattern = sampledPattern;
  }

  if (requestId !== state.algorithmImageRequestId) {
    return;
  }

  elements.algorithmCaseImage.src = buildAlgorithmCaseImageFromPattern(pattern);
}

function renderAlgorithmTrainer() {
  renderAlgorithmCategories();
  ensureValidAlgorithmSelection();
  const current = getCurrentAlgorithm();
  const cases = getAlgorithmCases();

  const allCases = ALGORITHM_LIBRARY[state.algorithmCategory] || [];
  const learnedCount = allCases.filter((item) => getAlgorithmProgressState(state.algorithmCategory, item.name) === ALGORITHM_PROGRESS_STATES.LEARNED).length;

  elements.algorithmSubtitle.textContent = state.algorithmFilter === "learned"
    ? `${learnedCount} learned cases in ${state.algorithmCategory}.`
    : `${allCases.length} cases in ${state.algorithmCategory} with a Cube Academy-inspired training layout.`;
  elements.algorithmShowLearned.textContent = state.algorithmFilter === "learned" ? "Show All" : "Show Learned";

  if (!current) {
    elements.algorithmCategoryLabel.textContent = state.algorithmCategory;
    elements.algorithmCaseName.textContent = "No learned cases yet";
    elements.algorithmRecognition.textContent = "Mark a case as learned to show it in the learned-only view.";
    elements.algorithmSequence.textContent = "Pick a case and start learning.";
    elements.algorithmSpeed.textContent = "Progress";
    elements.algorithmDifficulty.textContent = "Tracker";
    elements.algorithmProgress.textContent = `${learnedCount}/${allCases.length} learned`;
    elements.algorithmToggleLearned.textContent = "Mark Learned";
    elements.algorithmMarkLearning.textContent = "Mark Learning";
    elements.algorithmMarkNotLearned.textContent = "Not Learned";
    elements.algorithmStatusChip.textContent = "Not Learned";
    elements.algorithmStatusChip.className = "connection-chip algorithm-status-chip is-not-learned";
    elements.algorithmCaseImage.src = buildAlgorithmCaseImage({ imagePattern: { top: ["d","d","d","d","y","d","d","d","d"], ...OLL_SIDE_STRIPS } });
    elements.algorithmCaseImage.alt = "Algorithm case example";
    elements.algorithmImageCaption.textContent = "Switch back to all cases or mark one as learned.";
    return;
  }

  const progressState = getAlgorithmProgressState(state.algorithmCategory, current.name);
  const statusLabels = {
    [ALGORITHM_PROGRESS_STATES.NOT_LEARNED]: "Not Learned",
    [ALGORITHM_PROGRESS_STATES.LEARNING]: "Learning",
    [ALGORITHM_PROGRESS_STATES.LEARNED]: "Learned",
  };

  elements.algorithmCategoryLabel.textContent = state.algorithmCategory;
  elements.algorithmCaseName.textContent = current.name;
  elements.algorithmRecognition.textContent = current.recognition;
  elements.algorithmSequence.textContent = current.algorithm;
  elements.algorithmSpeed.textContent = current.speed;
  elements.algorithmDifficulty.textContent = current.difficulty;
  elements.algorithmProgress.textContent = `${learnedCount}/${allCases.length} learned`;
  elements.algorithmToggleLearned.textContent = "Mark Learned";
  elements.algorithmMarkLearning.textContent = "Mark Learning";
  elements.algorithmMarkNotLearned.textContent = "Not Learned";
  elements.algorithmStatusChip.textContent = statusLabels[progressState];
  elements.algorithmStatusChip.className = `connection-chip algorithm-status-chip is-${progressState.replaceAll("_", "-")}`;
  elements.algorithmCaseImage.src = buildAlgorithmCaseImage(current);
  elements.algorithmCaseImage.alt = `${current.name} recognition example`;
  elements.algorithmImageCaption.textContent = current.imageCaption || "Recognition example.";
  updateAlgorithmCaseVisual(current);
}

function chooseRandomAlgorithmCase() {
  const cases = getAlgorithmCases();
  if (cases.length < 2) {
    return;
  }

  let nextIndex = state.algorithmIndex;
  while (nextIndex === state.algorithmIndex) {
    nextIndex = Math.floor(Math.random() * cases.length);
  }

  state.algorithmIndex = nextIndex;
  renderAlgorithmTrainer();
  setStatus(`Showing a random ${state.algorithmCategory} case`);
}

function updateAlgorithmProgress(progressState) {
  const current = getCurrentAlgorithm();
  if (!current) {
    return;
  }

  setAlgorithmProgressState(state.algorithmCategory, current.name, progressState);
  if (state.algorithmFilter === "learned" && progressState !== ALGORITHM_PROGRESS_STATES.LEARNED) {
    ensureValidAlgorithmSelection();
  }
  renderAlgorithmTrainer();
}

function toggleAlgorithmLearnedView() {
  state.algorithmFilter = state.algorithmFilter === "learned" ? "all" : "learned";
  state.algorithmIndex = 0;
  ensureValidAlgorithmSelection();
  renderAlgorithmTrainer();
}

async function copyCurrentAlgorithm() {
  const current = getCurrentAlgorithm();
  if (!current) {
    return;
  }

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(current.algorithm);
    } else {
      const fallback = document.createElement("textarea");
      fallback.value = current.algorithm;
      fallback.setAttribute("readonly", "true");
      fallback.style.position = "absolute";
      fallback.style.left = "-9999px";
      document.body.appendChild(fallback);
      fallback.select();
      document.execCommand("copy");
      document.body.removeChild(fallback);
    }

    setStatus(`${current.name} copied`);
  } catch (error) {
    setStatus("Could not copy the algorithm");
  }
}

function toggleAlgorithmLearned() {
  updateAlgorithmProgress(ALGORITHM_PROGRESS_STATES.LEARNED);
}

function getCurrentSession() {
  return state.sessions.find((session) => session.id === state.currentSessionId) || state.sessions[0];
}

function syncCurrentSession() {
  const currentSession = getCurrentSession();
  if (!currentSession) {
    return;
  }

  state.currentSessionId = currentSession.id;
  state.solves = currentSession.solves;
  elements.eventLabel.textContent = `Event: ${currentSession.eventName}`;
  renderSessionSwitcher();
}

function renderSessionSwitcher() {
  elements.sessionSwitcher.innerHTML = "";

  state.sessions.forEach((session) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `session-switcher-button${session.id === state.currentSessionId ? " active" : ""}`;
    button.setAttribute("aria-label", session.name);
    button.title = session.name;
    button.style.color = session.color || "#4f7cff";
    button.innerHTML = `<span class="session-switcher-symbol">${session.symbol || "◆"}</span>`;
    button.addEventListener("click", () => {
      state.currentSessionId = session.id;
      syncCurrentSession();
      refreshSession();
      setNewScramble();
      setStatus(`Switched to ${session.name}`);
    });
    elements.sessionSwitcher.appendChild(button);
  });
}

function applyTheme() {
  document.body.dataset.theme = state.theme;
}

function updateTimingMethodUI() {
  if (state.timingMethod === "normal") {
    elements.timerHint.innerHTML = "Press <strong>Space</strong> or tap once to start, then press any key or tap again to stop.";
  } else if (state.timingMethod === "bluetooth") {
    elements.timerHint.innerHTML = "Use your connected hardware timer, or fall back to <strong>Space</strong> while you test.";
  } else {
    elements.timerHint.innerHTML = "Type numbers like <strong>1234</strong> for <strong>12.34</strong>, then press <strong>Enter</strong> to save.";
  }
}

function renderTimingMethodMenu() {
  elements.timingMethodButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.mode === state.timingMethod);
  });

  elements.themeMethodButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.theme === state.theme);
  });

  elements.settingsBluetoothPanel.hidden = state.timingMethod !== "bluetooth";
}

function setTimingMethod(mode) {
  if (!TIMING_METHOD_LABELS[mode]) {
    return;
  }

  state.timingMethod = mode;
  state.typedTimeBuffer = "";
  updateTimingMethodUI();
  renderTimingMethodMenu();
  saveSolves();
  if (mode === "typing") {
    updateTypedEntryDisplay();
  } else {
    renderTimer(0);
    setStatus(`${TIMING_METHOD_LABELS[mode]} timing selected`);
  }
}

function setTheme(theme) {
  state.theme = theme === "light" ? "light" : "dark";
  applyTheme();
  renderTimingMethodMenu();
  saveSolves();
}

function openTrainerDrawer() {
  elements.trainerDrawer.hidden = false;
}

function closeTrainerDrawer() {
  elements.trainerDrawer.hidden = true;
}

function manageSessions() {
  openMenu("sessions");
}

function changeEvent() {
  openMenu("events");
}

function renderSessionMenu() {
  elements.sessionOptions.innerHTML = "";

  state.sessions.forEach((session) => {
    const card = document.createElement("div");
    card.className = `menu-option${session.id === state.currentSessionId ? " active" : ""}`;

    const header = document.createElement("div");
    header.className = "menu-option-header";

    const textWrap = document.createElement("button");
    textWrap.type = "button";
    textWrap.className = "menu-option-select";
    textWrap.innerHTML = `<strong><span style="color:${session.color || "#4f7cff"}">${session.symbol || "◆"}</span> ${session.name}</strong><span>${session.eventName}</span>`;
    textWrap.addEventListener("click", () => {
      state.currentSessionId = session.id;
      syncCurrentSession();
      refreshSession();
      closeMenu();
      setStatus(`Switched to ${session.name}`);
    });

    const actions = document.createElement("div");
    actions.className = "menu-option-actions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "icon-button";
    editButton.textContent = "Edit";
    editButton.addEventListener("click", (event) => {
      event.stopPropagation();
      const editor = document.createElement("div");
      editor.className = "menu-create session-create-grid";
      editor.innerHTML = `
        <input type="text" value="${session.name}">
        <input type="text" maxlength="2" value="${session.symbol || "◆"}">
        <input type="color" value="${session.color || "#4f7cff"}" aria-label="Session color">
        <button class="secondary-button" type="button">Save</button>
      `;

      const [nameInput, symbolInput, colorInput, saveButton] = editor.children;
      saveButton.addEventListener("click", () => {
        session.name = nameInput.value.trim() || session.name;
        session.symbol = symbolInput.value.trim() || session.symbol || "◆";
        session.color = colorInput.value || session.color || "#4f7cff";
        syncCurrentSession();
        refreshSession();
        renderSessionMenu();
        setStatus(`Updated ${session.name}`);
      });

      card.appendChild(editor);
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "icon-button danger";
    deleteButton.textContent = "Delete";
    deleteButton.disabled = state.sessions.length === 1;
    deleteButton.addEventListener("click", (event) => {
      event.stopPropagation();
      if (state.sessions.length === 1) {
        return;
      }
      state.sessions = state.sessions.filter((item) => item.id !== session.id);
      if (state.currentSessionId === session.id) {
        state.currentSessionId = state.sessions[0].id;
      }
      syncCurrentSession();
      refreshSession();
      renderSessionMenu();
      setStatus(`Deleted ${session.name}`);
    });

    actions.append(editButton, deleteButton);
    header.append(textWrap, actions);
    card.appendChild(header);
    elements.sessionOptions.appendChild(card);
  });
}

function renderEventMenu() {
  elements.eventOptions.innerHTML = "";
  const currentSession = getCurrentSession();

  EVENT_OPTIONS.forEach((eventName) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `menu-option${eventName === currentSession.eventName ? " active" : ""}`;
    button.innerHTML = `<strong>${eventName}</strong>`;
    button.addEventListener("click", () => {
      currentSession.eventName = eventName;
      syncCurrentSession();
      refreshSession();
      setNewScramble();
      closeMenu();
      setStatus(`Event set to ${currentSession.eventName}`);
    });
    elements.eventOptions.appendChild(button);
  });
}

function renderAlgorithmMenu() {
  elements.algorithmMenuCategories.innerHTML = "";
  elements.algorithmCaseOptions.innerHTML = "";

  Object.keys(ALGORITHM_LIBRARY).forEach((category) => {
    const categoryButton = document.createElement("button");
    categoryButton.type = "button";
    categoryButton.className = `algorithm-filter${category === state.algorithmCategory ? " active" : ""}`;
    categoryButton.textContent = category;
    categoryButton.addEventListener("click", () => {
      state.algorithmCategory = category;
      state.algorithmIndex = 0;
      state.algorithmFilter = "all";
      renderAlgorithmMenu();
      renderAlgorithmTrainer();
    });
    elements.algorithmMenuCategories.appendChild(categoryButton);
  });

  getAlgorithmCases().forEach((item, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `menu-option${index === state.algorithmIndex ? " active" : ""}`;
    button.innerHTML = `<strong>${item.name}</strong><span>${item.recognition}</span>`;
    button.addEventListener("click", () => {
      state.algorithmIndex = index;
      renderAlgorithmTrainer();
      closeMenu();
    });
    elements.algorithmCaseOptions.appendChild(button);
  });

  if (!elements.algorithmCaseOptions.children.length) {
    const empty = document.createElement("div");
    empty.className = "menu-option";
    empty.innerHTML = "<strong>No learned cases yet</strong><span>Mark a case as learned to show it here.</span>";
    elements.algorithmCaseOptions.appendChild(empty);
  }
}

function openMenu(type) {
  elements.menuOverlay.hidden = false;
  elements.sessionMenu.hidden = type !== "sessions";
  elements.eventMenu.hidden = type !== "events";
  elements.algorithmMenu.hidden = type !== "algorithm";
  elements.settingsMenu.hidden = type !== "settings";

  if (type === "sessions") {
    elements.menuKicker.textContent = "Manage";
    elements.menuTitle.textContent = "Sessions";
    renderSessionMenu();
    elements.newSessionName.value = "";
    elements.newSessionSymbol.value = "";
    elements.newSessionColor.value = "#4f7cff";
    window.setTimeout(() => elements.newSessionName.focus(), 0);
  } else if (type === "events") {
    elements.menuKicker.textContent = "Choose";
    elements.menuTitle.textContent = "Event";
    renderEventMenu();
  } else if (type === "settings") {
    elements.menuKicker.textContent = "Setup";
    elements.menuTitle.textContent = "Settings";
    renderTimingMethodMenu();
  } else {
    elements.menuKicker.textContent = "Choose";
    elements.menuTitle.textContent = "Case";
    renderAlgorithmMenu();
  }
}

function closeMenu() {
  elements.menuOverlay.hidden = true;
}

function createSessionFromMenu() {
  const name = elements.newSessionName.value.trim();
  if (!name) {
    return;
  }

  const currentEvent = getCurrentSession().eventName;
  const newSession = buildSession(name, currentEvent, []);
  newSession.symbol = elements.newSessionSymbol.value.trim() || newSession.symbol;
  newSession.color = elements.newSessionColor.value || newSession.color;
  state.sessions.push(newSession);
  state.currentSessionId = newSession.id;
  syncCurrentSession();
  refreshSession();
  setNewScramble();
  closeMenu();
  elements.newSessionName.value = "";
  elements.newSessionSymbol.value = "";
  setStatus(`Created ${newSession.name}`);
}

function setNewScramble() {
  state.currentScramble = generateEventScramble(getCurrentSession().eventName);
  elements.scramble.textContent = state.currentScramble;
}

function computeMean(solves) {
  const valid = solves
    .map(getSolveValue)
    .filter((value) => Number.isFinite(value));

  if (!valid.length) {
    return null;
  }

  return valid.reduce((sum, value) => sum + value, 0) / valid.length;
}

function computeAverageOf(windowSize) {
  if (state.solves.length < windowSize) {
    return null;
  }

  const slice = state.solves.slice(-windowSize);
  const values = slice.map(getSolveValue);
  const dnfCount = values.filter((value) => !Number.isFinite(value)).length;

  if (dnfCount >= 2) {
    return "DNF";
  }

  const sorted = [...values].sort((a, b) => a - b);
  const trimmed = sorted.slice(1, -1);
  const finite = trimmed.filter((value) => Number.isFinite(value));

  if (!finite.length) {
    return "DNF";
  }

  return finite.reduce((sum, value) => sum + value, 0) / finite.length;
}

function updateStats() {
  const counted = state.solves.length;
  const validTimes = state.solves
    .map(getSolveValue)
    .filter((value) => Number.isFinite(value));

  elements.solveCount.textContent = counted;
  elements.bestTime.textContent = validTimes.length ? formatDuration(Math.min(...validTimes)) : "-";

  const mean = computeMean(state.solves);
  elements.sessionMean.textContent = mean ? formatDuration(mean) : "-";

  const ao5 = computeAverageOf(5);
  elements.avg5.textContent = ao5 === "DNF" ? "DNF" : ao5 ? formatDuration(ao5) : "-";

  const ao12 = computeAverageOf(12);
  elements.avg12.textContent = ao12 === "DNF" ? "DNF" : ao12 ? formatDuration(ao12) : "-";

  const lastSolve = state.solves[state.solves.length - 1];
  elements.lastSolveTime.textContent = lastSolve ? getSolveLabel(lastSolve) : "No solves yet";
}

function updateTable() {
  elements.solveTable.innerHTML = "";
  elements.emptyState.hidden = state.solves.length > 0;

  const latest = [...state.solves].reverse().slice(0, 15);
  latest.forEach((solve, index) => {
    const row = document.createElement("tr");
    const originalIndex = state.solves.length - index;

    row.innerHTML = `
      <td>${originalIndex}</td>
      <td>${getSolveLabel(solve)}</td>
      <td>${solve.penalty || "OK"}</td>
      <td class="scramble-cell">${solve.scramble}</td>
    `;

    elements.solveTable.appendChild(row);
  });
}

function refreshSession() {
  saveSolves();
  updateStats();
  updateTable();
}

function recordSolve(timeMs) {
  const source = state.activeTimerSource || "keyboard";

  state.solves.push({
    id: crypto.randomUUID(),
    time: timeMs,
    scramble: state.currentScramble,
    penalty: null,
    createdAt: Date.now(),
    source,
  });

  refreshSession();
  setNewScramble();
  state.activeTimerSource = null;
}

function setStatus(message) {
  elements.timerStatus.textContent = message;
}

function renderTimer(ms) {
  elements.timerButton.textContent = formatDuration(ms);
}

function formatTypedTimeBuffer(buffer) {
  if (!buffer) {
    return "0.00";
  }

  const padded = buffer.padStart(3, "0");
  const body = padded.slice(0, -2);
  const decimals = padded.slice(-2);
  const normalizedBody = String(Number(body));
  return `${normalizedBody}.${decimals}`;
}

function getTypedBufferMs(buffer) {
  if (!buffer) {
    return null;
  }

  return Number(buffer) * 10;
}

function updateTypedEntryDisplay() {
  if (state.timingMethod !== "typing" || state.timerRunning) {
    return;
  }

  renderTimer(getTypedBufferMs(state.typedTimeBuffer) || 0);
  setStatus(state.typedTimeBuffer ? "Press Enter to save typed time" : "Type your time, then press Enter");
}

function stopReadyState() {
  state.inspectionArmed = false;
  elements.timerButton.classList.remove("ready");
}

function clearBluetoothReadyState() {
  if (state.bluetoothReadyTimeoutId) {
    clearTimeout(state.bluetoothReadyTimeoutId);
    state.bluetoothReadyTimeoutId = null;
  }

  state.inspectionArmed = false;
  elements.timerButton.classList.remove("ready");
}

function startLiveTimer(source = "keyboard") {
  if (state.timerRunning) {
    return;
  }

  clearBluetoothReadyState();
  state.timerRunning = true;
  state.activeTimerSource = source;
  state.timerStart = performance.now();
  elements.timerButton.classList.remove("ready");
  elements.timerButton.classList.add("running");
  setStatus(source === "bluetooth" ? "Bluetooth timer running..." : "Solving...");

  const tick = () => {
    const elapsed = performance.now() - state.timerStart;
    renderTimer(elapsed);
    state.timerFrame = requestAnimationFrame(tick);
  };

  state.timerFrame = requestAnimationFrame(tick);
}

function finalizeSolve(timeMs, source = state.activeTimerSource || "keyboard") {
  if (state.timerFrame) {
    cancelAnimationFrame(state.timerFrame);
    state.timerFrame = null;
  }

  state.timerRunning = false;
  state.activeTimerSource = source;
  elements.timerButton.classList.remove("running");
  renderTimer(timeMs);
  setStatus(source === "bluetooth" ? "Bluetooth solve saved" : "Solve saved");
  recordSolve(timeMs);
}

function stopTimer() {
  if (!state.timerRunning) {
    return;
  }

  const elapsed = performance.now() - state.timerStart;
  finalizeSolve(elapsed, state.activeTimerSource || "keyboard");
}

function beginHoldToStart() {
  if (state.timerRunning || state.holdTimeoutId) {
    return;
  }

  state.pressStartedAt = performance.now();
  setStatus("Hold...");

  state.holdTimeoutId = window.setTimeout(() => {
    state.inspectionArmed = true;
    elements.timerButton.classList.add("ready");
    setStatus("Release to start");
  }, HOLD_TO_READY_MS);
}

function cancelHoldToStart() {
  if (state.holdTimeoutId) {
    clearTimeout(state.holdTimeoutId);
    state.holdTimeoutId = null;
  }

  if (!state.inspectionArmed && !state.timerRunning) {
    setStatus("Ready when you are");
  }
}

function handlePressEnd() {
  if (state.timerRunning) {
    if (state.activeTimerSource === "keyboard") {
      stopTimer();
    }
    return;
  }

  cancelHoldToStart();

  if (state.inspectionArmed) {
    state.holdTimeoutId = null;
    startLiveTimer("keyboard");
  }
}

function applyPenalty(penalty) {
  const lastSolve = state.solves[state.solves.length - 1];
  if (!lastSolve) {
    return;
  }

  lastSolve.penalty = penalty;
  refreshSession();
}

function removeLastSolve() {
  if (!state.solves.length) {
    return;
  }

  state.solves.pop();
  refreshSession();
  setStatus("Last solve removed");
}

function clearSession() {
  state.solves = [];
  refreshSession();
  renderTimer(0);
  setStatus("Session cleared");
}

function supportsBluetooth() {
  return Boolean(navigator.bluetooth && window.isSecureContext);
}

function setBluetoothStatus(message, connected = state.bluetooth.connected) {
  elements.bluetoothStatusDetail.textContent = simplifyBluetoothStatus(message, connected);
  elements.bluetoothChip.textContent = connected ? "Connected" : "Disconnected";
  elements.bluetoothChip.classList.toggle("connected", connected);
}

function simplifyBluetoothStatus(message, connected) {
  if (String(message || "").toLowerCase().includes("stackmat")) {
    return "Stackmat timer selected";
  }

  if (connected) {
    return "Timer connected";
  }

  const normalized = String(message || "").toLowerCase();
  if (normalized.includes("unsupported") || normalized.includes("not supported") || normalized.includes("unavailable")) {
    return "Timer not supported";
  }

  if (normalized.includes("connected")) {
    return "Timer connected";
  }

  return "Ready for a Bluetooth timer";
}

function updateBluetoothDeviceLabel() {
  elements.bluetoothDeviceLabel.textContent = state.bluetooth.device?.name || "None";
}

function isStackmatMode() {
  return elements.hardwareType.value === "stackmat";
}

function updateHardwareModeUI() {
  if (isStackmatMode()) {
    elements.hardwareFilterLabel.textContent = "Stackmat Input";
    elements.bluetoothDeviceName.value = "Microphone input";
    elements.bluetoothDeviceName.disabled = true;
    elements.bluetoothConnect.textContent = "Stackmat Soon";
    elements.bluetoothDisconnect.disabled = true;
    setBluetoothStatus("Stackmat timer selected", false);
    return;
  }

  elements.hardwareFilterLabel.textContent = "Device Name Filter";
  elements.bluetoothDeviceName.disabled = false;
  if (!elements.bluetoothDeviceName.value || elements.bluetoothDeviceName.value === "Microphone input") {
    elements.bluetoothDeviceName.value = DEFAULT_BLUETOOTH_CONFIG.deviceNamePrefix;
  }
  elements.bluetoothConnect.textContent = "Connect Timer";
  elements.bluetoothDisconnect.disabled = false;
  if (!state.bluetooth.connected) {
    setBluetoothStatus("Ready for a Bluetooth timer", false);
  }
}

function getBluetoothProfileConfig() {
  const deviceNamePrefix = elements.bluetoothDeviceName.value.trim();

  return {
    profileKey: DEFAULT_BLUETOOTH_CONFIG.profileKey,
    deviceNamePrefix,
    serviceUuid: DEFAULT_BLUETOOTH_CONFIG.serviceUuid,
    characteristicUuid: DEFAULT_BLUETOOTH_CONFIG.characteristicUuid,
    parser: DEFAULT_BLUETOOTH_CONFIG.parser,
    readMode: DEFAULT_BLUETOOTH_CONFIG.readMode,
    pollInterval: DEFAULT_BLUETOOTH_CONFIG.pollInterval,
  };
}

function getGanCharacteristicCandidates(config) {
  const candidates = [];

  if (config.characteristicUuid) {
    candidates.push(config.characteristicUuid);
  }

  ["0000fff6-0000-1000-8000-00805f9b34fb", "0000fff5-0000-1000-8000-00805f9b34fb", "0000fff2-0000-1000-8000-00805f9b34fb"]
    .forEach((uuid) => {
      if (!candidates.includes(uuid)) {
        candidates.push(uuid);
      }
    });

  return candidates;
}

function validateBluetoothConfig(config) {
  if (!navigator.bluetooth) {
    return "This browser does not expose Web Bluetooth. Try Chrome or Edge.";
  }

  if (!window.isSecureContext) {
    return "Bluetooth needs a secure context. Open this on localhost or HTTPS instead of file://.";
  }

  if (!config.serviceUuid || !config.characteristicUuid) {
    return "Enter both a service UUID and a characteristic UUID.";
  }

  return null;
}

function createPayloadSignature(dataView) {
  return Array.from(new Uint8Array(dataView.buffer, dataView.byteOffset, dataView.byteLength)).join(",");
}

function decodeUtf8(dataView) {
  return new TextDecoder().decode(new Uint8Array(dataView.buffer, dataView.byteOffset, dataView.byteLength)).trim();
}

function formatBytes(dataView) {
  return Array
    .from(new Uint8Array(dataView.buffer, dataView.byteOffset, dataView.byteLength))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join(" ");
}

function parseTimeText(text, parser) {
  const numeric = Number(text);
  if (Number.isNaN(numeric)) {
    return null;
  }

  return parser === "utf8-seconds" ? Math.round(numeric * 1000) : Math.round(numeric);
}

function parseBluetoothPayload(dataView, parser) {
  if (parser === "gan-display") {
    if (dataView.byteLength < 4) {
      return null;
    }

    let minutes = dataView.getUint8(0);
    let seconds = dataView.getUint8(1);
    let milliseconds = dataView.getUint16(2, true);

    const timestampLooksValid = minutes < 60 && seconds < 60 && milliseconds < 1000;

    if (!timestampLooksValid) {
      const uint32ms = dataView.getUint32(0, true);
      return { type: "time", timeMs: uint32ms, mode: "display" };
    }

    return { type: "time", timeMs: ((minutes * 60) + seconds) * 1000 + milliseconds, mode: "display" };
  }

  if (parser === "gan-state") {
    if (dataView.byteLength < 4) {
      return null;
    }

    const prefix = dataView.getUint8(0);
    const dataPrefix = dataView.getUint8(2);
    const stateCode = dataView.getUint8(3);

    if (prefix !== 0xfe || dataPrefix !== 0x01) {
      return null;
    }

    if (stateCode === 0x03) {
      return { type: "start" };
    }

    if (stateCode === 0x01 || stateCode === 0x06) {
      return { type: "ready" };
    }

    if ((stateCode === 0x04 || stateCode === 0x05) && dataView.byteLength >= 8) {
      const minutes = dataView.getUint8(4);
      const seconds = dataView.getUint8(5);
      const milliseconds = dataView.getUint16(6, true);
      return { type: "time", timeMs: ((minutes * 60) + seconds) * 1000 + milliseconds };
    }

    return null;
  }

  if (parser === "uint32-ms") {
    if (dataView.byteLength < 4) {
      return null;
    }

    return { type: "time", timeMs: dataView.getUint32(0, true) };
  }

  if (parser === "uint16-centiseconds") {
    if (dataView.byteLength < 2) {
      return null;
    }

    return { type: "time", timeMs: dataView.getUint16(0, true) * 10 };
  }

  if (parser === "utf8-seconds" || parser === "utf8-milliseconds") {
    const text = decodeUtf8(dataView);
    const timeMs = parseTimeText(text, parser);
    return timeMs === null ? null : { type: "time", timeMs };
  }

  if (parser === "utf8-event") {
    const text = decodeUtf8(dataView);
    const upper = text.toUpperCase();

    if (upper === "START" || upper === "ARM" || upper === "RUNNING") {
      return { type: "start" };
    }

    if (upper === "READY" || upper === "IDLE") {
      return { type: "ready" };
    }

    const stopMatch = upper.match(/(?:STOP|TIME|FINISH)[:= ]([0-9]+(?:\.[0-9]+)?)/);
    if (stopMatch) {
      return { type: "time", timeMs: Math.round(Number(stopMatch[1])) };
    }

    const secondsMatch = upper.match(/([0-9]+\.[0-9]+)/);
    if (secondsMatch) {
      return { type: "time", timeMs: Math.round(Number(secondsMatch[1]) * 1000) };
    }

    const integerMatch = upper.match(/([0-9]{3,})/);
    if (integerMatch) {
      return { type: "time", timeMs: Number(integerMatch[1]) };
    }
  }

  if (parser === "json-event") {
    const text = decodeUtf8(dataView);

    try {
      const parsed = JSON.parse(text);

      if (parsed.type === "start") {
        return { type: "start" };
      }

      if (parsed.type === "ready") {
        return { type: "ready" };
      }

      if (parsed.type === "stop" || typeof parsed.timeMs === "number") {
        return { type: "time", timeMs: Math.round(parsed.timeMs || 0) };
      }
    } catch (error) {
      return null;
    }
  }

  return null;
}

function handleBluetoothEvent(event) {
  if (!event) {
    return;
  }

  if (event.mode === "display") {
    handleBluetoothDisplayTime(event.timeMs);
    return;
  }

  if (event.type === "start") {
    if (!state.timerRunning) {
      startLiveTimer("bluetooth");
    }
    return;
  }

  if (event.type === "ready") {
    if (state.inspectionArmed || state.bluetoothReadyTimeoutId) {
      return;
    }

    state.bluetoothReadyTimeoutId = window.setTimeout(() => {
      state.inspectionArmed = true;
      elements.timerButton.classList.add("ready");
      setStatus("Bluetooth timer armed");
      state.bluetoothReadyTimeoutId = null;
    }, HOLD_TO_READY_MS);
    return;
  }

  if (event.type === "time" && typeof event.timeMs === "number" && event.timeMs >= 0) {
    if (event.timeMs === 0) {
      clearBluetoothReadyState();
      if (state.timerFrame) {
        cancelAnimationFrame(state.timerFrame);
        state.timerFrame = null;
      }

      state.timerRunning = false;
      state.activeTimerSource = null;
      elements.timerButton.classList.remove("running");
      elements.timerButton.classList.remove("ready");
      renderTimer(0);
      setStatus("Timer reset");
      return;
    }

    finalizeSolve(event.timeMs, "bluetooth");
  }
}

function handleBluetoothDisplayTime(timeMs) {
  const previous = state.bluetooth.lastObservedTimeMs;
  state.bluetooth.lastObservedTimeMs = timeMs;

  if (timeMs > 0) {
    state.bluetooth.hasSeenNonZero = true;
  }

  if (!state.bluetooth.hasSeenNonZero) {
    return;
  }

  if (previous === null) {
    return;
  }

  if (timeMs > previous) {
    state.bluetooth.stablePollCount = 0;
    if (!state.timerRunning) {
      startLiveTimer("bluetooth");
    }
    return;
  }

  if (timeMs === previous && state.timerRunning) {
    state.bluetooth.stablePollCount += 1;
    if (state.bluetooth.stablePollCount >= 2 && timeMs > 0) {
      finalizeSolve(timeMs, "bluetooth");
      state.bluetooth.stablePollCount = 0;
      state.bluetooth.hasSeenNonZero = false;
    }
    return;
  }

  if (timeMs === 0 && previous > 0 && !state.timerRunning) {
    state.bluetooth.stablePollCount = 0;
    state.bluetooth.hasSeenNonZero = false;
  }
}

function onBluetoothCharacteristicValueChanged(domEvent) {
  const dataView = domEvent.target.value;
  const parser = state.bluetooth.parser || DEFAULT_BLUETOOTH_CONFIG.parser;
  const signature = createPayloadSignature(dataView);
  if (dataView.byteLength === 0) {
    return;
  }

  if (signature === state.bluetooth.lastPayloadSignature && state.bluetooth.readMode === "poll") {
    return;
  }

  state.bluetooth.lastPayloadSignature = signature;
  const parsed = parseBluetoothPayload(dataView, parser);
  handleBluetoothEvent(parsed);
}

async function pollBluetoothCharacteristic(intervalMs) {
  if (!state.bluetooth.characteristic) {
    return;
  }

  state.bluetooth.pollTimerId = window.setInterval(async () => {
    try {
      const value = await state.bluetooth.characteristic.readValue();
      onBluetoothCharacteristicValueChanged({ target: { value } });
    } catch (error) {
      setBluetoothStatus(`Polling failed: ${error.message}`, false);
    }
  }, intervalMs);
}

function clearBluetoothPolling() {
  if (state.bluetooth.pollTimerId) {
    clearInterval(state.bluetooth.pollTimerId);
    state.bluetooth.pollTimerId = null;
  }
}

function resetBluetoothState(overrides = {}) {
  state.bluetooth = createBluetoothState({
    rememberedDeviceId: state.bluetooth.rememberedDeviceId,
    rememberedDeviceName: state.bluetooth.rememberedDeviceName,
    shouldReconnect: state.bluetooth.shouldReconnect,
    manualDisconnect: state.bluetooth.manualDisconnect,
    reconnectInFlight: state.bluetooth.reconnectInFlight,
    ...overrides,
  });
}

function suspendBluetoothReconnect() {
  state.bluetooth.shouldReconnect = false;
  state.bluetooth.reconnectInFlight = false;
}

function handleBluetoothDisconnect() {
  const shouldReconnect = state.bluetooth.shouldReconnect && !state.bluetooth.manualDisconnect;
  clearBluetoothPolling();
  clearBluetoothReadyState();

  if (state.bluetooth.characteristic) {
    state.bluetooth.characteristic.removeEventListener("characteristicvaluechanged", onBluetoothCharacteristicValueChanged);
  }
  resetBluetoothState({
    shouldReconnect,
    manualDisconnect: false,
    reconnectInFlight: false,
  });

  updateBluetoothDeviceLabel();
  setBluetoothStatus(shouldReconnect ? "Ready for a Bluetooth timer" : "Disconnected", false);
}

function buildBluetoothRequestOptions(config) {
  const requestOptions = {
    acceptAllDevices: true,
    optionalServices: [config.serviceUuid],
  };

  if (config.deviceNamePrefix) {
    requestOptions.filters = [{ namePrefix: config.deviceNamePrefix }];
    delete requestOptions.acceptAllDevices;
  }

  return requestOptions;
}

async function resolveCharacteristic(service, config) {
  if (config.profileKey !== "gan-halo") {
    const characteristic = await service.getCharacteristic(config.characteristicUuid);
    return {
      characteristic,
      resolvedUuid: characteristic.uuid,
      preferredMode: config.readMode,
      parser: config.parser,
    };
  }

  const candidates = getGanCharacteristicCandidates(config);
  const attempts = [];
  const notifyCandidates = [];
  const readCandidates = [];

  for (const uuid of candidates) {
    try {
      const characteristic = await service.getCharacteristic(uuid);
      const props = characteristic.properties || {};

      if (props.notify || props.indicate) {
        notifyCandidates.push({
          characteristic,
          resolvedUuid: characteristic.uuid,
          preferredMode: "notify",
          parser: uuid.endsWith("fff5-0000-1000-8000-00805f9b34fb") ? "gan-state" : config.parser,
        });
        continue;
      }

      if (props.read) {
        readCandidates.push({
          characteristic,
          resolvedUuid: characteristic.uuid,
          preferredMode: "poll",
          parser: uuid.endsWith("fff2-0000-1000-8000-00805f9b34fb") || uuid.endsWith("fff6-0000-1000-8000-00805f9b34fb")
            ? "gan-display"
            : (config.parser === "gan-state" ? "uint32-ms" : config.parser),
        });
        continue;
      }

      attempts.push(`${uuid} exists but exposes no readable/notifiable properties`);
    } catch (error) {
      attempts.push(`${uuid} unavailable`);
    }
  }

  if (notifyCandidates.length) {
    return notifyCandidates[0];
  }

  if (readCandidates.length) {
    return readCandidates[0];
  }

  throw new Error(`No usable GAN timer characteristic found. Tried: ${attempts.join("; ")}`);
}

async function connectToBluetoothDevice(device, config) {
  const server = await device.gatt.connect();
  const service = await server.getPrimaryService(config.serviceUuid);
  const resolved = await resolveCharacteristic(service, config);
  const characteristic = resolved.characteristic;

  clearBluetoothPolling();
  resetBluetoothState({
    rememberedDeviceId: device.id || state.bluetooth.rememberedDeviceId,
    rememberedDeviceName: device.name || state.bluetooth.rememberedDeviceName,
    shouldReconnect: true,
    manualDisconnect: false,
    reconnectInFlight: false,
  });

  state.bluetooth.device = device;
  state.bluetooth.server = server;
  state.bluetooth.service = service;
  state.bluetooth.characteristic = characteristic;
  state.bluetooth.connected = true;
  state.bluetooth.profile = config.profileKey;
  state.bluetooth.parser = resolved.parser;
  state.bluetooth.resolvedUuid = resolved.resolvedUuid;
  state.bluetooth.readMode = resolved.preferredMode;
  state.bluetooth.lastPayloadSignature = "";
  state.bluetooth.lastObservedTimeMs = null;
  state.bluetooth.stablePollCount = 0;
  state.bluetooth.hasSeenNonZero = false;

  saveBluetoothConfig();
  device.addEventListener("gattserverdisconnected", handleBluetoothDisconnect, { once: true });
  updateBluetoothDeviceLabel();

  if (resolved.preferredMode === "notify") {
    await characteristic.startNotifications();
    characteristic.addEventListener("characteristicvaluechanged", onBluetoothCharacteristicValueChanged);
    setBluetoothStatus("Connected and listening for notifications", true);
  } else {
    await pollBluetoothCharacteristic(config.pollInterval);
    setBluetoothStatus(`Connected and polling every ${config.pollInterval} ms`, true);
  }
}

async function connectBluetoothTimer() {
  if (isStackmatMode()) {
    setBluetoothStatus("Stackmat timer selected", false);
    return;
  }

  const config = getBluetoothProfileConfig();
  const validationError = validateBluetoothConfig(config);

  if (validationError) {
    setBluetoothStatus(validationError, false);
    return;
  }

  suspendBluetoothReconnect();
  state.bluetooth.manualDisconnect = false;
  state.bluetooth.shouldReconnect = true;
  setBluetoothStatus("Ready for a Bluetooth timer", false);

  try {
    if (state.bluetooth.connected && state.bluetooth.device?.gatt?.connected) {
      setBluetoothStatus("Connected and listening for notifications", true);
      return;
    }

    const requestOptions = buildBluetoothRequestOptions(config);
    const device = await navigator.bluetooth.requestDevice(requestOptions);
    await connectToBluetoothDevice(device, config);
  } catch (error) {
    if (error.name === "NotFoundError") {
      setBluetoothStatus("Ready for a Bluetooth timer", false);
      return;
    }

    if (error.name === "SecurityError") {
      handleBluetoothDisconnect();
      setBluetoothStatus("Timer not supported", false);
      return;
    }

    handleBluetoothDisconnect();
    setBluetoothStatus("Timer not supported", false);
  }
}

async function attemptBluetoothReconnect() {
  if (
    !navigator.bluetooth?.getDevices
    || state.bluetooth.connected
    || state.bluetooth.reconnectInFlight
    || !state.bluetooth.shouldReconnect
    || (!state.bluetooth.rememberedDeviceId && !state.bluetooth.rememberedDeviceName)
  ) {
    return;
  }

  const config = getBluetoothProfileConfig();
  state.bluetooth.reconnectInFlight = true;

  try {
    const devices = await navigator.bluetooth.getDevices();
    const remembered = devices.find((device) =>
      (state.bluetooth.rememberedDeviceId && device.id === state.bluetooth.rememberedDeviceId)
      || (state.bluetooth.rememberedDeviceName && device.name === state.bluetooth.rememberedDeviceName)
    );

    if (!remembered) {
      state.bluetooth.reconnectInFlight = false;
      return;
    }

    await connectToBluetoothDevice(remembered, config);
  } catch (error) {
    state.bluetooth.reconnectInFlight = false;
  }
}

function disconnectBluetoothTimer() {
  if (isStackmatMode()) {
    setBluetoothStatus("Stackmat timer selected", false);
    return;
  }

  state.bluetooth.shouldReconnect = false;
  state.bluetooth.manualDisconnect = true;
  clearBluetoothPolling();

  if (state.bluetooth.characteristic) {
    state.bluetooth.characteristic.removeEventListener("characteristicvaluechanged", onBluetoothCharacteristicValueChanged);
  }

  if (state.bluetooth.device?.gatt?.connected) {
    state.bluetooth.device.gatt.disconnect();
  } else {
    handleBluetoothDisconnect();
  }
}

function onKeyDown(event) {
  if (event.repeat) {
    return;
  }

  const isSpace = event.code === "Space" || event.key === " ";
  const typingElement = document.activeElement;
  const typingTag = typingElement ? typingElement.tagName : "";

  if (typingTag === "INPUT" || typingTag === "TEXTAREA") {
    return;
  }

  if (state.timingMethod === "typing" && !state.timerRunning) {
    if (/^[0-9]$/.test(event.key)) {
      event.preventDefault();
      state.typedTimeBuffer = `${state.typedTimeBuffer}${event.key}`.slice(-7);
      updateTypedEntryDisplay();
      return;
    }

    if (event.key === "Backspace") {
      event.preventDefault();
      state.typedTimeBuffer = state.typedTimeBuffer.slice(0, -1);
      updateTypedEntryDisplay();
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      state.typedTimeBuffer = "";
      updateTypedEntryDisplay();
      return;
    }

    if (event.key === "Enter") {
      const typedMs = getTypedBufferMs(state.typedTimeBuffer);
      if (typedMs !== null && typedMs > 0) {
        event.preventDefault();
        recordSolve(typedMs);
        renderTimer(typedMs);
        state.typedTimeBuffer = "";
        setStatus("Typed solve saved");
      }
      return;
    }
  }

  if (state.timerRunning) {
    event.preventDefault();
    state.suppressSpaceKeyUp = isSpace;
    stopTimer();
    return;
  }

  if (isSpace) {
    event.preventDefault();
    if (state.timingMethod === "normal") {
      startLiveTimer("keyboard");
      state.suppressSpaceKeyUp = true;
      return;
    }
    beginHoldToStart();
  }
}

function onKeyUp(event) {
  const isSpace = event.code === "Space" || event.key === " ";

  if (!isSpace) {
    return;
  }

  event.preventDefault();

  if (state.suppressSpaceKeyUp) {
    state.suppressSpaceKeyUp = false;
    return;
  }

  handlePressEnd();
}

elements.newScramble.addEventListener("click", () => {
  setNewScramble();
  setStatus("Fresh scramble generated");
});

elements.algorithmChangeCase.addEventListener("click", () => openMenu("algorithm"));
elements.algorithmRandomCase.addEventListener("click", chooseRandomAlgorithmCase);
elements.algorithmCopy.addEventListener("click", copyCurrentAlgorithm);
elements.algorithmShowLearned.addEventListener("click", toggleAlgorithmLearnedView);
elements.algorithmMarkLearning.addEventListener("click", () => updateAlgorithmProgress(ALGORITHM_PROGRESS_STATES.LEARNING));
elements.algorithmToggleLearned.addEventListener("click", toggleAlgorithmLearned);
elements.algorithmMarkNotLearned.addEventListener("click", () => updateAlgorithmProgress(ALGORITHM_PROGRESS_STATES.NOT_LEARNED));
elements.manageSessions.addEventListener("click", manageSessions);
elements.changeEvent.addEventListener("click", changeEvent);
elements.openSettings.addEventListener("click", () => openMenu("settings"));
elements.openTrainer.addEventListener("click", openTrainerDrawer);
elements.closeTrainer.addEventListener("click", closeTrainerDrawer);
elements.trainerBackdrop.addEventListener("click", closeTrainerDrawer);
elements.closeMenu.addEventListener("click", closeMenu);
elements.menuBackdrop.addEventListener("click", closeMenu);
elements.createSession.addEventListener("click", createSessionFromMenu);
elements.timingMethodButtons.forEach((button) => {
  button.addEventListener("click", () => setTimingMethod(button.dataset.mode));
});
elements.themeMethodButtons.forEach((button) => {
  button.addEventListener("click", () => setTheme(button.dataset.theme));
});
elements.newSessionName.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    createSessionFromMenu();
  }
});
elements.undoSolve.addEventListener("click", removeLastSolve);
elements.clearSession.addEventListener("click", clearSession);
elements.plusTwo.addEventListener("click", () => applyPenalty("+2"));
elements.markDnf.addEventListener("click", () => applyPenalty("DNF"));
elements.removePenalty.addEventListener("click", () => applyPenalty(null));
elements.hardwareType.addEventListener("change", () => {
  saveBluetoothConfig();
  updateHardwareModeUI();
});
elements.bluetoothConnect.addEventListener("click", connectBluetoothTimer);
elements.bluetoothDisconnect.addEventListener("click", disconnectBluetoothTimer);

elements.timerButton.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  if (!state.timerRunning && state.timingMethod !== "normal") {
    beginHoldToStart();
  }
});

elements.timerButton.addEventListener("pointerup", (event) => {
  event.preventDefault();
  if (state.timerRunning) {
    if (state.activeTimerSource === "keyboard") {
      stopTimer();
    }
    return;
  }

  if (state.timingMethod === "normal") {
    startLiveTimer("keyboard");
    return;
  }

  handlePressEnd();
});

elements.timerButton.addEventListener("pointerleave", () => {
  if (!state.timerRunning) {
    cancelHoldToStart();
    stopReadyState();
  }
});

document.addEventListener("keydown", onKeyDown, true);
document.addEventListener("keyup", onKeyUp, true);
document.addEventListener("keypress", (event) => {
  if (state.timerRunning && (event.code === "Space" || event.key === " ")) {
    event.preventDefault();
  }
}, true);
window.addEventListener("blur", () => {
  cancelHoldToStart();
  stopReadyState();
  state.suppressSpaceKeyUp = false;
});
window.addEventListener("focus", () => {
  attemptBluetoothReconnect();
});
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    attemptBluetoothReconnect();
  }
});
window.addEventListener("pagehide", persistAllState);
window.addEventListener("beforeunload", persistAllState);

applyAlgorithmReferencePatterns();
setNewScramble();
syncCurrentSession();
applyTheme();
updateTimingMethodUI();
renderTimer(0);
refreshSession();
renderAlgorithmTrainer();
hydrateBluetoothConfig();
updateHardwareModeUI();
renderTimingMethodMenu();
updateBluetoothDeviceLabel();
setBluetoothStatus(
  isStackmatMode()
    ? "Stackmat timer selected"
    : supportsBluetooth()
    ? "Ready for a Bluetooth timer"
    : "Timer not supported",
  false
);
if (state.timingMethod === "typing") {
  updateTypedEntryDisplay();
}
if (!isStackmatMode()) {
  attemptBluetoothReconnect();
}
