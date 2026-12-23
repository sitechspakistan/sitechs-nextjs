"use client";

import jumpToAnchor from "./jumpToAnchor";

// A same-page "#id" link that scrolls smoothly, usable from server components.
export default function AnchorLink(props) {
  return <a {...props} onClick={jumpToAnchor} />;
}
