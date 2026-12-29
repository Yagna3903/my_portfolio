const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-04" becomes "Apr 2026". */
export const formatMonth = (value: string) => {
  const [year, month] = value.split("-");
  return `${months[Number(month) - 1]} ${year}`;
};

export const formatRange = (start: string, end?: string) =>
  `${formatMonth(start)} to ${end ? formatMonth(end) : "present"}`;
