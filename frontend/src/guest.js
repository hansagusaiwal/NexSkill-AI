// Guest progress belongs to the open tab. The API works only on the fixed sample.
export async function guestAction(api, r, path, form) {
  const action = path.split("/").pop();
  if (!["practice", "chat", "task"].includes(action))
    throw Error("Create an account to save a personal report.");
  form.set("completed", Object.keys(r.done).join(","));
  if (action === "chat")
    r.chat.slice(-5).forEach((t) => form.append("intent", t.intent));
  if (
    action === "chat" &&
    /last answer|my answer|last attempt|recent attempt|review my interview/i.test(
      form.get("question"),
    ) &&
    r.work.attempts.length
  ) {
    const a = r.work.attempts[0];
    return {
      ...r,
      chat: [
        ...r.chat,
        {
          intent: "review",
          question: form.get("question"),
          reply:
            "Last practice · " +
            a.score +
            "/100\n\n" +
            a.feedback +
            "\n\n" +
            r.cards[a.index].follow,
        },
      ].slice(-50),
    };
  }
  const reply = await api("demo/" + action, form);
  const work = { ...r.work };
  if (action === "chat")
    return {
      ...r,
      chat: [...r.chat, { ...reply, question: form.get("question") }].slice(
        -50,
      ),
    };
  if (action === "practice") {
    work.attempts = [
      {
        ...reply,
        index: Number(form.get("index")),
        answer: form.get("answer").trim(),
        created: new Date().toISOString(),
      },
      ...work.attempts,
    ].slice(0, 30);
    return { ...r, work };
  }
  const evidence = { ...work.evidence, ...reply.evidence };
  for (const id of Object.keys(evidence))
    if (!reply.done[id]) delete evidence[id];
  return { ...r, done: reply.done, work: { ...work, evidence } };
}
