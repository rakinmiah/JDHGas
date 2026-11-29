"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef } from "react";

/**
 * MyJobQuote's official reviews widget (code supplied from Jamie's MyJobQuote
 * badge page, 29 Nov 2026). The script defines window.MyJobQuoteWidget; we
 * init it once it has loaded, and again on client-side navigation back here.
 */
const USER_ID = "usr_iekpsdun88z4wnge7qnosw18nfg2";
const TARGET_ID = "mjq-widget";

type MjqWidget = { init: (opts: Record<string, unknown>) => void };
declare global {
  interface Window {
    MyJobQuoteWidget?: new () => MjqWidget;
  }
}

export function MyJobQuoteWidget() {
  const done = useRef(false);
  const init = useCallback(() => {
    const el = document.getElementById(TARGET_ID);
    if (done.current || !el || !window.MyJobQuoteWidget) return;
    done.current = true;
    new window.MyJobQuoteWidget().init({
      targetId: TARGET_ID,
      userId: USER_ID,
      numberOfReviews: 10,
      widgetStyle: "square",
      theme: "light",
    });
  }, []);

  useEffect(() => {
    init();
  }, [init]);

  return (
    <>
      <div id={TARGET_ID} className="min-h-[120px]" />
      <Script src="https://www.myjobquote.co.uk/js/widget.js" strategy="lazyOnload" onReady={init} />
    </>
  );
}
