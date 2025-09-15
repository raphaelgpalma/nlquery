/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

import { Plugin, CoreSetup } from 'opensearch-dashboards/public';

export class NlQueryPlugin implements Plugin<NlQueryPluginSetup, NlQueryPluginStart> {
  public setup(core: CoreSetup, deps: {}) {
    core.application.register({
      id: 'nlquery',
      title: 'NL Query',
      category: {
        id: 'cybermeshAiTools',
        label: 'Cybermesh AI Tools',
        order: 1000,
      },
      order: 9000,
      euiIconType: 'compute',
      async mount(context, params) {
        const { renderApp } = await import('./application');
        return renderApp(context, params);
      },
    });

    return {
      getGreeting() {
        return 'Hello from NL Query Plugin!';
      },
    };
  }

  public start() {}
  public stop() {}
}

export type NlQueryPluginSetup = ReturnType<NlQueryPlugin['setup']>;
export type NlQueryPluginStart = ReturnType<NlQueryPlugin['start']>;