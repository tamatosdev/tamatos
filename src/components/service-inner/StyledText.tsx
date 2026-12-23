import { Fragment, type ReactNode } from "react";
import Image from "next/image";
import brush from "@/assets/orange-brush.svg";
import smiley from "@/assets/smiley-face.gif";
import { Accent, Muted } from "./text";

type Span = { _key?: string; text?: string; marks?: string[] };
export type StyledTextValue = { _key?: string; children?: Span[] }[];

// New lines apply from tablet up; on phones the text wraps by itself.
const lineBreak = (
  <>
    {" "}
    <br className="hidden sm:block" />
  </>
);

function renderText(text: string) {
  return text.split(/(\n|🙂)/u).map((part, index) => {
    if (part === "\n") return <Fragment key={index}>{lineBreak}</Fragment>;
    if (part === "🙂") {
      return (
        <Image
          key={index}
          src={smiley}
          alt=""
          unoptimized
          className="inline-block h-[1.05em] w-[1.05em] object-contain align-[-0.18em]"
        />
      );
    }
    return part;
  });
}

function renderSpan(span: Span): ReactNode {
  let node: ReactNode = renderText(span.text ?? "");
  if (span.marks?.includes("brush")) {
    node = (
      <span className="relative inline-block whitespace-nowrap">
        {node}
        <Image
          src={brush}
          alt=""
          className="pointer-events-none absolute -bottom-2 left-0 h-auto w-full"
        />
      </span>
    );
  }
  if (span.marks?.includes("muted")) node = <Muted>{node}</Muted>;
  if (span.marks?.includes("accent")) node = <Accent>{node}</Accent>;
  return node;
}

/** Renders the Studio's "Styled text" field (see sanity/schemaTypes/developmentService). */
export default function StyledText({ value }: { value: StyledTextValue }) {
  return value.map((block, index) => (
    <Fragment key={block._key ?? index}>
      {index > 0 && lineBreak}
      {block.children?.map((span, spanIndex) => (
        <Fragment key={span._key ?? spanIndex}>{renderSpan(span)}</Fragment>
      ))}
    </Fragment>
  ));
}
