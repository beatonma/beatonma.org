import { components, operations } from "@/api/schema";

type Schemas = components["schemas"];
export type AboutDetail = Schemas["AboutDetail"];
export type AppPreview = Schemas["AppPreview"];
export type ContactForm = Schemas["ContactForm"];
export type MediaFile = Schemas["File"];
export type GithubPrivateEvent = Schemas["GithubPrivateEvent"];
export type GithubRecentEvents = Schemas["GithubRecentEvents"];
export type GlobalState = Schemas["GlobalState"];
export type Webmention = Schemas["Mention"];
export type PostDetail = Schemas["PostDetail"];
export type PostPreview = Schemas["PostPreview"];
export type Redirect = Schemas["RedirectSchema"];
export type TagDetail = Schemas["TagDetail"];
export type TemporaryWebmention = Schemas["TempMention"];
export type Theme = Schemas["Theme"];
export type WebmentionTesterSchema = Schemas["WebmentionTesterSchema"];
export type AppDetail = Schemas["AppDetail"];
export type ChangelogDetail = Schemas["ChangelogDetail"];

export type PreviewPost = PostPreview | AppPreview;
export type DetailedPost =
  PostDetail | AppDetail | ChangelogDetail | AboutDetail;

export type FeedQuery =
  operations["main_api_posts_post_feed"]["parameters"]["query"];

export interface PaginationQuery {
  limit?: number;
  offset?: number;
}

export interface Paginated<T> {
  items: Array<T>;
  count: number;
  page_size: number;
  previous: number | null;
  next: number | null;
}

// Github
type GithubPublicCreateEvent = Schemas["GithubPublicCreateEvent"];
type GithubPublicIssueEvent = Schemas["GithubPublicIssueEvent"];
type GithubPublicPullRequestEvent = Schemas["GithubPublicPullRequestEvent"];
type GithubPublicPushEvent = Schemas["GithubPublicPushEvent"];
type GithubPublicReleaseEvent = Schemas["GithubPublicReleaseEvent"];
type GithubPublicWikiEvent = Schemas["GithubPublicWikiEvent"];

export type GithubCreatePayload = GithubPublicCreateEvent["payload"];
export type GithubPushPayload = GithubPublicPushEvent["payload"][number];
export type GithubPullRequestPayload = GithubPublicPullRequestEvent["payload"];
export type GithubIssuePayload = GithubPublicIssueEvent["payload"];
export type GithubWikiPayload = GithubPublicWikiEvent["payload"][number];
export type GithubReleasePayload = GithubPublicReleaseEvent["payload"];
