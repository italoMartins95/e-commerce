export const setBodyOverflow = (isVisible: boolean) => {
  if (isVisible) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "";
  }
};
