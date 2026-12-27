import { useCallback, useEffect, useState } from "react";
import { get, message } from "./api.ts";

export function useData<T>(path: string) {
  const [state, setState] = useState<{ path: string; data?: T; error?: string }>({ path });
  const [version, setVersion] = useState(0);
  useEffect(() => {
    let active = true;
    get<T>(path).then(
      (data) => active && setState({ path, data }),
      (e: unknown) => active && setState({ path, error: message(e) }),
    );
    return () => {
      active = false;
    };
  }, [path, version]);
  const reload = useCallback(() => setVersion((v) => v + 1), []);
  // 주소가 바뀐 직후에는 이전 주소의 내용을 보여주지 않는다
  const current = state.path === path ? state : { path };
  return { data: current.data, error: current.error, reload };
}

export function useTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} - code-gym` : "code-gym";
  }, [title]);
}
