import React, { useState, useCallback } from 'react';
import {
  Button,
  InlineField,
  InlineFieldRow,
  InlineSwitch,
  Input,
  Select,
  ColorPicker,
  VerticalGroup,
  HorizontalGroup,
  CollapsableSection,
  IconButton,
  FieldSet,
} from '@grafana/ui';
import { StandardEditorProps } from '@grafana/data';
import { FlowchartOptions, TFlowchartData, TFlowchartHandlerData } from '../types';
import { getDefaultFlowchartData, getDefaultFlowchartHandlerData } from '../core/defaults';
import * as C from '../core/constants';

type Props = StandardEditorProps<TFlowchartHandlerData, any, FlowchartOptions>;

export function FlowchartsEditor({ value, onChange, context }: Props) {
  const data = value ?? getDefaultFlowchartHandlerData();

  const updateData = useCallback(
    (newData: Partial<TFlowchartHandlerData>) => {
      onChange({ ...data, ...newData });
    },
    [data, onChange]
  );

  const updateFlowchart = useCallback(
    (index: number, changes: Partial<TFlowchartData>) => {
      const flowcharts = [...data.flowcharts];
      flowcharts[index] = { ...flowcharts[index], ...changes };
      updateData({ flowcharts });
    },
    [data, updateData]
  );

  const addFlowchart = useCallback(() => {
    const fc = getDefaultFlowchartData();
    fc.name = `Flowchart-${data.flowcharts.length + 1}`;
    updateData({ flowcharts: [...data.flowcharts, fc] });
  }, [data, updateData]);

  const removeFlowchart = useCallback(
    (index: number) => {
      if (data.flowcharts.length <= 1) {
        return;
      }
      const flowcharts = data.flowcharts.filter((_, i) => i !== index);
      updateData({ flowcharts });
    },
    [data, updateData]
  );

  const openDrawioEditor = useCallback(
    (index: number) => {
      const fc = data.flowcharts[index];
      const urlEditor = data.editorUrl;
      const theme = data.editorTheme;
      const urlParams = `${urlEditor}?embed=1&spin=1&libraries=1&ui=${theme}&src=grafana`;
      const editorWindow = window.open(urlParams, 'MxGraph Editor', 'width=1280,height=720');

      if (!editorWindow) {
        return;
      }

      const listener = (event: MessageEvent) => {
        if (event.data && typeof event.data === 'string') {
          if (event.data.length === 0) {
            // Editor closed without saving
            window.removeEventListener('message', listener);
            return;
          }

          // First message: editor is ready, send current xml
          if (event.source === editorWindow) {
            try {
              const msg = JSON.parse(event.data);
              if (msg.event === 'init') {
                editorWindow.postMessage(
                  JSON.stringify({
                    action: 'load',
                    xml: fc.xml,
                    autosave: 0,
                  }),
                  '*'
                );
              } else if (msg.event === 'save' || msg.event === 'exit') {
                if (msg.xml) {
                  updateFlowchart(index, { xml: msg.xml });
                }
                if (msg.event === 'exit') {
                  window.removeEventListener('message', listener);
                  editorWindow.close();
                }
              }
            } catch {
              // Legacy protocol: raw xml
              updateFlowchart(index, { xml: event.data });
              window.removeEventListener('message', listener);
            }
          }
        }
      };

      window.addEventListener('message', listener);
    },
    [data, updateFlowchart]
  );

  return (
    <VerticalGroup spacing="md">
      {/* Global draw.io settings */}
      <FieldSet label="Draw.io Editor Settings">
        <InlineFieldRow>
          <InlineField label="Editor URL" labelWidth={16} grow>
            <Input
              value={data.editorUrl}
              onChange={(e) => updateData({ editorUrl: e.currentTarget.value })}
              placeholder="https://embed.diagrams.net/"
            />
          </InlineField>
        </InlineFieldRow>
        <InlineFieldRow>
          <InlineField label="Editor Theme" labelWidth={16}>
            <Select
              value={data.editorTheme}
              options={C.DIOTHEME_TYPES.map((t) => ({ label: t.text, value: t.value }))}
              onChange={(v) => updateData({ editorTheme: v.value ?? 'kennedy' })}
              width={20}
            />
          </InlineField>
        </InlineFieldRow>
        <InlineFieldRow>
          <InlineField label="Allow draw.io resources" labelWidth={16}>
            <InlineSwitch
              value={data.allowDrawio}
              onChange={(e) => updateData({ allowDrawio: e.currentTarget.checked })}
            />
          </InlineField>
        </InlineFieldRow>
      </FieldSet>

      {/* Flowcharts list */}
      <FieldSet label="Flowcharts">
        {data.flowcharts.map((fc, index) => (
          <CollapsableSection
            key={index}
            label={fc.name || `Flowchart ${index + 1}`}
            isOpen={data.flowcharts.length === 1}
          >
            <VerticalGroup spacing="sm">
              <InlineFieldRow>
                <InlineField label="Name" labelWidth={14}>
                  <Input
                    value={fc.name}
                    onChange={(e) => updateFlowchart(index, { name: e.currentTarget.value })}
                    width={20}
                  />
                </InlineField>
                <InlineField label="Type" labelWidth={8}>
                  <Select
                    value={fc.type}
                    options={C.SOURCE_TYPES.map((t) => ({ label: t.text, value: t.value }))}
                    onChange={(v) => updateFlowchart(index, { type: v.value ?? 'xml' })}
                    width={12}
                  />
                </InlineField>
              </InlineFieldRow>

              <InlineFieldRow>
                <InlineField label="Download" labelWidth={14}>
                  <InlineSwitch
                    value={fc.download}
                    onChange={(e) => updateFlowchart(index, { download: e.currentTarget.checked })}
                  />
                </InlineField>
                {fc.download && (
                  <InlineField label="URL" labelWidth={8} grow>
                    <Input
                      value={fc.url}
                      onChange={(e) => updateFlowchart(index, { url: e.currentTarget.value })}
                      placeholder="http://..."
                    />
                  </InlineField>
                )}
              </InlineFieldRow>

              {/* Options */}
              <InlineFieldRow>
                <InlineField label="Scale" labelWidth={14}>
                  <InlineSwitch
                    value={fc.scale}
                    onChange={(e) => updateFlowchart(index, { scale: e.currentTarget.checked })}
                  />
                </InlineField>
                <InlineField label="Center" labelWidth={8}>
                  <InlineSwitch
                    value={fc.center}
                    onChange={(e) => updateFlowchart(index, { center: e.currentTarget.checked })}
                  />
                </InlineField>
                <InlineField label="Grid" labelWidth={8}>
                  <InlineSwitch
                    value={fc.grid}
                    onChange={(e) => updateFlowchart(index, { grid: e.currentTarget.checked })}
                  />
                </InlineField>
              </InlineFieldRow>

              <InlineFieldRow>
                <InlineField label="Lock" labelWidth={14}>
                  <InlineSwitch
                    value={fc.lock}
                    onChange={(e) => updateFlowchart(index, { lock: e.currentTarget.checked })}
                  />
                </InlineField>
                <InlineField label="Tooltip" labelWidth={8}>
                  <InlineSwitch
                    value={fc.tooltip}
                    onChange={(e) => updateFlowchart(index, { tooltip: e.currentTarget.checked })}
                  />
                </InlineField>
                <InlineField label="Animate" labelWidth={8}>
                  <InlineSwitch
                    value={fc.enableAnim}
                    onChange={(e) => updateFlowchart(index, { enableAnim: e.currentTarget.checked })}
                  />
                </InlineField>
              </InlineFieldRow>

              <InlineFieldRow>
                <InlineField label="Zoom" labelWidth={14}>
                  <Input
                    value={fc.zoom}
                    onChange={(e) => updateFlowchart(index, { zoom: e.currentTarget.value })}
                    width={10}
                    placeholder="100%"
                  />
                </InlineField>
                <InlineField label="Background" labelWidth={12}>
                  <HorizontalGroup>
                    <ColorPicker
                      color={fc.bgColor ?? 'transparent'}
                      onChange={(color) => updateFlowchart(index, { bgColor: color })}
                    />
                    {fc.bgColor && (
                      <IconButton
                        name="times"
                        size="sm"
                        onClick={() => updateFlowchart(index, { bgColor: null })}
                        tooltip="Clear background color"
                      />
                    )}
                  </HorizontalGroup>
                </InlineField>
              </InlineFieldRow>

              {/* Actions */}
              <HorizontalGroup spacing="sm">
                <Button
                  variant="secondary"
                  size="sm"
                  icon="edit"
                  onClick={() => openDrawioEditor(index)}
                >
                  Edit in draw.io
                </Button>
                {data.flowcharts.length > 1 && (
                  <Button
                    variant="destructive"
                    size="sm"
                    icon="trash-alt"
                    onClick={() => removeFlowchart(index)}
                  >
                    Remove
                  </Button>
                )}
              </HorizontalGroup>
            </VerticalGroup>
          </CollapsableSection>
        ))}

        <Button variant="secondary" size="sm" icon="plus" onClick={addFlowchart}>
          Add Flowchart
        </Button>
      </FieldSet>
    </VerticalGroup>
  );
}
