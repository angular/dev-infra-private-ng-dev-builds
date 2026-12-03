export declare const localVersion = "0.0.0-5c9f913ba7435b1142d1aec18fbb937990c592ec";
export declare function ngDevVersionMiddleware(): Promise<void>;
export declare function verifyNgDevToolIsUpToDate(workspacePath: string): Promise<boolean>;
export declare function extractNgDevVersionFromPnpmList(stdout: string): string | null;
