import React, { useEffect, useRef, useCallback, useState } from 'react';
import { PanelProps } from '@grafana/data';
import { useTheme2 } from '@grafana/ui';
import { FlowchartOptions, TFlowchartData } from '../types';
import { getDefaultOptions } from '../core/defaults';
import { initEngine, isInitialized, getRootPath, getTemplate } from '../core/drawio_engine';
import { decodeDrawio, isEncodedDrawio } from '../core/utils';
// Styles are loaded via dark.scss and light.scss which import common.scss
// The webpack build will handle SCSS compilation
import '../styles/dark.scss';
import '../styles/light.scss';

interface Props extends PanelProps<FlowchartOptions> {}

export function FlowchartPanel({ options, data, width, height, onOptionsChange, replaceVariables }: Props) {
  const theme = useTheme2();
  const containerRef = useRef<HTMLDivElement>(null);
  const graphContainerRef = useRef<HTMLDivElement>(null);
  const [engineLoaded, setEngineLoaded] = useState(isInitialized());
  const [message, setMessage] = useState<string | null>(null);
  const graphRef = useRef<any>(null);
  const prevXmlRef = useRef<string>('');

  // Ensure options have defaults
  const opts = React.useMemo(() => {
    const defaults = getDefaultOptions();
    return {
      ...defaults,
      ...options,
      flowchartsData: options.flowchartsData ?? defaults.flowchartsData,
      rulesData: options.rulesData ?? defaults.rulesData,
    };
  }, [options]);

  // Initialize draw.io engine
  useEffect(() => {
    if (!engineLoaded) {
      setMessage('Loading draw.io engine...');
      initEngine()
        .then(() => {
          setEngineLoaded(true);
          setMessage(null);
        })
        .catch((err) => {
          console.error('FlowCharting: Engine init failed', err);
          setMessage('Failed to load draw.io engine');
        });
    }
  }, [engineLoaded]);

  // Resolve flowchart source content
  const resolveSource = useCallback(
    async (fc: TFlowchartData): Promise<string> => {
      let content = '';
      if (fc.download) {
        const url = replaceVariables(fc.url);
        try {
          const resp = await fetch(url);
          content = await resp.text();
          content = replaceVariables(content);
        } catch {
          setMessage(`Failed to download source from ${url}`);
          return '';
        }
      } else {
        if (fc.type === 'xml') {
          content = fc.xml;
        } else {
          content = fc.csv;
        }
        if (!content || content.length === 0) {
          content = await getTemplate(fc.type);
        }
        if (isEncodedDrawio(content)) {
          content = decodeDrawio(content);
        }
        content = replaceVariables(content);
      }
      return content;
    },
    [replaceVariables]
  );

  // Render graph when engine is loaded or flowchart data changes
  useEffect(() => {
    if (!engineLoaded || !graphContainerRef.current) {
      return;
    }

    const fc = opts.flowchartsData.flowcharts[0];
    if (!fc) {
      return;
    }

    resolveSource(fc).then((content) => {
      if (!content || content === prevXmlRef.current) {
        return;
      }
      prevXmlRef.current = content;

      const container = graphContainerRef.current;
      if (!container) {
        return;
      }

      // Clear previous graph
      if (graphRef.current) {
        try {
          graphRef.current.destroy();
        } catch {
          // ignore
        }
        graphRef.current = null;
      }

      try {
        if (fc.type === 'xml') {
          renderXmlGraph(container, content, fc);
        } else {
          renderCsvGraph(container, content, fc);
        }
      } catch (err) {
        console.error('FlowCharting: Graph render failed', err);
        setMessage('Failed to render graph');
      }
    });
  }, [engineLoaded, opts.flowchartsData, resolveSource]);

  // Apply graph options (scale, center, etc) when dimensions change
  useEffect(() => {
    if (graphRef.current) {
      applyGraphOptions(graphRef.current, opts.flowchartsData.flowcharts[0], width, height);
    }
  }, [width, height, opts.flowchartsData]);

  function renderXmlGraph(container: HTMLDivElement, xml: string, fc: TFlowchartData) {
    if (typeof Graph === 'undefined') {
      return;
    }

    container.innerHTML = '';
    const graph = new Graph(container);
    graphRef.current = graph;

    graph.centerZoom = false;
    graph.setTooltips(fc.tooltip);
    graph.setEnabled(false);
    graph.foldingEnabled = true;

    try {
      const xmlDoc = mxUtils.parseXml(xml);
      const codec = new mxCodec(xmlDoc);
      graph.getModel().beginUpdate();
      try {
        codec.decode(xmlDoc.documentElement, graph.getModel());
      } finally {
        graph.getModel().endUpdate();
      }
    } catch (err) {
      console.error('FlowCharting: XML parse failed', err);
      return;
    }

    applyGraphOptions(graph, fc, width, height);
  }

  function renderCsvGraph(container: HTMLDivElement, csv: string, fc: TFlowchartData) {
    if (typeof Graph === 'undefined') {
      return;
    }

    container.innerHTML = '';
    const graph = new Graph(container);
    graphRef.current = graph;

    graph.centerZoom = false;
    graph.setTooltips(fc.tooltip);
    graph.setEnabled(false);

    try {
      // CSV import via draw.io's importCsv if available
      if (graph.importCsv) {
        graph.importCsv(csv);
      }
    } catch (err) {
      console.error('FlowCharting: CSV parse failed', err);
    }

    applyGraphOptions(graph, fc, width, height);
  }

  function applyGraphOptions(graph: any, fc: TFlowchartData | undefined, w: number, h: number) {
    if (!graph || !fc) {
      return;
    }

    // Scale to fit
    if (fc.scale && graph.container) {
      graph.fit();
      graph.center();
    } else if (fc.center && graph.center) {
      graph.center();
    }

    // Lock
    if (fc.lock) {
      graph.setEnabled(false);
      graph.setCellsLocked?.(true);
    } else {
      graph.setEnabled(true);
      graph.setCellsLocked?.(false);
    }

    // Grid
    if (typeof graph.setGridEnabled === 'function') {
      graph.setGridEnabled(fc.grid);
    }

    // Background color
    if (graphContainerRef.current) {
      graphContainerRef.current.style.backgroundColor = fc.bgColor ?? '';
    }
  }

  const isDark = theme.isDark;

  return (
    <div
      ref={containerRef}
      className={`flowcharting-panel-wrapper ${isDark ? 'flowcharting-dark' : 'flowcharting-light'}`}
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        ref={graphContainerRef}
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          touchAction: 'none',
          overflow: 'auto',
          cursor: 'default',
        }}
      />

      {message && (
        <div
          style={{
            position: 'absolute',
            bottom: 8,
            left: 8,
            right: 8,
            padding: '4px 8px',
            backgroundColor: theme.colors.background.secondary,
            color: theme.colors.text.primary,
            borderRadius: 4,
            fontSize: 12,
            zIndex: 10,
          }}
        >
          {message}
        </div>
      )}

      {/* Multi-flowchart navigation */}
      {opts.flowchartsData.flowcharts.length > 1 && (
        <div
          style={{
            position: 'absolute',
            bottom: 8,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: 8,
            zIndex: 10,
          }}
        >
          <button
            onClick={() => {
              /* Navigate previous - to be implemented */
            }}
            style={{ cursor: 'pointer', background: 'none', border: 'none', color: theme.colors.text.primary }}
          >
            <i className="fa fa-caret-left fa-lg" />
          </button>
          <button
            onClick={() => {
              /* Navigate next - to be implemented */
            }}
            style={{ cursor: 'pointer', background: 'none', border: 'none', color: theme.colors.text.primary }}
          >
            <i className="fa fa-caret-right fa-lg" />
          </button>
        </div>
      )}
    </div>
  );
}
