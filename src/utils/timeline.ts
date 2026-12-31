export const splitTitle = (title: string) => {
  const colon = title.lastIndexOf(':');
  if (colon === -1) return { main: title, accent: '' };

  return {
    main: `${title.slice(0, colon).trim()}: `,
    accent: title.slice(colon + 1).trim(),
  };
};
