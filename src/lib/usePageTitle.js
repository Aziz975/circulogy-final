import { useEffect } from "react";

// Sets the browser tab title, e.g. "Our Impact | Circulogy".
export function usePageTitle(title) {
  useEffect(() => {
    document.title = `${title} | Circulogy`;
  }, [title]);
}
