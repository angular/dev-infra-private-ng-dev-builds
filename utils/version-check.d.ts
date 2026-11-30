export declare const localVersion = "0.0.0-aa195181e17b067c976a5c9cbcca8fbdde9f54cf";
export declare function ngDevVersionMiddleware(): Promise<void>;
export declare function verifyNgDevToolIsUpToDate(workspacePath: string): Promise<boolean>;
export declare function extractNgDevVersionFromPnpmList(stdout: string): string | null;
