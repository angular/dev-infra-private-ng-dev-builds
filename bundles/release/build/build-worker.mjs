
import {createRequire as __cjsCompatRequire_ngDev} from 'module';
const require = __cjsCompatRequire_ngDev(import.meta.url);

import {
  assertValidReleaseConfig,
  getConfig
} from "../../chunk-ZFIREXTK.mjs";
import "../../chunk-RZTNU4LP.mjs";

// ng-dev/release/build/build-worker.ts
main().catch((e) => {
  console.error(e);
  throw e;
});
async function main() {
  if (process.send === void 0) {
    throw Error("This script needs to be invoked as a NodeJS worker.");
  }
  delete process.env["GITHUB_TOKEN"];
  delete process.env["TOKEN"];
  delete process.env["GH_TOKEN"];
  delete process.env["SNAPSHOT_BUILDS_GITHUB_TOKEN"];
  delete process.env["WOMBOT_TOKEN"];
  delete process.env["GOOGLE_APPLICATION_CREDENTIALS"];
  delete process.env["CLOUDSDK_AUTH_ACCESS_TOKEN"];
  delete process.env["GOOGLE_OAUTH_ACCESS_TOKEN"];
  delete process.env["EXIT_GATE_AR_TOKEN"];
  delete process.env["ACTIONS_ID_TOKEN_REQUEST_TOKEN"];
  delete process.env["ACTIONS_ID_TOKEN_REQUEST_URL"];
  const config = await getConfig();
  assertValidReleaseConfig(config);
  const builtPackages = await config.release.buildPackages();
  process.send(builtPackages);
}
/**
 * @license
 * Copyright Google LLC
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.io/license
 */
