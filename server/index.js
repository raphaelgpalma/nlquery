/*
 * SPDX-License-Identifier: Apache-2.0
 */

class NlQueryServerPlugin {
  setup() {
    return {};
  }

  start() {
    return {};
  }

  stop() {}
}

const plugin = () => new NlQueryServerPlugin();

module.exports = { plugin };