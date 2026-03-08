/**
 * draw.io / mxGraph engine loader.
 * Ported from drawio_base.ts - loads the mxGraph library dynamically.
 */
import { config } from '@grafana/runtime';
import * as C from './constants';
import { loadFile } from './utils';

let _libInitialized = false;
let _xmlTemplate: string | undefined;
let _csvTemplate: string | undefined;

function getPluginPath(): string {
  return config.pluginsPath
    ? `${config.pluginsPath}/agenty-flowcharting-panel/`
    : '/public/plugins/agenty-flowcharting-panel/';
}

function getDrawioPath(): string {
  return `${getPluginPath()}libs/drawio/`;
}

function getMxBasePath(): string {
  return `${getDrawioPath()}mxgraph/`;
}

function getMxImagePath(): string {
  return `${getMxBasePath()}images/`;
}

function getMxResourcePath(): string {
  return `${getMxBasePath()}css/`;
}

function getMxStylePath(): string {
  return `${getDrawioPath()}styles/`;
}

function getStencilsPath(): string {
  return `${getDrawioPath()}stencils/`;
}

function getShapesPath(): string {
  return `${getDrawioPath()}shapes/`;
}

function getMxCssPath(): string {
  return `${getDrawioPath()}styles/`;
}

export function getStaticPath(): string {
  return `${getPluginPath()}static/`;
}

export function getRootPath(): string {
  return getPluginPath();
}

export function isInitialized(): boolean {
  return _libInitialized;
}

async function preLoad() {
  const g: any = globalThis;
  g.BASE_PATH = getMxBasePath();
  g.RESOURCES_PATH = getMxResourcePath();
  g.RESOURCE_BASE = getMxResourcePath();
  g.STENCIL_PATH = getStencilsPath();
  g.SHAPES_PATH = getShapesPath();
  g.IMAGE_PATH = getMxImagePath();
  g.STYLE_PATH = getMxStylePath();
  g.CSS_PATH = getMxCssPath();
  g.mxLanguages = ['en'];
  g.DRAWIO_BASE_URL = getDrawioPath();
  g.DRAW_MATH_URL = getDrawioPath();
  g.DRAWIO_VIEWER_URL = getDrawioPath() + 'viewer.min.js';
  g.DRAW_MATH_URL = getDrawioPath() + 'math/';
  g.DRAWIO_CONFIG = null;
  g.urlParams = {
    sync: 'none',
    lightbox: '1',
    nav: '1',
    local: '1',
    embed: '1',
    ui: 'min',
  };
  g.mxImageBasePath = getMxImagePath();
  g.mxBasePath = getMxBasePath();
  g.mxLoadStylesheets = true;
  g.mxLanguage = 'en';
  g.mxLoadResources = true;
}

async function postLoad() {
  const g: any = globalThis;
  if (g.mxClient) {
    g.mxClient.mxBasePath = getMxBasePath();
    g.mxClient.mxImageBasePath = getMxImagePath();
    g.mxClient.mxLoadResources = true;
    g.mxClient.mxLanguage = 'en';
    g.mxClient.mxLoadStylesheets = true;
  }
  g.VSD_CONVERT_URL = null;
  g.EMF_CONVERT_URL = null;
  g.ICONSEARCH_PATH = null;
}

async function customize() {
  // Apply custom mxGraph overrides (from mxgraph_custom.js)
  try {
    const customModule = require('../mxgraph_custom');
    if (customModule && customModule.customize) {
      customModule.customize();
    }
  } catch {
    // mxgraph_custom may not be available
  }

  if (typeof mxTooltipHandler !== 'undefined') {
    mxTooltipHandler.prototype.delay = C.CONF_TOOLTIPS_DELAY;
  }
}

export async function initEngine(): Promise<void> {
  if (_libInitialized) {
    return;
  }

  await preLoad();

  const libUrl = `${getRootPath()}${C.CONF_FILE_DRAWIOLIB}`;
  try {
    const code = await loadFile(libUrl);
    if (typeof code === 'string' && code.length > 0) {
      globalThis.eval(code);
      _libInitialized = true;
      await customize();
      await postLoad();
    }
  } catch (error) {
    console.error('FlowCharting: Failed to load draw.io engine', error);
  }
}

export async function getXmlTemplate(): Promise<string> {
  if (_xmlTemplate) {
    return _xmlTemplate;
  }
  const url = `${getRootPath()}${C.CONF_FILE_DEFAULTDIO}`;
  _xmlTemplate = await loadFile(url);
  return _xmlTemplate;
}

export async function getCsvTemplate(): Promise<string> {
  if (_csvTemplate) {
    return _csvTemplate;
  }
  const url = `${getRootPath()}${C.CONF_FILE_DEFAULTCSV}`;
  _csvTemplate = await loadFile(url);
  return _csvTemplate;
}

export async function getTemplate(type: 'xml' | 'csv'): Promise<string> {
  return type === 'xml' ? getXmlTemplate() : getCsvTemplate();
}
