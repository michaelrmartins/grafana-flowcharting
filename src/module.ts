import { PanelPlugin } from '@grafana/data';
import { FlowchartPanel } from './components/FlowchartPanel';
import { FlowchartsEditor } from './editors/FlowchartsEditor';
import { RulesEditor } from './editors/RulesEditor';
import { InspectEditor } from './editors/InspectEditor';
import { FlowchartOptions } from './types';
import { getDefaultOptions } from './core/defaults';

export const plugin = new PanelPlugin<FlowchartOptions>(FlowchartPanel)
  .setPanelOptions((builder) => {
    builder
      .addCustomEditor({
        id: 'flowchartsData',
        path: 'flowchartsData',
        name: 'Flowcharts',
        category: ['Flowcharts'],
        editor: FlowchartsEditor,
        defaultValue: getDefaultOptions().flowchartsData,
      })
      .addCustomEditor({
        id: 'rulesData',
        path: 'rulesData',
        name: 'Rules',
        category: ['Rules'],
        editor: RulesEditor,
        defaultValue: getDefaultOptions().rulesData,
      })
      .addCustomEditor({
        id: 'inspect',
        path: 'inspect',
        name: 'Inspect',
        category: ['Inspect'],
        editor: InspectEditor,
      });

    return builder;
  })
  .setMigrationHandler((panel: any) => {
    // Handle migration from Angular plugin data format
    const options = panel.options ?? {};
    if (!options.flowchartsData && panel.flowchartsData) {
      options.flowchartsData = panel.flowchartsData;
    }
    if (!options.rulesData && panel.rulesData) {
      options.rulesData = panel.rulesData;
    }
    if (!options.version) {
      options.version = '2.0.0';
    }
    if (!options.format) {
      options.format = panel.format ?? 'short';
    }
    if (!options.valueName) {
      options.valueName = panel.valueName ?? 'current';
    }
    // Provide defaults for missing data
    const defaults = getDefaultOptions();
    if (!options.flowchartsData) {
      options.flowchartsData = defaults.flowchartsData;
    }
    if (!options.rulesData) {
      options.rulesData = defaults.rulesData;
    }
    return options;
  })
  .setNoPadding();
