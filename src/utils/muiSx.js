export const SX = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px",
    backgroundColor: "var(--color-white)",

    /* Default */
    "& fieldset": {
      borderColor: "var(--color-black)",
      opacity: 0.4,
    },

    /* Hover */
    "&:hover fieldset": {
      borderColor: "var(--color-black)",
    },

    /* Focus */
    "&.Mui-focused fieldset": {
      borderColor: "var(--color-black)",
      borderWidth: "1px",
    },

    /* Error */
    "&.Mui-error fieldset": {
      borderColor: "var(--color-error) !important",
      opacity: 1,
    },

    "& input": {
      color: "var(--color-black)",
      padding: "14px",
    },
  },

  /* Label */
  "& .MuiInputLabel-root": {
    color: "var(--color-black)",
    opacity: 0.5,

    "&.Mui-focused": {
      opacity: 1,
      color: "var(--color-black)",
    },

    "&.Mui-error": {
      color: "var(--color-error) !important",
      opacity: 1,
    },

    "& .MuiInputLabel-asterisk": {
      color: "var(--color-error)",
    },
  },

  /* Helper text */
  "& .MuiFormHelperText-root": {
    marginLeft: "4px",
    fontSize: "0.75rem",
    color: "var(--color-black)",
    opacity: 0.8,

    "&.Mui-error": {
      color: "var(--color-error) !important",
      opacity: 1,
    },
  },
};
