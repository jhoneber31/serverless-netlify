import type { Context } from "@netlify/functions";

export default async (req: Request, context: Context) => {
  const myImportantVariable = process.env.MY_IMPORTANT_VARIABLE;

  if (!myImportantVariable) {
    throw "missing variable";
  }

  console.log("hola mundo desde los logs");

  return new Response(
    JSON.stringify({
      message: "This is a secret",
      myImportantVariable,
      statusCode: 200,
    }),
    { headers: { "Content-Type": "application/json" } },
  );
};
