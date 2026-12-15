import { PullRequest } from '../pull-request.js';
import { MergeStrategy } from './strategy.js';
export declare class AutosquashMergeStrategy extends MergeStrategy {
    private assertRebasedTreeMatchesHead;
    check(pullRequest: PullRequest): Promise<void>;
    merge(pullRequest: PullRequest): Promise<void>;
}
