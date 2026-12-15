export declare const localVersion = "0.0.0-22e67e355260e7278d929d74fee49c5a9b5f69a3";
export declare function ngDevVersionMiddleware(): Promise<void>;
export declare function verifyNgDevToolIsUpToDate(workspacePath: string): Promise<boolean>;
export declare function extractNgDevVersionFromPnpmList(stdout: string): string | null;
