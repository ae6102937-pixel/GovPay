export const ADSTERRA_CONFIG = {
  popunderScriptUrl: 'https://afders.org/1/5c3535573a18d8c998ed49a06cd71b7f',
  nativeBannerScriptUrl: 'https://bicea.org/21/dd9cb1cef15ae93e63ce31ed8604ea40',
  nativeBannerContainerId: 'container-dd9cb1cef15ae93e63ce31ed8604ea40',
  socialBarScriptUrl: 'https://bicea.org/14/74617e8834d9f8ddc38e8e0c2325bad4',
  smartlinkUrl: 'https://arwf.org/4/3ee5562f59093f2097a352377b2211ae',
} as const;

export interface AdsterraScriptUnit {
  id: string;
  src: string;
  dataCfAsync: 'false';
  async?: boolean;
  fetchPriority?: 'high';
  containerId?: string;
}

export function getAdsterraScriptUnits(): AdsterraScriptUnit[] {
  return [
    {
      id: 'adsterra-popunder',
      src: ADSTERRA_CONFIG.popunderScriptUrl,
      dataCfAsync: 'false',
    },
    {
      id: 'adsterra-native-banner',
      src: ADSTERRA_CONFIG.nativeBannerScriptUrl,
      dataCfAsync: 'false',
      async: true,
      fetchPriority: 'high',
      containerId: ADSTERRA_CONFIG.nativeBannerContainerId,
    },
    {
      id: 'adsterra-social-bar',
      src: ADSTERRA_CONFIG.socialBarScriptUrl,
      dataCfAsync: 'false',
    },
  ];
}
