import { useCallback, useEffect, useState } from "react";
import { QUESTION_ORDER, type QuestionKey } from "../data/lessons";
import { wbMetrics } from "./metrics";

export interface RouteState {
  key: QuestionKey | null;
  measure: boolean;
}

function parseKey(value: string | null): QuestionKey | null {
  if (value && (QUESTION_ORDER as readonly string[]).includes(value)) return value as QuestionKey;
  return null;
}

export function parseRoute(search: string): RouteState {
  const params = new URLSearchParams(search);
  return {
    key: parseKey(params.get("key")),
    measure: params.has("measure"),
  };
}

/** 轻量 query 路由：?key=A19|B19|A7，目录/题号入口均为同页 pushState，不触发整页重载。 */
export function useRoute(): { route: RouteState; go: (key: QuestionKey | null) => void } {
  const [route, setRoute] = useState<RouteState>(() => parseRoute(window.location.search));

  useEffect(() => {
    const onPop = () => setRoute(parseRoute(window.location.search));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const go = useCallback((key: QuestionKey | null) => {
    const url = new URL(window.location.href);
    if (key) url.searchParams.set("key", key);
    else url.searchParams.delete("key");
    window.history.pushState({}, "", url);
    wbMetrics.mark("nav:go:" + (key ?? "home"));
    setRoute(parseRoute(url.search));
  }, []);

  return { route, go };
}
