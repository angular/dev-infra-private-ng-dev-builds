export declare const localVersion = "0.0.0-e06a4b5d27accc1c6a1c73501d8585b17ddf9b52";
export declare function ngDevVersionMiddleware(): Promise<void>;
export declare function verifyNgDevToolIsUpToDate(workspacePath: string): Promise<boolean>;
export declare function extractNgDevVersionFromPnpmList(stdout: string): string | null;
