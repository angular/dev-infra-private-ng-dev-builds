export declare class FatalMergeToolError extends Error {
    constructor(message: string);
}
export declare class UserAbortedMergeToolError extends FatalMergeToolError {
    constructor();
}
export declare class MismatchedTargetBranchFatalError extends FatalMergeToolError {
    constructor(allowedBranches: string[]);
}
export declare class UnsatisfiedBaseShaFatalError extends FatalMergeToolError {
    constructor();
}
export declare class MergeConflictsFatalError extends FatalMergeToolError {
    failedBranches: string[];
    constructor(failedBranches: string[]);
}
export declare class PullRequestValidationError extends FatalMergeToolError {
    failure?: string | undefined;
    constructor(failure?: string | undefined);
}
export declare class MismatchedPullRequestHeadShaFatalError extends FatalMergeToolError {
    constructor(expectedSha: string, actualSha: string);
}
export declare class ForbiddenPullRequestFilesFatalError extends FatalMergeToolError {
    forbiddenPaths: string[];
    constructor(forbiddenPaths: string[]);
}
export declare class MismatchedPullRequestBaseFatalError extends FatalMergeToolError {
    constructor(baseSha: string, mergeBaseSha: string | null, githubTargetBranch: string);
}
export declare class RebasedTreeMismatchFatalError extends FatalMergeToolError {
    constructor(headSha: string);
}
