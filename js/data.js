/**
 * ═══════════════════════════════════════
 *  PROJECT DATA — Edit this file to add,
 *  remove, or update your projects.
 * ═══════════════════════════════════════
 *
 *  Each project needs:
 *    name        — Display name (station name)
 *    href        — Repo path: "/repo-name"
 *    description — One-liner about the project
 *    tech        — Tech stack label
 *    line        — Line color: red|blue|green|orange|purple|teal
 *    lineName    — Label shown on the badge
 *
 *  Sections are grouped by "section" key.
 *  Add new sections freely — just give each
 *  a unique section name.
 */

const STATION_CONFIG = {
  // Station header
  name: 'モルテン・バーテックス',           // Main station name
  romaji: 'MoltenVertex',      // Subtitle below
  stationCode: 'MV',               // Station number prefix
  stationNum: '01',               // Station number
  directionText: 'Select a line to explore',
  topBarLabel: 'Projects Index',

  // Section definitions
  sections: [
    {
      id: 'operational',
      label: 'Operational',
      color: 'var(--green)',
      icon: 'check',
    },
    {
      id: 'construction',
      label: 'Under Construction',
      color: 'var(--purple)',
      icon: 'wrench',
    },
  ],

  // Footer facilities
  facilities: [
    { label: 'GitHub', href: 'https://moltenvertex.github.io/', icon: 'github' },
  ],

  footerText: '\u00A9 2026 \u00B7 All lines operational unless noted',
};

const PROJECTS = [
  // ── Operational ──
  {
    name: 'OpenBVE train.xml Editor',
    href: './trainxmleditor/',
    description: 'A visual Blockly-based configuration editor for OpenBVE train.xml files.',
    tech: 'HTML/Blockly',
    line: 'blue',
    lineName: 'BLUE LINE',
    platform: '1',
    section: 'operational',
  },
  {
    name: 'OpenBVE sound.xml Editor',
    href: './soundxmleditor/',
    description: 'A visual Blockly-based configuration editor for OpenBVE sound.xml files.',
    tech: 'HTML/Blockly',
    line: 'purple',
    lineName: 'PURPLE LINE',
    platform: '2',
    section: 'operational',
  },
  {
    name: 'OpenBVE dynamiclight.xml Editor',
    href: './dynamiclightxmleditor/',
    description: 'A visual Blockly-based configuration editor for OpenBVE dynamiclight.xml files.',
    tech: 'HTML/Blockly',
    line: 'teal',
    lineName: 'TEAL LINE',
    platform: '3',
    section: 'operational',
  },
  {
    name: 'MVCab3D',
    href: './plugincab3d/',
    description: 'Blog and installation guide for the MVCab3D static 3D cab plugin for BVE Trainsim 5/6, in English, Japanese, and Indonesian.',
    tech: 'HTML/Docs',
    line: 'orange',
    lineName: 'ORANGE LINE',
    platform: '6',
    section: 'operational',
  },
  {
    name: 'MVquickload',
    href: './mvquickload/',
    description: 'Blog and download page for the MVquickload BveEX extension that speeds up BVE Trainsim 5/6 route loading and lowers RAM use, in English, Japanese, and Indonesian.',
    tech: 'HTML/Docs',
    line: 'green',
    lineName: 'GREEN LINE',
    platform: '8',
    section: 'operational',
  },
  {
    name: 'MVMiniMemory',
    href: './mvminimemory/',
    description: 'Blog and download page for the MVMiniMemory BveEX extension that helps BVE Trainsim 5/6 routes use less memory without changing how they look, in English, Japanese, and Indonesian.',
    tech: 'HTML/Docs',
    line: 'teal',
    lineName: 'TEAL LINE',
    platform: '10',
    section: 'operational',
  },
  {
    name: 'MVScenarioPlus',
    href: './mvscenarioplus/',
    description: 'Blog and download page for the MVScenarioPlus BveEX extension for BVE Trainsim 5.8 and 6: an easy scenario selector that lets you pick route and train independently, in English, Japanese, and Indonesian.',
    tech: 'HTML/Docs',
    line: 'blue',
    lineName: 'BLUE LINE',
    platform: '9',
    section: 'operational',
  },
  {
    name: 'MVSuperResolution',
    href: './mvsuperresolution/',
    description: 'Blog and download page for the MVSuperResolution BveEX extension that helps BVE Trainsim 5/6 run smoother by upscaling the 3D view, with settings in BVE\'s right-click menu, in English, Japanese, and Indonesian.',
    tech: 'HTML/Docs',
    line: 'orange',
    lineName: 'ORANGE LINE',
    platform: '11',
    section: 'operational',
  },
  {
    name: 'ReShade for BVE 5/6',
    href: './reshade/',
    description: 'Blog and installation guide for adding ReShade post-processing to BVE Trainsim 5 and 6, in English, Japanese, and Indonesian.',
    tech: 'HTML/Docs',
    line: 'purple',
    lineName: 'PURPLE LINE',
    platform: '7',
    section: 'operational',
  },

  // ── In Service ──
  {
    name: 'PPKA Simulator',
    href: './ppkasimulator/',
    description: 'Game simulasi Pengatur Perjalanan Kereta Api di Stasiun Gambir berdasarkan GAPEKA 2025.',
    tech: 'HTML/Canvas',
    line: 'red',
    lineName: 'RED LINE',
    platform: '5',
    section: 'construction',
  },

  // ── Under Construction ──
];
