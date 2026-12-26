export async function askEnDo(workerBaseUrl, { message, exam_code = "jee", lang = "auto" }) {
  const res = await fetch(`${workerBaseUrl.replace(/\/$/, "")}/api/endo/query`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, exam_code, lang }),
  });
  return res.json();
}
