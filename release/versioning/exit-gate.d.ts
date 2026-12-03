import { EXIT_GATE_PROJECT_NAME_REGEX } from '../config/index.js';
export { EXIT_GATE_PROJECT_NAME_REGEX };
export declare const EXIT_GATE_GCP_PROJECT = "oss-exit-gate-prod";
export declare const EXIT_GATE_AR_LOCATION = "us";
export declare const EXIT_GATE_AR_HOST = "us-npm.pkg.dev";
export declare const EXIT_GATE_MANIFEST_BUCKET = "oss-exit-gate-prod-projects-bucket";
export declare const PUBLIC_NPM_REGISTRY_URL = "https://registry.npmjs.org/";
export declare const ALLOWED_NPM_DIST_TAG_REGEX: RegExp;
export interface ExitGatePackageSpec {
    name: string;
    version: string;
}
export interface ExitGatePublishingPackage {
    name: string;
    version: string;
}
export interface ExitGatePublishingGroup {
    namespace?: string;
    packages: ExitGatePublishingPackage[];
}
export interface ExitGatePublishingManifest {
    publish_all: false;
    publishing_groups: ExitGatePublishingGroup[];
    registry_config: {
        npm: {
            tags: string[];
        };
    };
}
export interface IsolatedNpmEnvOptions {
    userconfigPath: string;
    globalconfigPath?: string;
    cacheDir?: string;
    extraEnv?: NodeJS.ProcessEnv;
    baseEnv?: NodeJS.ProcessEnv;
}
export interface ExitGateAccessTokenOptions {
    useApplicationDefault?: boolean;
    maskSecret?: (secret: string) => void;
}
export interface ExitGateGcloudOptions {
    accessToken?: string;
}
export declare function assertValidExitGateProject(projectName: string): string;
export declare function assertValidNpmDistTag(distTag: string): void;
export declare function getExitGateArRepositoryName(projectName: string): string;
export declare function getExitGateArRegistryUrl(projectName: string): string;
export declare function getExitGateManifestGcsUri(projectName: string, manifestFileName: string): string;
export declare function buildExitGateNpmrcContent(projectName: string, authTokenEnvVarName?: string): string;
export declare function buildIsolatedNpmEnv(options: IsolatedNpmEnvOptions): NodeJS.ProcessEnv;
export declare function createExitGateManifest(npmDistTag: string, packages: readonly ExitGatePackageSpec[]): ExitGatePublishingManifest;
export declare function createManifestFileName(version: string, sha: string, timestamp?: number): string;
export declare abstract class ExitGateCommand {
    static _execGcloudForToken(args: string[]): Promise<string>;
    static getAccessToken(options?: ExitGateAccessTokenOptions): Promise<string>;
    static checkAdcAuthenticated(): Promise<boolean>;
    static startInteractiveAdcLogin(): Promise<void>;
    static uploadManifest(localManifestPath: string, projectName: string, manifestFileName: string, options?: ExitGateGcloudOptions): Promise<string>;
}
