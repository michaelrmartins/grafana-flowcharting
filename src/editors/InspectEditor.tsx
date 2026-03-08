import React, { useState, useMemo } from 'react';
import {
  VerticalGroup,
  FieldSet,
  Input,
  InlineField,
  InlineFieldRow,
} from '@grafana/ui';
import { StandardEditorProps, PanelData } from '@grafana/data';
import { FlowchartOptions } from '../types';

type Props = StandardEditorProps<any, any, FlowchartOptions>;

/**
 * InspectEditor provides a debug/inspection view of the current diagram states.
 * This is a simplified port of the Angular inspect_options tab.
 * In the React version, state inspection is handled here as a read-only view
 * since the actual state computation happens in the panel component.
 */
export function InspectEditor({ context }: Props) {
  const [filter, setFilter] = useState('');
  const options = context.options;

  const flowcharts = options?.flowchartsData?.flowcharts ?? [];
  const rules = options?.rulesData?.rulesData ?? [];

  return (
    <VerticalGroup spacing="md">
      <FieldSet label="Plugin Info">
        <InlineFieldRow>
          <InlineField label="Version" labelWidth={14}>
            <span style={{ padding: '4px 8px' }}>{options?.version ?? '2.0.0'}</span>
          </InlineField>
        </InlineFieldRow>
        <InlineFieldRow>
          <InlineField label="Flowcharts" labelWidth={14}>
            <span style={{ padding: '4px 8px' }}>{flowcharts.length}</span>
          </InlineField>
        </InlineFieldRow>
        <InlineFieldRow>
          <InlineField label="Rules" labelWidth={14}>
            <span style={{ padding: '4px 8px' }}>{rules.length}</span>
          </InlineField>
        </InlineFieldRow>
      </FieldSet>

      <FieldSet label="Flowcharts Summary">
        {flowcharts.map((fc, index) => (
          <div key={index} style={{ marginBottom: 8, padding: 8, border: '1px solid rgba(128,128,128,0.2)', borderRadius: 4 }}>
            <div><strong>{fc.name}</strong> ({fc.type.toUpperCase()})</div>
            <div style={{ fontSize: 11, opacity: 0.7 }}>
              Source: {fc.download ? `URL: ${fc.url}` : 'Inline'} |
              Scale: {fc.scale ? 'Yes' : 'No'} |
              Center: {fc.center ? 'Yes' : 'No'} |
              Lock: {fc.lock ? 'Yes' : 'No'}
            </div>
          </div>
        ))}
      </FieldSet>

      <FieldSet label="Rules Summary">
        <InlineFieldRow>
          <InlineField label="Filter" labelWidth={8} grow>
            <Input
              value={filter}
              onChange={(e) => setFilter(e.currentTarget.value)}
              placeholder="Filter rules..."
            />
          </InlineField>
        </InlineFieldRow>

        {rules
          .filter((r) => !filter || r.alias.toLowerCase().includes(filter.toLowerCase()) || r.pattern.includes(filter))
          .map((rule, index) => (
            <div key={index} style={{ marginBottom: 4, padding: 4, fontSize: 12 }}>
              <strong>{rule.order}. {rule.alias}</strong>
              <span style={{ opacity: 0.7, marginLeft: 8 }}>
                Pattern: {rule.pattern} | {rule.metricType} | {rule.aggregation} |
                Thresholds: {rule.numberTHData.length}
              </span>
            </div>
          ))}
      </FieldSet>

      <FieldSet label="State Inspection">
        <div style={{ padding: 8, opacity: 0.7, fontSize: 12 }}>
          State inspection is available when the panel is rendered.
          Cell states are computed at runtime based on the current data and rules.
          View the browser console for detailed debug output.
        </div>
      </FieldSet>
    </VerticalGroup>
  );
}
