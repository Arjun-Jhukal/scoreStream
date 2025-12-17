import dotenv from "dotenv";
import swaggerAutogen from "swagger-autogen";
dotenv.config();

const outputFile = "./src/swagger-output.json";
const endpointsFiles = ["./src/server.ts"];

const doc = {
    info: {
        title: "ScoreStream Backend API",
        description: "Auto-generated swagger doc",
    },
    host: `localhost:${process.env.PORT || 4000}`,
    schemes: ["http"],
    securityDefinitions: {
        bearerAuth: {
            type: "apiKey",
            name: "Authorization",
            in: "header",
            description: "Enter: Bearer <JWT>",
        },
    },
    security: [{ bearerAuth: [] }],
};

const swagger = swaggerAutogen({ openapi: "3.0.0" });
swagger(outputFile, endpointsFiles, doc).then(() => {
    console.log("swagger generated:", outputFile);
});
