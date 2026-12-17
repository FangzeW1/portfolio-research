// Series II: emotions, disciplines and abstract forces.
// Each motif is drawn from its own original geometric paths, not image assets.
export const seriesTwo = [
  {
    id: "joy", name: "Joy", rarity: "Common", weight: 100,
    colors: ["#eea948", "#ffd579", "#fff1bb"],
    description: "A warmth that spills beyond its source, making even ordinary moments shine.",
    motif: [
      ...Array.from({length:8},(_,i)=>({p:"M100 40 L106 56 L100 63 L94 56Z",f:i%2,r:i*45})),
      {p:"M100 65 A35 35 0 1 1 99.99 65Z",f:0},
      {p:"M100 71 A29 29 0 1 1 99.99 71Z",f:1},
      {p:"M82 106 Q100 126 118 106",s:2,w:5},
      {p:"M81 92 Q85 87 89 92 M111 92 Q115 87 119 92",s:2,w:4}
    ]
  },
  {
    id: "anger", name: "Anger", rarity: "Common", weight: 100,
    colors: ["#ef644f", "#aa3044", "#ffd1a0"],
    description: "A storm born within, capable of breaking a cage or burning the hands that hold it.",
    motif: [
      {p:"M100 40 L114 69 L145 54 L132 87 L161 100 L132 113 L145 146 L114 132 L100 160 L86 132 L55 146 L68 113 L39 100 L68 87 L55 54 L86 69Z",f:1},
      {p:"M100 54 L111 80 L137 70 L124 95 L148 100 L124 105 L137 130 L111 120 L100 146 L89 120 L63 130 L76 105 L52 100 L76 95 L63 70 L89 80Z",s:0,w:3},
      {p:"M68 87 L94 101 L68 105Z M132 87 L106 101 L132 105Z",f:2},
      {p:"M86 124 L100 113 L114 124",s:0,w:5}
    ]
  },
  {
    id: "sorrow", name: "Sorrow", rarity: "Common", weight: 100,
    colors: ["#7286b7", "#b3c0e0", "#e7e9f7"],
    description: "The rain that falls when words fail, carrying what the heart cannot keep.",
    motif: [
      {p:"M45 83 Q100 36 155 83 Q100 119 45 83Z",s:1,w:4},
      {p:"M100 68 A15 15 0 1 1 99.99 68Z",f:0},
      {p:"M100 73 A10 10 0 1 1 99.99 73Z",f:2},
      {p:"M100 100 C94 116 83 127 83 139 A17 17 0 0 0 117 139 C117 127 106 116 100 100Z",f:0},
      {p:"M94 132 Q89 141 97 145",s:2,w:3},
      {p:"M65 63 L58 52 M135 63 L142 52",s:0,w:3}
    ]
  },
  {
    id: "magic", name: "Magic", rarity: "Rare", weight: 20,
    colors: ["#a98af1", "#f0b8ff", "#fff0d0"],
    description: "The impossible made briefly real, when wonder becomes a force of its own.",
    motif: [
      {p:"M55 147 L116 75 L125 84 L64 156Z",f:0},
      {p:"M60 147 L121 80",s:1,w:2},
      {p:"M126 42 L132 65 L154 71 L132 77 L126 100 L120 77 L98 71 L120 65Z",f:2},
      {p:"M126 57 L130 71 L126 85 L122 71Z",f:1},
      {p:"M67 52 L71 64 L83 68 L71 72 L67 84 L63 72 L51 68 L63 64Z M143 110 L147 119 L156 123 L147 127 L143 136 L139 127 L130 123 L139 119Z",f:1},
      {p:"M85 94 L91 100 L85 106 L79 100Z M109 128 L115 134 L109 140 L103 134Z",f:0}
    ]
  },
  {
    id: "science", name: "Science", rarity: "Uncommon", weight: 50,
    colors: ["#54bba9", "#ade7dd", "#f2fff1"],
    description: "A question asked of the universe, and the patience to listen to its answer.",
    motif: [
      ...Array.from({length:3},(_,i)=>({p:"M43 100 C43 65 157 65 157 100 C157 135 43 135 43 100Z",s:i===1?1:0,w:4,r:i*60})),
      {p:"M100 91 A9 9 0 1 1 99.99 91Z",f:2},
      ...Array.from({length:3},(_,i)=>({p:"M147 94 A6 6 0 1 1 146.99 94Z",f:2,r:i*120}))
    ]
  },
  {
    id: "alchemy", name: "Alchemy", rarity: "Rare", weight: 20,
    colors: ["#c6ae62", "#6bcf9a", "#f6e5aa"],
    description: "The art of transformation, seeking something extraordinary within the ordinary.",
    motif: [
      {p:"M82 47 H118 V59 H111 V84 L143 133 Q149 146 135 147 H65 Q51 146 57 133 L89 84 V59 H82Z",s:2,w:4},
      {p:"M76 114 Q87 103 100 114 T124 114 L140 139 H60Z",f:1},
      {p:"M100 76 L125 119 H75Z",s:0,w:3},
      {p:"M83 105 H117",s:0,w:3},
      {p:"M94 124 A4 4 0 1 1 93.99 124Z M112 130 A3 3 0 1 1 111.99 130Z M101 51 A4 4 0 1 1 100.99 51Z",f:2}
    ]
  },
  {
    id: "love", name: "Love", rarity: "Uncommon", weight: 50,
    colors: ["#dd7798", "#f7b8c7", "#ffe9e0"],
    description: "Two paths that need not merge, but choose to walk beside one another.",
    motif: [
      {p:"M100 145 C87 129 47 104 47 78 C47 52 76 46 94 66 C113 42 151 55 153 80 C155 107 116 130 100 145Z",s:0,w:5},
      {p:"M99 129 C88 115 60 95 62 79 C64 62 82 62 95 79 C110 98 120 112 132 100 C145 87 135 66 119 72 C108 76 101 89 93 100 C82 116 70 111 62 100",s:1,w:6},
      {p:"M100 88 L105 96 L113 100 L105 104 L100 112 L95 104 L87 100 L95 96Z",f:2},
      {p:"M100 40 V49 M48 137 L57 130 M152 137 L143 130",s:1,w:3}
    ]
  },
  {
    id: "duality", name: "Duality", rarity: "Mythic", weight: 8,
    colors: ["#ded6b6", "#7764a5", "#bdb0ed"],
    description: "Opposites held together, neither complete without the existence of the other.",
    motif: [
      {p:"M100 43 A57 57 0 1 1 99.99 43Z",f:1},
      {p:"M100 43 A57 57 0 0 0 100 157 A28.5 28.5 0 0 0 100 100 A28.5 28.5 0 0 1 100 43Z",f:0},
      {p:"M100 65 L109 71.5 L100 78 L91 71.5Z",f:0},
      {p:"M100 122 L109 128.5 L100 135 L91 128.5Z",f:1},
      {p:"M100 43 A57 57 0 1 1 99.99 43Z",s:2,w:2},
      {p:"M100 35 V42 M100 158 V165",s:2,w:2}
    ]
  },
  {
    id: "crystal", name: "Crystal", rarity: "Uncommon", weight: 50,
    colors: ["#9a85d8", "#bde7ef", "#f3edff"],
    description: "Geometry born in darkness, gathering hidden light into a thousand facets.",
    motif: [
      {p:"M61 77 L79 63 L91 83 L86 139 L67 150 L54 130Z",f:0},
      {p:"M120 75 L141 57 L152 86 L146 136 L127 151 L115 133Z",f:0},
      {p:"M61 77 L79 63 L75 108 L54 130Z M141 57 L152 86 L130 114 L120 75Z",f:1},
      {p:"M100 38 L126 63 L122 130 L100 157 L78 130 L74 63Z",f:1},
      {p:"M100 38 L100 87 L74 63Z M100 87 L122 130 L100 157Z M78 130 L100 87 L100 157Z",f:0},
      {p:"M100 38 V87 L126 63 M100 87 L78 130 M100 87 L122 130",s:2,w:2},
      {p:"M100 58 V73",s:2,w:4}
    ]
  },
  {
    id: "blood", name: "Blood", rarity: "Uncommon", weight: 50,
    colors: ["#d44b62", "#8f2943", "#f7a4a4"],
    description: "The red thread that binds the body to its beating heart.",
    motif: [
      {p:"M100 39 C85 70 53 91 53 118 C53 142 73 157 100 157 C127 157 147 142 147 118 C147 91 115 70 100 39Z",f:1},
      {p:"M100 47 C86 76 62 98 62 118 A38 38 0 1 0 138 118 C138 98 114 76 100 47Z",s:0,w:4},
      {p:"M64 118 H84 L95 94 L108 139 L117 118 H136",s:2,w:5},
      {p:"M81 84 Q71 98 68 109",s:0,w:3}
    ]
  },
  {
    id: "time", name: "Time", rarity: "Mythic", weight: 8,
    colors: ["#c8a76c", "#f3dfab", "#a4d8cb"],
    description: "The one river that never turns back, carrying all things toward their next form.",
    motif: [
      {p:"M62 48 H138 M62 152 H138",s:0,w:8},
      {p:"M70 55 C70 85 83 89 100 100 C117 89 130 85 130 55 M70 145 C70 115 83 111 100 100 C117 111 130 115 130 145",s:1,w:4},
      {p:"M78 68 H122 Q118 85 100 94 Q82 85 78 68Z",f:0},
      {p:"M77 143 L100 119 L123 143Z",f:0},
      {p:"M100 96 V117",s:1,w:3},
      {p:"M45 86 L51 100 L45 114 M155 86 L149 100 L155 114",s:2,w:3}
    ]
  },
  {
    id: "space", name: "Space", rarity: "Mythic", weight: 8,
    colors: ["#7c70dd", "#b7a7ff", "#d4efff"],
    description: "The vast distance between every star, holding room for everything yet unknown.",
    motif: [
      ...Array.from({length:3},(_,i)=>({p:"M100 100 C83 88 108 69 129 86 C157 111 125 144 93 135 C55 126 50 87 73 66",s:i===0?2:0,w:i===0?4:6,r:i*120})),
      {p:"M100 88 L104 96 L112 100 L104 104 L100 112 L96 104 L88 100 L96 96Z",f:1},
      {p:"M56 52 L59 59 L66 62 L59 65 L56 72 L53 65 L46 62 L53 59Z M145 132 L148 139 L155 142 L148 145 L145 152 L142 145 L135 142 L142 139Z",f:2},
      {p:"M142 54 L147 59 L142 64 L137 59Z M55 131 L60 136 L55 141 L50 136Z",f:1}
    ]
  },
  {
    id: "dream", name: "Dream", rarity: "Uncommon", weight: 50,
    colors: ["#ad82d0", "#e6c9ee", "#f8d6a1"],
    description: "A world woven behind closed eyes, where the impossible has no name.",
    motif: [
      {p:"M57 112 Q100 143 143 112",s:1,w:5},
      {p:"M69 121 L65 131 M85 128 L83 140 M100 131 V143 M115 128 L117 140 M131 121 L135 131",s:0,w:3},
      {p:"M100 40 L106 57 L123 63 L106 69 L100 86 L94 69 L77 63 L94 57Z",f:2},
      {p:"M66 67 L70 78 L81 82 L70 86 L66 97 L62 86 L51 82 L62 78Z M134 67 L138 78 L149 82 L138 86 L134 97 L130 86 L119 82 L130 78Z",f:1},
      {p:"M100 94 L106 100 L100 106 L94 100Z",f:0}
    ]
  },
  {
    id: "order", name: "Order", rarity: "Rare", weight: 20,
    colors: ["#839db2", "#c5dfec", "#e4f2ee"],
    description: "The pattern that holds a thousand separate pieces in perfect relation.",
    motif: [
      {p:"M100 43 L149 71 V129 L100 157 L51 129 V71Z",s:0,w:4},
      {p:"M100 56 L138 78 V122 L100 144 L62 122 V78Z M100 77 L120 89 V111 L100 123 L80 111 V89Z",s:1,w:3},
      {p:"M100 56 V77 M138 78 L120 89 M138 122 L120 111 M100 144 V123 M62 122 L80 111 M62 78 L80 89",s:0,w:4},
      {p:"M100 88 L112 100 L100 112 L88 100Z",f:2}
    ]
  },
  {
    id: "chaos", name: "Chaos", rarity: "Rare", weight: 20,
    colors: ["#e27eac", "#ea9c58", "#8848bc"],
    description: "The unruly space between patterns, where every certainty can become a new possibility.",
    motif: [
      {p:"M103 40 L116 79 L155 59 L128 99 L162 118 L119 118 L130 158 L98 130 L74 156 L78 119 L39 135 L65 101 L41 78 L83 84 L77 47Z",f:2},
      {p:"M103 48 L98 83 L139 72 L111 102 L152 119 L105 115 L118 149 L92 119 L72 140 L86 107 L47 126 L79 98 L52 82 L93 95Z",s:0,w:3},
      {p:"M100 77 L117 95 L110 122 L85 112 L80 92Z",f:1},
      {p:"M100 88 L111 98 L104 112 L93 108 L90 97Z",f:2}
    ]
  },
  {
    id: "sound", name: "Sound", rarity: "Common", weight: 100,
    colors: ["#6ac9bf", "#b2e4d2", "#f2d08b"],
    description: "An invisible ripple that makes itself known only by moving through something else.",
    motif: [
      {p:"M48 100 H58 L67 79 L79 121 L91 61 L105 139 L119 74 L130 121 L140 100 H152",s:1,w:5},
      {p:"M58 65 Q100 35 142 65 M58 135 Q100 165 142 135",s:0,w:3},
      {p:"M75 52 L80 57 L75 62 L70 57Z M125 138 L130 143 L125 148 L120 143Z",f:2},
      {p:"M42 100 A3 3 0 1 1 41.99 100Z M158 97 A3 3 0 1 1 157.99 97Z",f:2}
    ]
  },
  {
    id: "shadow", name: "Shadow", rarity: "Uncommon", weight: 50,
    colors: ["#8c85ac", "#c2b7da", "#48405f"],
    description: "A faithful companion that vanishes when the light is gone.",
    motif: [
      {p:"M100 40 L155 79 L142 145 L100 160 L58 145 L45 79Z",f:2},
      {p:"M100 40 L100 160 L58 145 L45 79Z",f:0},
      {p:"M100 52 L145 84 L134 137 L100 149 L66 137 L55 84Z",s:1,w:2},
      {p:"M66 94 L92 102 L71 107Z M134 94 L108 102 L129 107Z",f:1},
      {p:"M100 113 L90 133 H110Z",f:2},
      {p:"M100 53 V85",s:1,w:2}
    ]
  },
  {
    id: "light", name: "Light", rarity: "Common", weight: 100,
    colors: ["#f1d18b", "#fff6dc", "#bce7eb"],
    description: "The first thing to reveal the world, yet a thing that cannot itself be held.",
    motif: [
      ...Array.from({length:8},(_,i)=>({p:"M100 39 L104 60 L100 67 L96 60Z",f:i%2?2:0,r:i*45})),
      {p:"M100 69 L131 100 L100 131 L69 100Z",f:1},
      {p:"M100 69 L100 100 L69 100Z M100 100 L131 100 L100 131Z",f:0},
      {p:"M100 69 L131 100 L100 131 L69 100Z",s:2,w:2},
      {p:"M100 82 L104 96 L118 100 L104 104 L100 118 L96 104 L82 100 L96 96Z",f:1}
    ]
  },
  {
    id: "memory", name: "Memory", rarity: "Rare", weight: 20,
    colors: ["#b58f6e", "#e8cfa9", "#a5d1cb"],
    description: "A fragment of a world that no longer exists, kept alive by the one who remembers.",
    motif: [
      {p:"M100 77 Q72 61 47 74 V133 Q75 123 100 140 Q125 123 153 133 V74 Q128 61 100 77Z",f:0},
      {p:"M100 80 Q73 66 54 79 V124 Q77 116 100 132 Q123 116 146 124 V79 Q127 66 100 80Z",f:1},
      {p:"M100 80 V132 M64 87 Q80 84 92 91 M64 97 Q80 94 92 101 M64 107 Q80 104 92 111 M108 91 Q120 84 136 87 M108 101 Q120 94 136 97",s:0,w:2},
      {p:"M126 72 V116 L118 110 L110 116 V73Z",f:2},
      {p:"M100 42 L105 53 L116 58 L105 63 L100 74 L95 63 L84 58 L95 53Z",f:2}
    ]
  },
  {
    id: "gravity", name: "Gravity", rarity: "Rare", weight: 20,
    colors: ["#818df2", "#b9c3ff", "#e5e5fa"],
    description: "The quiet pull that gathers distant things, bending even the paths they meant to take.",
    motif: [
      {p:"M44 67 Q100 105 156 67 M40 88 Q100 121 160 88 M40 112 Q100 145 160 112 M50 135 Q100 161 150 135",s:0,w:3},
      {p:"M58 50 Q95 100 58 150 M82 42 Q100 100 82 158 M118 42 Q100 100 118 158 M142 50 Q105 100 142 150",s:1,w:2},
      {p:"M100 77 A23 23 0 1 1 99.99 77Z",f:0},
      {p:"M100 77 A23 23 0 0 1 100 123 Q125 100 100 77Z",f:1},
      {p:"M92 87 Q83 94 86 104",s:2,w:3}
    ]
  }
];
