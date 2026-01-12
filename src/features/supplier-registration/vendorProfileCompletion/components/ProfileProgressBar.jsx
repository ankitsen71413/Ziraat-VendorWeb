import { colors } from "@mui/material";
import { CheckCircle, XCircle } from "lucide-react";
import { useEffect, useState } from "react";


export default function ProfileProgressBar({
  progress,
  missingSections,
  completedSections = [],
}) {
  const [animatedProgress, setAnimatedProgress] = useState(0);

  // Animate progress change
  useEffect(() => {
    const timeout = setTimeout(() => {
      setAnimatedProgress(progress);
    }, 50);

    return () => clearTimeout(timeout);
  }, [progress]);

  // Sections in UI order
  const allSections = [...completedSections, ...missingSections];

  return (
     <>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 12,
        }}
      >
        <p
          style={{
            marginTop: 19,
            fontSize: 22,
            fontWeight: 700,
            color: colors.dark,
            letterSpacing: 0.4,
          }}
        >
          Profile Completion
        </p>

        <p
          style={{
            fontWeight: 700,
            fontSize: 16,
            color: colors.primary,
            marginTop: 19,
          }}
        >
          {progress}%
        </p>
      </div>

      <div
        style={{
          height: 5,
          borderRadius: 10,
          backgroundColor: `${colors.neutral}33`,
          overflow: "hidden",
          marginBottom: 20,
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${animatedProgress}%`,
            backgroundColor: colors.primary,
            borderRadius: 10,
            transition: "width 0.6s ease",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          marginLeft: -8,
          marginRight: -8,
        }}
      >
        {allSections.map((section) => {
          const isCompleted = completedSections.includes(section);

          return (
            <div
              key={section}
              style={{
                width: "33.333%",
                paddingLeft: 8,
                paddingRight: 8,
                marginBottom: 12,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                {isCompleted ? (
                  <CheckCircle size={18} color={colors.primary} />
                ) : (
                  <XCircle size={18} color="#d9534f" />
                )}

                <p
                  style={{
                    fontSize: 14,
                    color: isCompleted ? colors.dark : "#d9534f",
                    fontWeight: isCompleted ? 600 : 500,
                  }}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
     </>
  );
}
