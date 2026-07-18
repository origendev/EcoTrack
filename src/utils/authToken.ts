let getTokenFn: (() => Promise<string | null>) | null = null;

export const setTokenGetter = (
  getter: () => Promise<string | null>
) => {
  getTokenFn = getter;
};

export const getToken = async () => {
  if (!getTokenFn) return null;
  return await getTokenFn();
};