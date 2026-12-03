export declare const localVersion = "0.0.0-bc81e7d4e16f5dc995259bc817db25bbfb4a8592";
export declare function ngDevVersionMiddleware(): Promise<void>;
export declare function verifyNgDevToolIsUpToDate(workspacePath: string): Promise<boolean>;
export declare function extractNgDevVersionFromPnpmList(stdout: string): string | null;
