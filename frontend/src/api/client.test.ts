import { _private } from "./client";

const API_BASE_URL = process.env.API_BASE_URL;

describe("API client", () => {
  test("buildUrl is correct", () => {
    expect(
      _private.buildUrl("/api/posts/", {
        query: {
          query: "search for this",
        },
      }).href,
    ).toBe(`${API_BASE_URL}/api/posts/?query=search+for+this`);

    expect(
      _private.buildUrl("/api/posts/", {
        query: {
          tag: "search for this",
        },
      }).href,
    ).toBe(`${API_BASE_URL}/api/posts/?tag=search+for+this`);

    expect(_private.buildUrl("/api/posts/", {
      query: {
        tag: "search for this",
        query: "search for this",
      }
    }))
  });
});
