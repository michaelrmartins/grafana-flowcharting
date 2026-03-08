import React, { useCallback } from 'react';
import {
  Button,
  InlineField,
  InlineFieldRow,
  InlineSwitch,
  Input,
  Select,
  VerticalGroup,
  HorizontalGroup,
  CollapsableSection,
  ColorPicker,
  FieldSet,
  IconButton,
} from '@grafana/ui';
import { StandardEditorProps } from '@grafana/data';
import {
  FlowchartOptions,
  TIRulesHandlerData,
  TIRuleData,
  TTHNumberData,
  TShapeMapData,
  TTextMapData,
  TLinkMapData,
  TEventMapData,
} from '../types';
import { getDefaultRuleData, getDefaultRulesHandlerData } from '../core/defaults';
import * as C from '../core/constants';

type Props = StandardEditorProps<TIRulesHandlerData, any, FlowchartOptions>;

export function RulesEditor({ value, onChange, context }: Props) {
  const data = value ?? getDefaultRulesHandlerData();

  const updateData = useCallback(
    (newData: Partial<TIRulesHandlerData>) => {
      onChange({ ...data, ...newData });
    },
    [data, onChange]
  );

  const updateRule = useCallback(
    (index: number, changes: Partial<TIRuleData>) => {
      const rulesData = [...data.rulesData];
      rulesData[index] = { ...rulesData[index], ...changes };
      updateData({ rulesData });
    },
    [data, updateData]
  );

  const addRule = useCallback(() => {
    const rule = getDefaultRuleData();
    rule.alias = `Rule ${data.rulesData.length + 1}`;
    rule.order = data.rulesData.length + 1;
    updateData({ rulesData: [...data.rulesData, rule] });
  }, [data, updateData]);

  const removeRule = useCallback(
    (index: number) => {
      const rulesData = data.rulesData.filter((_, i) => i !== index);
      rulesData.forEach((r, i) => (r.order = i + 1));
      updateData({ rulesData });
    },
    [data, updateData]
  );

  const cloneRule = useCallback(
    (index: number) => {
      const original = data.rulesData[index];
      const clone = JSON.parse(JSON.stringify(original)) as TIRuleData;
      clone.alias = `Copy of ${clone.alias}`;
      const rulesData = [...data.rulesData];
      rulesData.splice(index + 1, 0, clone);
      rulesData.forEach((r, i) => (r.order = i + 1));
      updateData({ rulesData });
    },
    [data, updateData]
  );

  const moveRule = useCallback(
    (index: number, direction: 'up' | 'down') => {
      const rulesData = [...data.rulesData];
      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= rulesData.length) {
        return;
      }
      [rulesData[index], rulesData[targetIndex]] = [rulesData[targetIndex], rulesData[index]];
      rulesData.forEach((r, i) => (r.order = i + 1));
      updateData({ rulesData });
    },
    [data, updateData]
  );

  // ─── Threshold helpers ──────────────────────────────────────────────
  const updateThreshold = useCallback(
    (ruleIndex: number, thIndex: number, changes: Partial<TTHNumberData>) => {
      const rulesData = [...data.rulesData];
      const rule = { ...rulesData[ruleIndex] };
      const ths = [...rule.numberTHData];
      ths[thIndex] = { ...ths[thIndex], ...changes };
      rule.numberTHData = ths;
      rulesData[ruleIndex] = rule;
      updateData({ rulesData });
    },
    [data, updateData]
  );

  const addThreshold = useCallback(
    (ruleIndex: number) => {
      const rulesData = [...data.rulesData];
      const rule = { ...rulesData[ruleIndex] };
      const ths = [...rule.numberTHData];
      ths.push({ color: '#299c46', comparator: 'ge', value: 0, level: ths.length });
      rule.numberTHData = ths;
      rulesData[ruleIndex] = rule;
      updateData({ rulesData });
    },
    [data, updateData]
  );

  const removeThreshold = useCallback(
    (ruleIndex: number, thIndex: number) => {
      const rulesData = [...data.rulesData];
      const rule = { ...rulesData[ruleIndex] };
      rule.numberTHData = rule.numberTHData.filter((_, i) => i !== thIndex);
      rule.numberTHData.forEach((th, i) => (th.level = i));
      rulesData[ruleIndex] = rule;
      updateData({ rulesData });
    },
    [data, updateData]
  );

  // ─── Shape map helpers ─────────────────────────────────────────────
  const updateShapeMap = useCallback(
    (ruleIndex: number, mapIndex: number, changes: Partial<TShapeMapData>) => {
      const rulesData = [...data.rulesData];
      const rule = { ...rulesData[ruleIndex] };
      const mapsDat = { ...rule.mapsDat };
      const shapes = { ...mapsDat.shapes };
      const dataList = [...shapes.dataList];
      dataList[mapIndex] = { ...dataList[mapIndex], ...changes };
      shapes.dataList = dataList;
      mapsDat.shapes = shapes;
      rule.mapsDat = mapsDat;
      rulesData[ruleIndex] = rule;
      updateData({ rulesData });
    },
    [data, updateData]
  );

  const addShapeMap = useCallback(
    (ruleIndex: number) => {
      const rulesData = [...data.rulesData];
      const rule = { ...rulesData[ruleIndex] };
      const mapsDat = { ...rule.mapsDat };
      const shapes = { ...mapsDat.shapes };
      shapes.dataList = [...shapes.dataList, { pattern: '', hidden: false, style: 'fillColor', colorOn: 'a' }];
      mapsDat.shapes = shapes;
      rule.mapsDat = mapsDat;
      rulesData[ruleIndex] = rule;
      updateData({ rulesData });
    },
    [data, updateData]
  );

  const removeShapeMap = useCallback(
    (ruleIndex: number, mapIndex: number) => {
      const rulesData = [...data.rulesData];
      const rule = { ...rulesData[ruleIndex] };
      const mapsDat = { ...rule.mapsDat };
      const shapes = { ...mapsDat.shapes };
      shapes.dataList = shapes.dataList.filter((_, i) => i !== mapIndex);
      mapsDat.shapes = shapes;
      rule.mapsDat = mapsDat;
      rulesData[ruleIndex] = rule;
      updateData({ rulesData });
    },
    [data, updateData]
  );

  return (
    <VerticalGroup spacing="md">
      {data.rulesData.map((rule, ruleIndex) => (
        <CollapsableSection
          key={ruleIndex}
          label={`${rule.order}. ${rule.alias || rule.pattern}`}
          isOpen={!rule.reduce}
        >
          <VerticalGroup spacing="sm">
            {/* ── Metric settings ─────────────────────────────── */}
            <FieldSet label="Metric">
              <InlineFieldRow>
                <InlineField label="Rule Name" labelWidth={14}>
                  <Input
                    value={rule.alias}
                    onChange={(e) => updateRule(ruleIndex, { alias: e.currentTarget.value })}
                    width={20}
                  />
                </InlineField>
                <InlineField label="Pattern" labelWidth={10}>
                  <Input
                    value={rule.pattern}
                    onChange={(e) => updateRule(ruleIndex, { pattern: e.currentTarget.value })}
                    width={20}
                    placeholder=".*"
                  />
                </InlineField>
              </InlineFieldRow>

              <InlineFieldRow>
                <InlineField label="Type" labelWidth={14}>
                  <Select
                    value={rule.metricType}
                    options={C.METRIC_TYPES.map((t) => ({ label: t.text, value: t.value }))}
                    onChange={(v) => updateRule(ruleIndex, { metricType: v.value ?? 'serie' })}
                    width={16}
                  />
                </InlineField>
                <InlineField label="Aggregation" labelWidth={14}>
                  <Select
                    value={rule.aggregation}
                    options={C.AGGREGATION_TYPES.map((t) => ({ label: t.text, value: t.value }))}
                    onChange={(v) => updateRule(ruleIndex, { aggregation: v.value ?? 'current' })}
                    width={20}
                  />
                </InlineField>
              </InlineFieldRow>

              <InlineFieldRow>
                <InlineField label="Value Type" labelWidth={14}>
                  <Select
                    value={rule.type}
                    options={C.VALUE_TYPES.map((t) => ({ label: t.text, value: t.value }))}
                    onChange={(v) => updateRule(ruleIndex, { type: v.value ?? 'number' })}
                    width={16}
                  />
                </InlineField>
                <InlineField label="Unit" labelWidth={8}>
                  <Input
                    value={rule.unit}
                    onChange={(e) => updateRule(ruleIndex, { unit: e.currentTarget.value })}
                    width={12}
                  />
                </InlineField>
                <InlineField label="Decimals" labelWidth={10}>
                  <Input
                    type="number"
                    value={rule.decimals}
                    onChange={(e) => updateRule(ruleIndex, { decimals: parseInt(e.currentTarget.value, 10) || 0 })}
                    width={8}
                  />
                </InlineField>
              </InlineFieldRow>
            </FieldSet>

            {/* ── Thresholds ──────────────────────────────────── */}
            <FieldSet label="Thresholds">
              <InlineFieldRow>
                <InlineField label="Invert" labelWidth={14}>
                  <InlineSwitch
                    value={rule.invert}
                    onChange={(e) => updateRule(ruleIndex, { invert: e.currentTarget.checked })}
                  />
                </InlineField>
                <InlineField label="Gradient" labelWidth={10}>
                  <InlineSwitch
                    value={rule.gradient}
                    onChange={(e) => updateRule(ruleIndex, { gradient: e.currentTarget.checked })}
                  />
                </InlineField>
              </InlineFieldRow>

              {rule.numberTHData.map((th, thIndex) => (
                <InlineFieldRow key={thIndex}>
                  <InlineField label={`Level ${th.level}`} labelWidth={10}>
                    <ColorPicker
                      color={th.color}
                      onChange={(color) => updateThreshold(ruleIndex, thIndex, { color })}
                    />
                  </InlineField>
                  <InlineField label="Value" labelWidth={8}>
                    <Input
                      type="number"
                      value={th.value}
                      onChange={(e) =>
                        updateThreshold(ruleIndex, thIndex, { value: parseFloat(e.currentTarget.value) || 0 })
                      }
                      width={10}
                    />
                  </InlineField>
                  <IconButton
                    name="trash-alt"
                    size="sm"
                    onClick={() => removeThreshold(ruleIndex, thIndex)}
                    tooltip="Remove threshold"
                  />
                </InlineFieldRow>
              ))}

              <Button variant="secondary" size="sm" icon="plus" onClick={() => addThreshold(ruleIndex)}>
                Add Threshold
              </Button>
            </FieldSet>

            {/* ── Shape Mappings ──────────────────────────────── */}
            <FieldSet label="Shape Mappings">
              <InlineFieldRow>
                <InlineField label="Identify by" labelWidth={14}>
                  <Select
                    value={rule.mapsDat.shapes.options.identByProp}
                    options={C.IDENT_TYPES.map((t) => ({ label: t.text, value: t.value }))}
                    onChange={(v) => {
                      const rulesData = [...data.rulesData];
                      const r = { ...rulesData[ruleIndex] };
                      const mapsDat = { ...r.mapsDat };
                      const shapes = { ...mapsDat.shapes };
                      shapes.options = { ...shapes.options, identByProp: v.value ?? 'id' };
                      mapsDat.shapes = shapes;
                      r.mapsDat = mapsDat;
                      rulesData[ruleIndex] = r;
                      updateData({ rulesData });
                    }}
                    width={14}
                  />
                </InlineField>
                <InlineField label="Regex" labelWidth={8}>
                  <InlineSwitch
                    value={rule.mapsDat.shapes.options.enableRegEx}
                    onChange={(e) => {
                      const rulesData = [...data.rulesData];
                      const r = { ...rulesData[ruleIndex] };
                      const mapsDat = { ...r.mapsDat };
                      const shapes = { ...mapsDat.shapes };
                      shapes.options = { ...shapes.options, enableRegEx: e.currentTarget.checked };
                      mapsDat.shapes = shapes;
                      r.mapsDat = mapsDat;
                      rulesData[ruleIndex] = r;
                      updateData({ rulesData });
                    }}
                  />
                </InlineField>
              </InlineFieldRow>

              {rule.mapsDat.shapes.dataList.map((shape, mapIndex) => (
                <InlineFieldRow key={mapIndex}>
                  <InlineField label="Pattern" labelWidth={10}>
                    <Input
                      value={shape.pattern}
                      onChange={(e) => updateShapeMap(ruleIndex, mapIndex, { pattern: e.currentTarget.value })}
                      width={20}
                      placeholder="Shape pattern"
                    />
                  </InlineField>
                  <InlineField label="Style" labelWidth={8}>
                    <Select
                      value={shape.style}
                      options={C.COLORMETHODS.map((t) => ({ label: t.text, value: t.value }))}
                      onChange={(v) => updateShapeMap(ruleIndex, mapIndex, { style: v.value ?? 'fillColor' })}
                      width={24}
                    />
                  </InlineField>
                  <InlineField label="When" labelWidth={8}>
                    <Select
                      value={shape.colorOn}
                      options={C.COLOR_APPLYON.map((t) => ({ label: t.text, value: t.value }))}
                      onChange={(v) => updateShapeMap(ruleIndex, mapIndex, { colorOn: v.value ?? 'a' })}
                      width={16}
                    />
                  </InlineField>
                  <IconButton
                    name="trash-alt"
                    size="sm"
                    onClick={() => removeShapeMap(ruleIndex, mapIndex)}
                    tooltip="Remove shape mapping"
                  />
                </InlineFieldRow>
              ))}

              <Button variant="secondary" size="sm" icon="plus" onClick={() => addShapeMap(ruleIndex)}>
                Add Shape
              </Button>
            </FieldSet>

            {/* ── Tooltip settings ────────────────────────────── */}
            <FieldSet label="Tooltip">
              <InlineFieldRow>
                <InlineField label="Enable" labelWidth={14}>
                  <InlineSwitch
                    value={rule.tooltip}
                    onChange={(e) => updateRule(ruleIndex, { tooltip: e.currentTarget.checked })}
                  />
                </InlineField>
                <InlineField label="On" labelWidth={8}>
                  <Select
                    value={rule.tooltipOn}
                    options={C.TOOLTIP_APPLYON.map((t) => ({ label: t.text, value: t.value }))}
                    onChange={(v) => updateRule(ruleIndex, { tooltipOn: v.value ?? 'a' })}
                    width={16}
                  />
                </InlineField>
              </InlineFieldRow>
              {rule.tooltip && (
                <>
                  <InlineFieldRow>
                    <InlineField label="Label" labelWidth={14}>
                      <Input
                        value={rule.tooltipLabel}
                        onChange={(e) => updateRule(ruleIndex, { tooltipLabel: e.currentTarget.value })}
                        width={20}
                      />
                    </InlineField>
                    <InlineField label="Show colors" labelWidth={12}>
                      <InlineSwitch
                        value={rule.tooltipColors}
                        onChange={(e) => updateRule(ruleIndex, { tooltipColors: e.currentTarget.checked })}
                      />
                    </InlineField>
                  </InlineFieldRow>
                  <InlineFieldRow>
                    <InlineField label="Graph" labelWidth={14}>
                      <InlineSwitch
                        value={rule.tpGraph}
                        onChange={(e) => updateRule(ruleIndex, { tpGraph: e.currentTarget.checked })}
                      />
                    </InlineField>
                    {rule.tpGraph && (
                      <>
                        <InlineField label="Type" labelWidth={8}>
                          <Select
                            value={rule.tpGraphType}
                            options={C.TOOLTIP_GRAPH_TYPES.map((t) => ({ label: t.text, value: t.value }))}
                            onChange={(v) => updateRule(ruleIndex, { tpGraphType: v.value ?? 'line' })}
                            width={14}
                          />
                        </InlineField>
                        <InlineField label="Size" labelWidth={8}>
                          <Select
                            value={rule.tpGraphSize}
                            options={C.TOOLTIP_GRAPH_SIZE_TYPES.map((t) => ({ label: t.text, value: t.value }))}
                            onChange={(v) => updateRule(ruleIndex, { tpGraphSize: v.value ?? '100%' })}
                            width={14}
                          />
                        </InlineField>
                      </>
                    )}
                  </InlineFieldRow>
                </>
              )}
            </FieldSet>

            {/* ── Rule actions ────────────────────────────────── */}
            <HorizontalGroup spacing="sm">
              {ruleIndex > 0 && (
                <IconButton name="arrow-up" size="md" onClick={() => moveRule(ruleIndex, 'up')} tooltip="Move up" />
              )}
              {ruleIndex < data.rulesData.length - 1 && (
                <IconButton
                  name="arrow-down"
                  size="md"
                  onClick={() => moveRule(ruleIndex, 'down')}
                  tooltip="Move down"
                />
              )}
              <Button variant="secondary" size="sm" icon="copy" onClick={() => cloneRule(ruleIndex)}>
                Clone
              </Button>
              <Button variant="destructive" size="sm" icon="trash-alt" onClick={() => removeRule(ruleIndex)}>
                Remove
              </Button>
            </HorizontalGroup>
          </VerticalGroup>
        </CollapsableSection>
      ))}

      <Button variant="secondary" size="sm" icon="plus" onClick={addRule}>
        Add Rule
      </Button>
    </VerticalGroup>
  );
}
