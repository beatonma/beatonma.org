import { paths } from "@/api/schema";
import { NetworkResult } from "@/repository/result";
import type { ContactForm, FeedQuery } from "@/repository/types";

const API_BASE_URL = process.env.API_BASE_URL;

type Path = keyof paths;
type Parameters<P extends Path> = paths[P]["get"] extends {
  parameters: infer R extends Record<string, unknown>;
}
  ? R
  : never;

type SuccessResponse<
  TPath extends Path,
  TMethod extends keyof paths[TPath],
> = paths[TPath][TMethod] extends {
  responses: { 200: { content: { "application/json": infer R } } };
}
  ? R
  : never;

const get = async <P extends Path, T extends SuccessResponse<P, "get">>(
  path: P,
  params?: Parameters<P> | never,
  init?: RequestInit,
): Promise<NetworkResult<T>> => {
  const url = buildUrl(path, params);

  const response = await fetch(url, {
    ...(init ?? {}),
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });
  if (!response.ok) {
    return {
      url,
      response,
      error: new Error(`API error: ${response.statusText}`),
    };
  }

  const data = await response.json();
  return { url, response, data };
};

const buildUrl = <P extends Path>(
  path: P,
  params: Parameters<P> | undefined,
): URL => {
  const url = new URL(buildUrlPath(path, params), API_BASE_URL);

  if (params && "query" in params && params.query) {
    Object.entries(params.query).forEach(([key, value]) => {
      if (value != null) {
        url.searchParams.append(key, value);
      }
    });
  }

  return url;
};

const buildUrlPath = <P extends Path>(
  path: P,
  params: Parameters<P> | undefined,
): string => {
  let _path: string = path;
  if (params && "path" in params && params.path) {
    Object.entries(params.path).forEach(([key, value]) => {
      _path = _path.replace(`{${key}}`, `${value}`);
    });
  }
  return _path;
};

export const mainApiGlobalStateGetGlobalState = async (init?: RequestInit) =>
  get("/api/state/", undefined, init);

export const githubApiGetGithubEvents = async (init?: RequestInit) =>
  get("/api/github/recent/", undefined, init);

export const mainApiPostsPostFeed = async (
  query: FeedQuery,
  init?: RequestInit,
) => get("/api/posts/", { query }, init);

export const webmentionsTesterApiGetTemporaryWebmentions = async (
  urlPath: string,
  init?: RequestInit,
) => get("/api/webmentions_tester/", { query: { url_path: urlPath } }, init);

export const mainApiPostsPost = async (slug: string, init?: RequestInit) =>
  get("/api/posts/{slug}/", { path: { slug } }, init);

export const mainApiPostsApp = async (slug: string, init?: RequestInit) =>
  get("/api/apps/{slug}/", { path: { slug } }, init);

export const mainApiPostsChangelog = async (slug: string, init?: RequestInit) =>
  get("/api/changelog/{slug}/", { path: { slug } }, init);

export const mainApiPostsAbout = async (path: string, init?: RequestInit) =>
  get("/api/about/{path}", { path: { path } }, init);

export const mainApiPostsAboutRoot = async (init?: RequestInit) =>
  get("/api/about/", undefined, init);

export const mainApiTagsTags = async (init?: RequestInit) =>
  get("/api/tags/", undefined, init);

export const mainApiStatusCheckRedirect = async (
  path: string,
  init?: RequestInit,
) => get("/api/redirect/", { query: { path } }, init);

export const contactApiSendMail = async (
  form: ContactForm,
  init?: RequestInit,
): Promise<NetworkResult<never>> => {
  const endpoint: Path = "/api/contact/";
  const url = new URL(endpoint, API_BASE_URL || window.location.href);

  const response = await fetch(url, {
    ...init,
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  });

  if (!response.ok) {
    return { url, error: new Error(""), response: response };
  }

  return { url, response, data: undefined as never };
};

interface Endpoints {
  WebmentionsTester: Path;
}

export const Endpoints: Endpoints = {
  WebmentionsTester: "/api/webmentions_tester/",
};

export const _private = {
  buildUrl,
};
