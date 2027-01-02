# Changelog

## [3.3.0](https://github.com/Joaomlg/finance-app/compare/3.2.1...3.3.0) (2027-01-02)


### Features

* categorize synced Pluggy transactions automatically ([#48](https://github.com/Joaomlg/finance-app/issues/48)) ([ed7af66](https://github.com/Joaomlg/finance-app/commit/ed7af6676db6c177b29a10e705a2185850d25ae9))


### Bug Fixes

* migrate Pluggy transactions to the v2 endpoint ([#46](https://github.com/Joaomlg/finance-app/issues/46)) ([46fbddd](https://github.com/Joaomlg/finance-app/commit/46fbddd24752feeec393dc4be89f4c1a2ed5746e))
* prevent crash when changing the month on the home screen ([#49](https://github.com/Joaomlg/finance-app/issues/49)) ([5e682e3](https://github.com/Joaomlg/finance-app/commit/5e682e33eea609830b986d5733a09dc8d2020e93))

## [3.2.1](https://github.com/Joaomlg/finance-app/compare/3.2.0...3.2.1) (2026-12-30)


### Bug Fixes

* use Node 22 in the release pipeline ([#44](https://github.com/Joaomlg/finance-app/issues/44)) ([49c14ee](https://github.com/Joaomlg/finance-app/commit/49c14ee77d8ad4e954da44ff531f43b3abb38761))

## [3.2.0](https://github.com/Joaomlg/finance-app/compare/3.1.0...3.2.0) (2026-12-30)


### Features

* show history and transactions for uncategorized slices ([#41](https://github.com/Joaomlg/finance-app/issues/41)) ([46646cd](https://github.com/Joaomlg/finance-app/commit/46646cd6b98f74a29b181826300cfefcaf308132))
* show the new transactions created by a sync ([#43](https://github.com/Joaomlg/finance-app/issues/43)) ([bbad689](https://github.com/Joaomlg/finance-app/commit/bbad689714095c41f0ac1b54c9ace8f651e6c16c))

## [3.1.0](https://github.com/Joaomlg/finance-app/compare/3.0.2...3.1.0) (2026-07-27)


### Features

* add filter bottom sheet to transactions screen ([#38](https://github.com/Joaomlg/finance-app/issues/38)) ([2bfe730](https://github.com/Joaomlg/finance-app/commit/2bfe730472dfe8f79be6e9a2c7619516f3dbbd7b))
* rename the Insights screen to "Análises" ([#40](https://github.com/Joaomlg/finance-app/issues/40)) ([fa155cf](https://github.com/Joaomlg/finance-app/commit/fa155cfe582377db707e6eedd9fe46b0fe63492f))

## [3.0.2](https://github.com/Joaomlg/finance-app/compare/3.0.1...3.0.2) (2026-07-25)


### Bug Fixes

* resolve OTA env vars from EAS and fail the bundle when they are missing ([#36](https://github.com/Joaomlg/finance-app/issues/36)) ([ba8c0fb](https://github.com/Joaomlg/finance-app/commit/ba8c0fb1f2714b83b8048f4e3a21e7f49ee8fd8d))

## [3.0.1](https://github.com/Joaomlg/finance-app/compare/3.0.0...3.0.1) (2026-07-25)


### Bug Fixes

* pass --environment to the OTA update step so it picks up EAS secrets ([#34](https://github.com/Joaomlg/finance-app/issues/34)) ([6df716f](https://github.com/Joaomlg/finance-app/commit/6df716f6f552f36b85e9ee1dca50dc94357ef75e))

## [3.0.0](https://github.com/Joaomlg/finance-app/compare/2.4.0...3.0.0) (2026-07-25)


### ⚠ BREAKING CHANGES

* group wallets by source on the wallets screen ([#33](https://github.com/Joaomlg/finance-app/issues/33))

### Features

* group wallets by source on the wallets screen ([#33](https://github.com/Joaomlg/finance-app/issues/33)) ([c662271](https://github.com/Joaomlg/finance-app/commit/c662271fac59a62d81d787c893a51b452751bdd7))


### Bug Fixes

* delay update check to avoid racing with connections sync ([#32](https://github.com/Joaomlg/finance-app/issues/32)) ([8df3582](https://github.com/Joaomlg/finance-app/commit/8df358290a51b5d5b2863507c9cff7caf7c0e5f2))


### Documentation

* replace WSL2 port-forwarding workaround with mirrored networking setup ([#30](https://github.com/Joaomlg/finance-app/issues/30)) ([1cfd7d1](https://github.com/Joaomlg/finance-app/commit/1cfd7d108bfb46d7ee2944f69a90fa686132d170))

## [2.4.0](https://github.com/Joaomlg/finance-app/compare/2.3.0...2.4.0) (2026-07-21)


### Features

* notify user with a toast when an OTA update is ready ([#28](https://github.com/Joaomlg/finance-app/issues/28)) ([a2137b0](https://github.com/Joaomlg/finance-app/commit/a2137b00783c85a8f0f21b043e72e1a1c96458b0))

## [2.3.0](https://github.com/Joaomlg/finance-app/compare/2.2.0...2.3.0) (2026-07-21)


### Features

* add XP Banking and Finans preset institutions ([309a307](https://github.com/Joaomlg/finance-app/commit/309a307b9c66527e3308eb5ab971e3e7bc52728f))
