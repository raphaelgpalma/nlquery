/*
 * SPDX-License-Identifier: Apache-2.0
 */

class NlQueryPublicPlugin {
  setup() {
    return {};
  }

  start() {
    return {};
  }

  stop() {}
}

const plugin = () => new NlQueryPublicPlugin();

module.exports = { plugin };