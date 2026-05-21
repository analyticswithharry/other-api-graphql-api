const express = require("express");
const path = require("path");

const app = express();
const PORT = Number(process.env.PORT || 4102);

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const lesson = {
  id: "graphql-api",
  title: "GraphQL API",
  level: "Then Learn",
  stack: ["GraphQL", "Apollo Server", "Graphene", "Strawberry"],
  useCases: ["Dashboards", "Complex frontend", "Mobile data composition"],
};

app.get("/api/health", (req, res) =>
  res.json({ success: true, lesson: lesson.id }),
);
app.get("/api/lesson", (req, res) => res.json({ success: true, data: lesson }));
app.post("/api/demo", (req, res) => {
  const query = req.body.query || "{ products { id name } }";
  res.json({ success: true, message: "GraphQL query accepted", query });
});

app.get("/", (req, res) => {
  res.type("html").send(
    `
        <html>
          <head>
            <title>${lesson.title} Lab</title>
            <style>
              body {
                font-family: Manrope, Arial, sans-serif;
                background: #f5f1ea;
                padding: 24px;
              }
              main {
                max-width: 900px;
                margin: auto;
                background: #fff;
                padding: 20px;
                border-radius: 16px;
              }
            </style>
          </head>
          <body>
            <main>
              <h1>${lesson.title} Lab</h1>
              <p>Use this lab to practice schema, query, mutation, resolver design.</p>
              <p><a href="/api/lesson">GET /api/lesson</a></p>
            </main>
          </body>
        </html>
      `,
  );
});

app.listen(PORT, () =>
  console.log(`${lesson.title} lab running on http://localhost:${PORT}`),
);
