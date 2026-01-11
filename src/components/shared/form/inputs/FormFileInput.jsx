// FormFileInput.jsx
import { useState } from "react";
import { Controller } from "react-hook-form";
import { Eye, Upload, X } from "lucide-react";
import { colors } from "@/src/constants/colors";
// import FilePreviewModal from "../../shared/FilePreviewModal";

/**
 * Props:
 *  - control: react-hook-form control
 *  - name: field name
 *  - label?: string
 *  - optional?: boolean
 *  - error?: any
 */
export default function FormFileInput({
  control,
  name,
  label = "Upload License Copy",
  optional = false,
  error,
}) {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [imageUri, setImageUri] = useState("");

  // Web file picker (replacement for expo-document-picker)
  const pickFile = (onChange) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "*/*";

    input.onchange = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;

      const fileObj = {
        name: file.name,
        uri: URL.createObjectURL(file),
        file,
      };

      onChange(fileObj);
    };

    input.click();
  };

  // Preview image files only
  const previewFile = (fileUri) => {
    if (!fileUri) return;

    const ext = fileUri.split(".").pop()?.toLowerCase();
    if (
      ext === "jpg" ||
      ext === "jpeg" ||
      ext === "png" ||
      ext === "gif"
    ) {
      setImageUri(fileUri);
      setIsModalVisible(true);
    } else {
      alert("File type not supported for preview");
    }
  };

  const closeModal = () => {
    setIsModalVisible(false);
    setImageUri("");
  };

  return (
    <Controller
      control={control}
      name={name}
      render={({
        field: { onChange, value },
        fieldState: { error: fieldError },
      }) => {
        const hasFile = !!value?.uri;
        const showError = !optional && !!(fieldError || error);

        return (
          <div style={{ marginBottom: 20 }}>
            <div
              style={{
                border: `1.6px solid ${
                  showError ? colors.error : colors.neutral
                }`,
                backgroundColor: colors.light,
                padding: "16px 14px",
                borderRadius: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div
                onClick={() => !hasFile && pickFile(onChange)}
                style={{
                  flex: 1,
                  cursor: hasFile ? "default" : "pointer",
                }}
              >
                <p
                  style={{
                    color: colors.dark,
                    fontSize: 15,
                    fontWeight: hasFile ? 500 : 400,
                    margin: 0,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {hasFile
                    ? value?.name?.split(" ")[0]
                    : `${label}${optional ? " (Optional)" : ""}`}
                </p>
              </div>

              <div style={{ display: "flex", gap: 14 }}>
                {hasFile ? (
                  <div style={{ display: "flex", gap: 14 }}>
                    <button
                      type="button"
                      onClick={() => previewFile(value.uri)}
                      style={{
                        background: "transparent",
                        border: "none",
                        cursor: "pointer",
                        padding: 0,
                      }}
                    >
                      <Eye size={22} color={colors.primary} />
                    </button>

                    <button
                      type="button"
                      onClick={() => onChange(null)}
                      style={{
                        background: "transparent",
                        border: "none",
                        cursor: "pointer",
                        padding: 0,
                      }}
                    >
                      <X size={22} color={colors.error} />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => pickFile(onChange)}
                    style={{
                      background: "transparent",
                      border: "none",
                      cursor: "pointer",
                      padding: 0,
                    }}
                  >
                    <Upload size={22} color={colors.primary} />
                  </button>
                )}
              </div>
            </div>

            {/* ERROR TEXT (only if required) */}
            {showError && (
              <p
                style={{
                  color: colors.error,
                  fontSize: 12,
                  marginTop: 4,
                  marginBottom: 0,
                }}
              >
                Required Field
              </p>
            )}

            {/* File preview modal */}
            {/* <FilePreviewModal
              isVisible={isModalVisible}
              fileUri={imageUri}
              closeModal={closeModal}
            /> */}
          </div>
        );
      }}
    />
  );
}
