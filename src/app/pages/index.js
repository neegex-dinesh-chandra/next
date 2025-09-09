import { useEffect, useState } from "react";

export default function Home() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("https://<your-api-gateway-id>.execute-api.us-east-1.amazonaws.com/default/hello-function")
      .then((res) => res.json())
      .then(setData);
  }, []);

  return (
    <main style={{ fontFamily: "sans-serif", padding: 40 }}>
      <h1>Frontend on Vercel (Docker)</h1>
      <p>API Response:</p>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </main>
  );
}
