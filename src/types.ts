/**
 * Types for the FlowCharting Grafana plugin (React version).
 *
 * These types replace the old gf.* ambient declarations from index.d.ts
 * and are used throughout the new React-based plugin.
 */

// ─── mxGraph globals (loaded dynamically by draw.io library) ──────────────
declare type mxCell = any;
declare type mxCellState = any;
declare type mxMouseEvent = any;
declare type mxGeometry = { x: number; y: number; width: number; height: number };

declare var mxUtils: any;
declare var mxCellHighlight: any;
declare var mxConstants: any;
declare var mxEvent: any;
declare var mxClient: any;
declare var mxCodec: any;
declare var mxUrlConverter: any;
declare var mxCellOverlay: any;
declare var mxRectangle: any;
declare var mxLog: any;
declare var mxTooltipHandler: any;
declare var Graph: any;

// ─── Source types ──────────────────────────────────────────────────────────
export type TSourceTypeKeys = 'xml' | 'csv';

// ─── Metric types ─────────────────────────────────────────────────────────
export type TMetricTypeKeys = 'table' | 'serie';

// ─── Property identification ──────────────────────────────────────────────
export type TPropertieKey = 'id' | 'value' | 'metadata';

// ─── Style keys ───────────────────────────────────────────────────────────
export type TStyleColorKeys =
  | 'fillColor'
  | 'strokeColor'
  | 'gradientColor'
  | 'fontColor'
  | 'labelBackgroundColor'
  | 'labelBorderColor'
  | 'imageBorder'
  | 'imageBackground';

export type TStyleAnimEventKey = 'barPos' | 'gaugePos' | 'fontSize' | 'opacity' | 'textOpacity' | 'rotation';
export type TStyleStaticEventKeys =
  | 'shape'
  | 'endArrow'
  | 'startArrow'
  | 'flipH'
  | 'flipV'
  | 'gradientDirection'
  | 'image';
export type TStyleEventKeys = TStyleAnimEventKey | TStyleStaticEventKeys;
export type TOtherEventKeys =
  | 'blink'
  | 'class'
  | 'visibility'
  | 'fold'
  | 'height'
  | 'width'
  | 'size'
  | 'text'
  | 'tpText'
  | 'tpMetadata'
  | 'class_mxEdgeFlow';
export type TTypeEventKeys = TStyleEventKeys | TOtherEventKeys;
export type TStyleAnimKeys = TStyleAnimEventKey | TStyleColorKeys;
export type TStyleStaticKeys = TStyleStaticEventKeys;
export type TStyleKeys = TStyleColorKeys | TStyleEventKeys;

// ─── Aggregation ──────────────────────────────────────────────────────────
export type TAggregationKeys =
  | 'first'
  | 'first_notnull'
  | 'current'
  | 'current_notnull'
  | 'min'
  | 'max'
  | 'total'
  | 'avg'
  | 'count'
  | 'delta'
  | 'range'
  | 'diff'
  | 'last_time'
  | 'graph-hover';

// ─── Comparator ───────────────────────────────────────────────────────────
export type TComparatorKeys = 'lt' | 'le' | 'eq' | 'ne' | 'ge' | 'gt' | 'al';
export type TEventComparator = 'lt' | 'le' | 'eq' | 'ne' | 'ge' | 'gt' | 'al';

// ─── Value types ──────────────────────────────────────────────────────────
export type TValueTypeKeys = 'number' | 'string' | 'date';
export type TTextMethodKeys = 'content' | 'pattern' | 'as' | 'anl';
export type TDateFormatKeys =
  | 'YYYY-MM-DD HH:mm:ss'
  | 'YYYY-MM-DD HH:mm:ss.SSS'
  | 'MM/DD/YY h:mm:ss a'
  | 'MMMM D, YYYY LT'
  | 'YYYY-MM-DD';

// ─── Rule conditions ─────────────────────────────────────────────────────
export type TColorOnKeys = 'n' | 'wc' | 'a';
export type TTextOnKeys = 'n' | 'wmd' | 'wc' | 'co';
export type TLinkOnKeys = 'wc' | 'a';
export type TTooltipOnKeys = 'wc' | 'a';

// ─── Tooltip / Graph ──────────────────────────────────────────────────────
export type TDirectionKeys = 'v' | 'h';
export type TGraphTypeKeys = 'line' | 'bar';
export type TGraphScaleKeys = 'linear' | 'log';
export type TGraphSizeKeys = '100%' | '100px' | '200px' | '400px';
export type TGraphCoordinate = { x?: number; y: number };

// ─── draw.io theme ───────────────────────────────────────────────────────
export type TDioThemeKeys = 'dark' | 'kennedy' | 'minimal' | 'atlas';

// ─── Value / Range mapping ───────────────────────────────────────────────
export type TValueMappingKeys = 1 | 2;

// ─── Variable ─────────────────────────────────────────────────────────────
export type TVariableKeys = '_rule' | '_level' | '_value' | '_color' | '_formated' | '_date' | '_metric';

// ─── Counter ──────────────────────────────────────────────────────────────
export type TCounterKeys = 'linear' | 'progressive';

// ─── Select helpers (for dropdown lists) ──────────────────────────────────
export interface TSelectString {
  text: string;
  value: string;
}
export interface TSelectNumber {
  text: string;
  value: number;
}
export interface TSelectAny {
  text: string;
  value: any;
}

// ─── Rule Map data ────────────────────────────────────────────────────────
export interface TRuleMapOptions {
  identByProp: TPropertieKey;
  metadata: string;
  enableRegEx: boolean;
}

export interface TDefObjMapData {
  pattern: string;
  hidden: boolean;
}

export interface TShapeMapData extends TDefObjMapData {
  style: TStyleColorKeys;
  colorOn: TColorOnKeys;
}

export interface TTextMapData extends TDefObjMapData {
  textReplace: TTextMethodKeys;
  textPattern: string;
  textOn: TTextOnKeys;
}

export interface TLinkMapData extends TDefObjMapData {
  linkUrl: string;
  linkParams: boolean;
  linkOn: TLinkOnKeys;
}

export interface TEventMapData extends TDefObjMapData {
  style: TTypeEventKeys;
  comparator: TComparatorKeys;
  eventOn: number;
  value: string;
}

export interface TRuleMapData {
  options: TRuleMapOptions;
  dataList: TShapeMapData[] | TTextMapData[] | TLinkMapData[] | TEventMapData[];
}

export interface TRuleShapeMapData extends TRuleMapData {
  dataList: TShapeMapData[];
}
export interface TRuleTextMapData extends TRuleMapData {
  dataList: TTextMapData[];
}
export interface TRuleLinkMapData extends TRuleMapData {
  dataList: TLinkMapData[];
}
export interface TRuleEventMapData extends TRuleMapData {
  dataList: TEventMapData[];
}

// ─── Value / Range mapping data ──────────────────────────────────────────
export interface TDefMapData {
  text: string | undefined;
  hidden: boolean;
}
export interface TRangeMapData extends TDefMapData {
  from: string | undefined;
  to: string | undefined;
}
export interface TValueMapData extends TDefMapData {
  value: string | undefined;
}

// ─── Threshold data ─────────────────────────────────────────────────────
export interface TTHData {
  color: string;
  comparator: string;
  value: unknown;
  level: number;
}
export interface TTHNumberData extends TTHData {
  comparator: 'ge' | 'gt';
  value: number;
}
export interface TTHStringData extends TTHData {
  comparator: 'eq' | 'ne';
  value: string;
}
export interface TTHDateData extends TTHData {
  comparator: 'eq' | 'ne' | 'ge' | 'gt';
  value: string | number;
}

// ─── Rule data ──────────────────────────────────────────────────────────
export interface TIRuleData {
  order: number;
  pattern: string;
  metricType: TMetricTypeKeys;
  alias: string;
  refId: string;
  column: string;
  aggregation: TAggregationKeys;
  unit: string;
  type: TValueTypeKeys;
  hidden: boolean;
  decimals: number;
  reduce: boolean;
  dateColumn: string;
  dateFormat: TDateFormatKeys;
  invert: boolean;
  gradient: boolean;
  overlayIcon: boolean;
  tooltip: boolean;
  tooltipLabel: string;
  tooltipColors: boolean;
  tooltipOn: TTooltipOnKeys;
  tpDirection: TDirectionKeys;
  tpMetadata: boolean;
  tpGraph: boolean;
  tpGraphSize: TGraphSizeKeys;
  tpGraphType: TGraphTypeKeys;
  tpGraphLow: number | null;
  tpGraphHigh: number | null;
  tpGraphScale: TGraphScaleKeys;
  mapsDat: {
    shapes: TRuleShapeMapData;
    texts: TRuleTextMapData;
    links: TRuleLinkMapData;
    events: TRuleEventMapData;
  };
  numberTHData: TTHNumberData[];
  stringTHData: TTHStringData[];
  dateTHData: TTHDateData[];
  mappingType: number;
  valueData: TValueMapData[];
  rangeData: TRangeMapData[];
  sanitize: boolean;
  newRule: boolean;
}

export interface TIRulesHandlerData {
  rulesData: TIRuleData[];
}

// ─── Flowchart data ─────────────────────────────────────────────────────
export interface TFlowchartData {
  name: string;
  xml: string;
  csv: string;
  download: boolean;
  type: TSourceTypeKeys;
  url: string;
  zoom: string;
  center: boolean;
  scale: boolean;
  lock: boolean;
  enableAnim: boolean;
  tooltip: boolean;
  grid: boolean;
  bgColor: string | null;
}

export interface TFlowchartHandlerData {
  editorUrl: string;
  editorTheme: string;
  allowDrawio: boolean;
  flowcharts: TFlowchartData[];
}

// ─── Panel options (stored in Grafana dashboard JSON) ───────────────────
export interface FlowchartOptions {
  format: string;
  valueName: string;
  rulesData: TIRulesHandlerData;
  flowchartsData: TFlowchartHandlerData;
  version: string;
}

// ─── Type-event list (for select dropdowns in editors) ───────────────────
export interface TTypeEventElt {
  text: string;
  value: TTypeEventKeys;
  type: 'number' | 'text';
  placeholder: string;
  typeahead?: string;
  default?: any;
}

// ─── Table ──────────────────────────────────────────────────────────────
export type TTableProperty = 'index' | 'id' | 'label' | 'desc' | 'width' | 'align' | 'sort' | 'select';
export type TTableAlign = 'left' | 'center' | 'right';
export type TTableSort = 'asc' | 'desc';

export interface TTableColumn {
  index: number;
  id: string;
  label: string;
  desc: string;
  width: string;
  align?: TTableAlign;
  sort?: TTableSort;
  select: boolean;
}

export interface TTableData {
  data: any[];
  columns: TTableColumn[];
}

// ─── XCell GF ───────────────────────────────────────────────────────────
export interface TXCellGF {
  defaultValues: {
    id: string | null | undefined;
    value: string | null | undefined;
    metadata: Map<string, any> | undefined;
    link: string | null | undefined;
    styles: Map<TStyleKeys, any> | undefined;
    dimension: mxGeometry | undefined;
  };
  tooltip: {
    enableTooltip: boolean;
    displayMetadata: boolean;
    tooltipHandler: any;
  };
}
