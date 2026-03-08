import {
  FlowchartOptions,
  TFlowchartData,
  TFlowchartHandlerData,
  TIRulesHandlerData,
  TIRuleData,
  TShapeMapData,
  TTextMapData,
  TLinkMapData,
  TEventMapData,
  TRuleShapeMapData,
  TRuleTextMapData,
  TRuleLinkMapData,
  TRuleEventMapData,
  TTHNumberData,
} from '../types';

export function getDefaultFlowchartData(): TFlowchartData {
  return {
    name: 'Main',
    xml: '',
    csv: '',
    download: false,
    type: 'xml',
    url: 'http://<YourUrl>/<Your XML/drawio file/api>',
    zoom: '100%',
    center: true,
    scale: true,
    lock: true,
    enableAnim: true,
    tooltip: true,
    grid: false,
    bgColor: null,
  };
}

export function getDefaultFlowchartHandlerData(): TFlowchartHandlerData {
  return {
    editorUrl: 'https://embed.diagrams.net/',
    editorTheme: 'kennedy',
    flowcharts: [getDefaultFlowchartData()],
    allowDrawio: true,
  };
}

function getDefaultMapOptions() {
  return {
    identByProp: 'id' as const,
    metadata: '',
    enableRegEx: true,
  };
}

function getDefaultShapeMapData(): TShapeMapData {
  return {
    pattern: '',
    hidden: false,
    style: 'fillColor',
    colorOn: 'a',
  };
}

function getDefaultTextMapData(): TTextMapData {
  return {
    pattern: '',
    hidden: false,
    textReplace: 'content',
    textPattern: '/.*/',
    textOn: 'wmd',
  };
}

function getDefaultLinkMapData(): TLinkMapData {
  return {
    pattern: '',
    hidden: false,
    linkUrl: '',
    linkParams: false,
    linkOn: 'a',
  };
}

function getDefaultEventMapData(): TEventMapData {
  return {
    pattern: '',
    hidden: false,
    style: 'shape',
    comparator: 'al',
    eventOn: 0,
    value: '',
  };
}

export function getDefaultRuleData(): TIRuleData {
  return {
    order: 1,
    pattern: '.*',
    metricType: 'serie',
    alias: 'Rule 1',
    refId: 'A',
    column: 'Time',
    aggregation: 'current',
    unit: 'short',
    type: 'number',
    hidden: false,
    decimals: 2,
    reduce: true,
    dateColumn: 'Time',
    dateFormat: 'YYYY-MM-DD HH:mm:ss',
    invert: false,
    gradient: false,
    overlayIcon: false,
    tooltip: false,
    tooltipLabel: '',
    tooltipColors: false,
    tooltipOn: 'a',
    tpDirection: 'v',
    tpMetadata: false,
    tpGraph: false,
    tpGraphSize: '100%',
    tpGraphType: 'line',
    tpGraphLow: null,
    tpGraphHigh: null,
    tpGraphScale: 'linear',
    mapsDat: {
      shapes: {
        options: getDefaultMapOptions(),
        dataList: [getDefaultShapeMapData()],
      } as TRuleShapeMapData,
      texts: {
        options: getDefaultMapOptions(),
        dataList: [getDefaultTextMapData()],
      } as TRuleTextMapData,
      links: {
        options: getDefaultMapOptions(),
        dataList: [getDefaultLinkMapData()],
      } as TRuleLinkMapData,
      events: {
        options: getDefaultMapOptions(),
        dataList: [getDefaultEventMapData()],
      } as TRuleEventMapData,
    },
    numberTHData: [
      { color: 'rgba(245, 54, 54, 0.9)', comparator: 'ge', value: 80, level: 2 },
      { color: 'rgba(237, 129, 40, 0.89)', comparator: 'ge', value: 50, level: 1 },
      { color: 'rgba(50, 172, 45, 0.97)', comparator: 'ge', value: 0, level: 0 },
    ] as TTHNumberData[],
    stringTHData: [],
    dateTHData: [],
    mappingType: 1,
    valueData: [],
    rangeData: [],
    sanitize: false,
    newRule: false,
  };
}

export function getDefaultRulesHandlerData(): TIRulesHandlerData {
  return {
    rulesData: [getDefaultRuleData()],
  };
}

export function getDefaultOptions(): FlowchartOptions {
  return {
    format: 'short',
    valueName: 'current',
    rulesData: getDefaultRulesHandlerData(),
    flowchartsData: getDefaultFlowchartHandlerData(),
    version: '2.0.0',
  };
}
