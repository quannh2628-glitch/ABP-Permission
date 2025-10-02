import { Environment } from '@abp/ng.core';

const baseUrl = 'http://localhost:4200';

const oAuthConfig = {
  issuer: 'https://localhost:44363/',
  redirectUri: baseUrl,
  clientId: 'AbpPermission_App',
  responseType: 'code',
  scope: 'offline_access AbpPermission',
  requireHttps: true,
  impersonation: {
    tenantImpersonation: true,
    userImpersonation: true,
  }
};

export const environment = {
  production: true,
  application: {
    baseUrl,
    name: 'AbpPermission',
  },
  oAuthConfig,
  apis: {
    default: {
      url: 'https://localhost:44363',
      rootNamespace: 'AbpPermission',
    },
    AbpAccountPublic: {
      url: oAuthConfig.issuer,
      rootNamespace: 'AbpAccountPublic',
    },
  },
  remoteEnv: {
    url: '/getEnvConfig',
    mergeStrategy: 'deepmerge'
  }
} as Environment;
