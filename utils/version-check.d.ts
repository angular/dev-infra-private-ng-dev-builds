export declare const localVersion = "0.0.0-4a1065feb183b1c9892e8e93f5dc5329e54bc3ff";
export declare function ngDevVersionMiddleware(): Promise<void>;
export declare function verifyNgDevToolIsUpToDate(workspacePath: string): Promise<boolean>;
export declare function extractNgDevVersionFromPnpmList(stdout: string): string | null;
