export declare const localVersion = "0.0.0-58d8c8503c6172d011f47060d2c8902bc7b15b6c";
export declare function ngDevVersionMiddleware(): Promise<void>;
export declare function verifyNgDevToolIsUpToDate(workspacePath: string): Promise<boolean>;
export declare function extractNgDevVersionFromPnpmList(stdout: string): string | null;
