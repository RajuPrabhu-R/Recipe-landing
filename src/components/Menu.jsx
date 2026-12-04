/* menu
Source: https://www.svgrepo.com/svg/542562/menu/
License: SVG Repo License — https://www.svgrepo.com/page/licensing/#SVG%20Repo */
import { useId } from "react";

export default function Icon(props) {
  const id = useId();
  return (<svg xmlns={"http://www.w3.org/2000/svg"} className={"icon"} style={{"verticalAlign": "middle", "fill": "currentcolor", "overflowX": "hidden", "overflowY": "hidden"}} version={"1.1"} viewBox={"0 0 1024 1024"} width={"1em"} height={"1em"} aria-hidden={"true"} focusable={"false"} {...props}><path d={"M757.76 573.44a71.68 71.68 0 0 1 0 143.36H266.24a71.68 71.68 0 0 1 0-143.36h491.52z m0-266.24a71.68 71.68 0 0 1 0 143.36H266.24a71.68 71.68 0 0 1 0-143.36h491.52z"} /></svg>);
}
