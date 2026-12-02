import test from 'node:test';
import assert from 'node:assert/strict';
import { ADSTERRA_CONFIG, getAdsterraScriptUnits } from './adsterra';

test('Adsterra configuration contains all four provided ad codes', () => {
  assert.equal(
    ADSTERRA_CONFIG.popunderScriptUrl,
    'https://afders.org/1/5c3535573a18d8c998ed49a06cd71b7f'
  );
  assert.equal(
    ADSTERRA_CONFIG.nativeBannerScriptUrl,
    'https://bicea.org/21/dd9cb1cef15ae93e63ce31ed8604ea40'
  );
  assert.equal(
    ADSTERRA_CONFIG.nativeBannerContainerId,
    'container-dd9cb1cef15ae93e63ce31ed8604ea40'
  );
  assert.equal(
    ADSTERRA_CONFIG.socialBarScriptUrl,
    'https://bicea.org/14/74617e8834d9f8ddc38e8e0c2325bad4'
  );
  assert.equal(
    ADSTERRA_CONFIG.smartlinkUrl,
    'https://arwf.org/4/3ee5562f59093f2097a352377b2211ae'
  );
});

test('Adsterra script units preserve required attributes and unique IDs', () => {
  const units = getAdsterraScriptUnits();
  assert.equal(units.length, 3);

  const ids = new Set(units.map((u) => u.id));
  assert.equal(ids.size, 3);

  for (const unit of units) {
    assert.equal(unit.dataCfAsync, 'false');
    assert.ok(unit.src.startsWith('https://'));
  }

  const nativeUnit = units.find((u) => u.id === 'adsterra-native-banner');
  assert.ok(nativeUnit);
  assert.equal(nativeUnit.async, true);
  assert.equal(nativeUnit.fetchPriority, 'high');
  assert.equal(nativeUnit.containerId, 'container-dd9cb1cef15ae93e63ce31ed8604ea40');
});
