export declare const localVersion = "0.0.0-876eeabe25676d7a9ad7bfb25c9538fee4ccf102";
export declare function ngDevVersionMiddleware(): Promise<void>;
export declare function verifyNgDevToolIsUpToDate(workspacePath: string): Promise<boolean>;
export declare function extractNgDevVersionFromPnpmList(stdout: string): string | null;
