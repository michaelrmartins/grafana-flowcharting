/**
 * Utility functions ported from utils_raw.js and globals_class.ts.
 * Pure functions with no Angular dependencies.
 */
import { inflateRaw, deflateRaw } from 'pako';
import { nanoid } from 'nanoid/non-secure';
import chroma from 'chroma-js';

const vkbeautify = require('vkbeautify');

export function genUid(prefix?: string): string {
  const id = nanoid();
  return prefix ? `${prefix}-${id}` : id;
}

export function minify(text: string): string {
  try {
    return vkbeautify.xmlmin(text, false);
  } catch {
    return text;
  }
}

export function prettify(text: string): string {
  try {
    return vkbeautify.xml(text);
  } catch {
    return text;
  }
}

export function stringToRegEx(str: string): RegExp | null {
  try {
    if (str.charAt(0) !== '/') {
      return new RegExp(`^${str}$`);
    }
    const match = str.match(new RegExp('^/(.*?)/(g?i?m?y?)$'));
    if (match) {
      return new RegExp(match[1], match[2]);
    }
  } catch {
    return null;
  }
  return null;
}

export function matchString(str: string, pattern: RegExp | string | undefined, enableRegExp = true): boolean {
  if (!str || !pattern || str.length === 0 || (typeof pattern === 'string' && pattern.length === 0)) {
    return false;
  }
  if (str === pattern) {
    return true;
  }
  if (pattern instanceof RegExp) {
    return pattern.test(str);
  }
  if (pattern && enableRegExp) {
    const reg = stringToRegEx(pattern);
    if (reg) {
      return reg.test(str);
    }
  }
  return false;
}

export function calculateRatioForValue(beginValue: number, endValue: number, value: number): number {
  const absoluteDistance = endValue - beginValue;
  const valueDistanceFromMin = value - beginValue;
  return valueDistanceFromMin / absoluteDistance;
}

export function calculateValueForRatio(beginValue: number, endValue: number, ratio: number): number {
  return beginValue + (endValue - beginValue) * ratio;
}

export function calculateColorForRatio(beginColor: string, endColor: string, ratio: number): string {
  try {
    return chroma.scale([beginColor, endColor]).mode('lrgb')(ratio).hex();
  } catch {
    return endColor;
  }
}

export function getCurrentDate(): string {
  const d = new Date();
  const pad = (n: number) => n.toLocaleString('en-US', { minimumIntegerDigits: 2, useGrouping: false });
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

// ─── draw.io XML encoding/decoding ──────────────────────────────────────

export function parseXml(xmlString: string): Document {
  const parser = new DOMParser();
  return parser.parseFromString(xmlString, 'text/xml');
}

export function getTextContent(node: any): string {
  return node != null ? node[node.hasOwnProperty('textContent') === undefined ? 'text' : 'textContent'] : '';
}

export function decodeDrawio(data: string): string {
  try {
    const node = parseXml(data).documentElement;
    if (node != null && node.nodeName === 'mxfile') {
      const diagrams = node.getElementsByTagName('diagram');
      if (diagrams.length > 0) {
        data = getTextContent(diagrams[0]);
      }
    }
  } catch {
    throw new Error('parseXml: Unable to decode');
  }

  try {
    data = atob(data);
  } catch {
    throw new Error('atob: Unable to decode base64');
  }

  if (data.length > 0) {
    try {
      data = inflateRaw(Uint8Array.from(data, (c) => c.charCodeAt(0)), { to: 'string' });
    } catch {
      throw new Error('Pako: Unable to inflate');
    }
  }

  try {
    data = decodeURIComponent(data);
  } catch {
    return '';
  }
  return data;
}

export function encodeDrawio(data: string): string | undefined {
  try {
    data = encodeURIComponent(data);
  } catch {
    return undefined;
  }

  if (data.length > 0) {
    try {
      const deflated = deflateRaw(data);
      data = String.fromCharCode.apply(null, Array.from(deflated));
    } catch {
      return undefined;
    }
  }

  try {
    data = btoa(data);
  } catch {
    return undefined;
  }
  return data;
}

export function isEncodedDrawio(data: string): boolean {
  try {
    decodeDrawio(data);
    return true;
  } catch {
    return false;
  }
}

export function isValidXml(source: string): boolean {
  try {
    if (typeof Graph === 'undefined') {
      // mxGraph not loaded yet, skip validation
      return true;
    }
    const div = document.createElement('div');
    const g = new Graph(div);
    if (isEncodedDrawio(source)) {
      source = decodeDrawio(source);
    }
    const xmlDoc = mxUtils.parseXml(source);
    const codec = new mxCodec(xmlDoc);
    g.getModel().beginUpdate();
    codec.decode(xmlDoc.documentElement, g.getModel());
    g.getModel().endUpdate();
    g.destroy();
    return true;
  } catch {
    return false;
  }
}

export async function loadFile(url: string): Promise<string> {
  const resp = await fetch(url);
  return resp.text();
}
