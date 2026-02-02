import React from "react";

function Loader() {
  return (
    <div classname="w-screen h-screen flex justify-center items-center">
  /* From Uiverse.io by gustavofusco */
  <svg xmlns="http://www.w3.org/2000/svg" height="200px" width="200px" viewBox="0 0 200 200" classname="pencil">
    <defs>
      <clipPath id="pencil-eraser">
        <rect height="{30}" width="{30}" ry="{5}" rx="{5}" />
      </clipPath>
    </defs>
    <circle transform="rotate(-113,100,100)" strokelinecap="round" strokedashoffset="439.82" strokedasharray="439.82 439.82" strokewidth="{2}" stroke="currentColor" fill="none" r="{70}" classname="pencil__stroke" />
    <g transform="translate(100,100)" classname="pencil__rotate">
      <g fill="none">
        <circle transform="rotate(-90)" strokedashoffset="{402}" strokedasharray="402.12 402.12" strokewidth="{30}" stroke="hsl(223,90%,50%)" r="{64}" classname="pencil__body1" />
        <circle transform="rotate(-90)" strokedashoffset="{465}" strokedasharray="464.96 464.96" strokewidth="{10}" stroke="hsl(223,90%,60%)" r="{74}" classname="pencil__body2" />
        <circle transform="rotate(-90)" strokedashoffset="{339}" strokedasharray="339.29 339.29" strokewidth="{10}" stroke="hsl(223,90%,40%)" r="{54}" classname="pencil__body3" />
      </g>
      <g transform="rotate(-90) translate(49,0)" classname="pencil__eraser">
        <g classname="pencil__eraser-skew">
          <rect height="{30}" width="{30}" ry="{5}" rx="{5}" fill="hsl(223,90%,70%)" />
          <rect clippath="url(#pencil-eraser)" height="{30}" width="{5}" fill="hsl(223,90%,60%)" />
          <rect height="{20}" width="{30}" fill="hsl(223,10%,90%)" />
          <rect height="{20}" width="{15}" fill="hsl(223,10%,70%)" />
          <rect height="{20}" width="{5}" fill="hsl(223,10%,80%)" />
          <rect height="{2}" width="{30}" y="{6}" fill="hsla(223,10%,10%,0.2)" />
          <rect height="{2}" width="{30}" y="{13}" fill="hsla(223,10%,10%,0.2)" />
        </g>
      </g>
      <g transform="rotate(-90) translate(49,-30)" classname="pencil__point">
        <polygon points="15 0,30 30,0 30" fill="hsl(33,90%,70%)" />
        <polygon points="15 0,6 30,0 30" fill="hsl(33,90%,50%)" />
        <polygon points="15 0,20 10,10 10" fill="hsl(223,10%,10%)" />
      </g>
    </g>
  </svg>
</div>

  );
}

export default Loader;
