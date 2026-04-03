import type { Context } from "@netlify/functions";

const notify = async (message: string) => {
  const body = {
    content: message,
    embeds: [
      {
        image: {
          url: "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExY296MzdheTZiZzJxMTZhbnJhZ20xNXUydDIzdTcxZzAwYXI5aHF5OCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/YTtqB2j5EN7IA/giphy.gif",
        },
      },
    ],
  };

  const resp = await fetch(process.env.DISCORD_WEBHOOK_URL!, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!resp.ok) {
    console.error("Error al enviar mensaje a Discord");
    return false;
  }

  return true;
};

const onStar = (payload: any): string => {
  let message: string = "";

  const { starred_at, action, sender, repository } = payload;

  if (starred_at) {
    message = `User ${sender.login} ${action} star on ${repository.full_name}`;
  } else {
    message = `User ${sender.login} unstar on ${repository.full_name}`;
  }

  return message;
};

const onIssue = (payload: any): string => {
  let message: string = "";

  const { action, issue } = payload;

  if (action === "opened") {
    message = `An issue was opened with this title ${issue.title}`;
  }

  if (action === "closed") {
    message = `An issue was closed by ${issue.user.login}`;
  }

  if (action === "reopened") {
    message = `An issue was reopened by ${issue.user.login}`;
  }

  return message;
};

export default async (req: Request, context: Context) => {
  const githubEvent = req.headers.get("x-github-event") ?? "unknown";
  const payload = await req.json();

  console.log("payload", payload);

  let message: string;
  switch (githubEvent) {
    case "star":
      message = onStar(payload);
      break;
    case "issues":
      message = onIssue(payload);
      break;
    default:
      message = `Event ${githubEvent} not implemented`;
  }

  await notify(message);

  return new Response(
    JSON.stringify({
      message: "This is a secret",
    }),
    { status: 200, headers: { "Content-Type": "application/json" } },
  );
};
