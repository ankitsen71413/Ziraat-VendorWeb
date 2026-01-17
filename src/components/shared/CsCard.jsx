import React from "react";

export default function CsCard({
  children,
  className = "",

  // padding props (INNER)
  paddingTop,
  paddingBottom,
  paddingLeft,
  paddingRight,
  paddingHorizontal,
  paddingVertical,

  // margin props (OUTER vertical only)
  marginTop,
  marginBottom,
  marginVertical,

  height,

  borderWidth = 0,
  borderColor = "#E6E6E6",
  borderRadius = 12,

  backgroundColor = "#FFFFFF",

  style = {},
  onClick,
}) {
  const REM = 16;

  /* ---------------- INNER PADDING ---------------- */
  const computedPadding = {
    paddingTop:
      paddingVertical !== undefined
        ? paddingVertical * REM
        : paddingTop
          ? paddingTop * REM
          : 0,

    paddingBottom:
      paddingVertical !== undefined
        ? paddingVertical * REM
        : paddingBottom
          ? paddingBottom * REM
          : 0,

    paddingLeft:
      paddingHorizontal !== undefined
        ? paddingHorizontal * REM
        : paddingLeft
          ? paddingLeft * REM
          : 0,

    paddingRight:
      paddingHorizontal !== undefined
        ? paddingHorizontal * REM
        : paddingRight
          ? paddingRight * REM
          : 0,
  };

  const cardStyle = {
    width: "100%",
    backgroundColor,
    borderRadius,
    borderWidth,
    borderColor,
    borderStyle: "solid",
    boxSizing: "border-box",
    ...(height ? { height } : {}),
    ...computedPadding,
    ...style,

    /* Web shadow (same look as RN) */
    boxShadow:
      "0px 2px 8px rgba(0,0,0,0.06), 0px 4px 16px rgba(0,0,0,0.08)",
  };

  const CardContent = (
    <div className={className} style={cardStyle}>
      {children}
    </div>
  );

  const Card = onClick ? (
    <div
      onClick={onClick}
      style={{ cursor: "pointer", width: "100%" }}
    >
      {CardContent}
    </div>
  ) : (
    CardContent
  );

  return (
    <div
      style={{
        marginTop: marginVertical ?? marginTop ?? 0,
        marginBottom: marginVertical ?? marginBottom ?? 0,
        marginLeft: -15,
        marginRight: -15,
        paddingLeft: 15,
        paddingRight: 15,
        paddingBottom: 15,
      }}
    >
      {Card}
    </div>
  );
}
