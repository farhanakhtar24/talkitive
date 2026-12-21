import { useEffect, useState } from "react";

// False on the server and first render. Use it for anything that depends on the
// browser, such as local time or theme, to avoid hydration mismatches.
const useMounted = () => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
};

export default useMounted;
