/**
 * Constants for the FlowCharting plugin.
 * Ported from globals_class.ts GFCONSTANT.
 */

// ─── Config paths ────────────────────────────────────────────────────────
export const CONF_PATH_LIBS = 'libs/';
export const CONF_PATH_DRAWIO = 'libs/drawio/';
export const CONF_PATH_DRAWIOJS = 'libs/drawio/js';
export const CONF_PATH_STATIC = 'static/';
export const CONF_PATH_PARTIALS = 'partials/';
export const CONF_PATH_STYLES = 'styles/';
export const CONF_FILE_DEFAULTDIO = 'static/defaultGraph.drawio';
export const CONF_FILE_DEFAULTCSV = 'static/defaultGraph.csv';
export const CONF_FILE_SHAPESTXT = 'static/shapes.txt';
export const CONF_NAME_STATIC_VIEWERJS = 'viewer-static.min.js';
export const CONF_FILE_DRAWIOLIB = `${CONF_PATH_DRAWIOJS}/${CONF_NAME_STATIC_VIEWERJS}`;
export const CONF_FILE_PRECONFIGJS = 'libs/drawio/js/PreConfig.js';
export const CONF_FILE_POSTCONFIGJS = 'libs/drawio/js/PostConfig.js';
export const CONF_TOOLTIPS_DELAY = 200;
export const CONF_GRAPHHOVER_DELAY = 50;
export const CONF_COLORS_STEPS = 5;
export const CONF_COLORS_MS = 50;
export const CONF_ANIMS_STEP = 10;
export const CONF_ANIMS_MS = 50;
export const CONF_GFMESSAGE_MS = 5000;
export const CONF_BLINK_COLOR = '#f5f242';
export const CONF_HIGHTLIGHT_COLOR = '#99ff33';
export const CONF_EDITOR_URL = 'https://embed.diagrams.net/';
export const CONF_EDITOR_THEME = 'kennedy';

// ─── Dropdown / Select lists ─────────────────────────────────────────────
export const SOURCE_TYPES = [
  { text: 'XML', value: 'xml' as const },
  { text: 'CSV', value: 'csv' as const },
];

export const DIOTHEME_TYPES = [
  { text: 'Dark', value: 'dark' as const },
  { text: 'Light', value: 'kennedy' as const },
  { text: 'Mobile', value: 'minimal' as const },
  { text: 'Atlas', value: 'atlas' as const },
];

export const METRIC_TYPES = [
  { text: 'Series', value: 'serie' as const },
  { text: 'Table', value: 'table' as const },
];

export const VALUE_TYPES = [
  { text: 'Number', value: 'number' as const },
  { text: 'String', value: 'string' as const },
  { text: 'Date', value: 'date' as const },
];

export const AGGREGATION_TYPES = [
  { text: 'First', value: 'first' as const },
  { text: 'First (not null)', value: 'first_notnull' as const },
  { text: 'Last', value: 'current' as const },
  { text: 'Last (not null)', value: 'current_notnull' as const },
  { text: 'Min', value: 'min' as const },
  { text: 'Max', value: 'max' as const },
  { text: 'Sum', value: 'total' as const },
  { text: 'Avg', value: 'avg' as const },
  { text: 'Count', value: 'count' as const },
  { text: 'Delta', value: 'delta' as const },
  { text: 'Range', value: 'range' as const },
  { text: 'Diff', value: 'diff' as const },
  { text: 'Time of last point', value: 'last_time' as const },
];

export const COMPARATOR_TYPES = [
  { text: 'Always', value: 'al' as const },
  { text: 'Less than', value: 'lt' as const },
  { text: 'Less than or equal to', value: 'le' as const },
  { text: 'Equal to', value: 'eq' as const },
  { text: 'Not equal to', value: 'ne' as const },
  { text: 'Greater than or equal to', value: 'ge' as const },
  { text: 'Greater than', value: 'gt' as const },
];

export const COLOR_APPLYON = [
  { text: 'Never', value: 'n' as const },
  { text: 'Warning / Critical', value: 'wc' as const },
  { text: 'Always', value: 'a' as const },
];

export const TEXT_APPLYON = [
  { text: 'Never', value: 'n' as const },
  { text: 'When Metric Displayed', value: 'wmd' as const },
  { text: 'Warning / Critical', value: 'wc' as const },
  { text: 'Critical Only', value: 'co' as const },
];

export const LINK_APPLYON = [
  { text: 'Warning / Critical', value: 'wc' as const },
  { text: 'Always', value: 'a' as const },
];

export const TOOLTIP_APPLYON = [
  { text: 'Warning / Critical', value: 'wc' as const },
  { text: 'Always', value: 'a' as const },
];

export const TEXTMETHODS = [
  { text: 'All content', value: 'content' as const },
  { text: 'Substring', value: 'pattern' as const, placeholder: '/RegEx/' },
  { text: 'Append (Space)', value: 'as' as const },
  { text: 'Append (New line)', value: 'anl' as const },
];

export const COLORMETHODS = [
  { text: 'Shape Stroke/Border', value: 'strokeColor' as const },
  { text: 'Shape Fill', value: 'fillColor' as const },
  { text: 'Shape Gradient', value: 'gradientColor' as const },
  { text: 'Label font color', value: 'fontColor' as const },
  { text: 'Label background color', value: 'labelBackgroundColor' as const },
  { text: 'Label border color', value: 'labelBorderColor' as const },
  { text: 'Image background', value: 'imageBackground' as const },
  { text: 'Image border', value: 'imageBorder' as const },
];

export const TOOLTIP_GRAPH_TYPES = [
  { text: 'Line', value: 'line' as const },
  { text: 'Histogram', value: 'bar' as const },
];

export const TOOLTIP_GRAPH_SCALE_TYPES = [
  { text: 'Linear', value: 'linear' as const },
  { text: 'Logarithmic', value: 'log' as const },
];

export const TOOLTIP_GRAPH_SIZE_TYPES = [
  { text: 'Adjustable', value: '100%' as const },
  { text: 'Small', value: '100px' as const },
  { text: 'Medium', value: '200px' as const },
  { text: 'Large', value: '400px' as const },
];

export const TOOLTIP_DIRECTION_TYPES = [
  { text: 'Vertical', value: 'v' as const },
  { text: 'Horizontal', value: 'h' as const },
];

export const VALUE_DATEFORMAT_TYPES = [
  { text: 'YYYY-MM-DD HH:mm:ss', value: 'YYYY-MM-DD HH:mm:ss' as const },
  { text: 'YYYY-MM-DD HH:mm:ss.SSS', value: 'YYYY-MM-DD HH:mm:ss.SSS' as const },
  { text: 'MM/DD/YY h:mm:ss a', value: 'MM/DD/YY h:mm:ss a' as const },
  { text: 'MMMM D, YYYY LT', value: 'MMMM D, YYYY LT' as const },
  { text: 'YYYY-MM-DD', value: 'YYYY-MM-DD' as const },
];

export const VALUEMAPPINGTYPES = [
  { text: 'Value to text', value: 1 as const },
  { text: 'Range to text', value: 2 as const },
];

export const IDENT_TYPES = [
  { text: 'Id', value: 'id' as const },
  { text: 'Label', value: 'value' as const },
  { text: 'Metadata', value: 'metadata' as const },
];
