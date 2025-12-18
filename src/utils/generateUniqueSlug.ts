// utils/generateUniqueSlug.ts
import { prisma } from "../config/config";
import { slugify } from "./slugify";

export const generateUniqueSlug = async (
    title: string,
    model: "game" | "player" | "season" | "tournament"
) => {
    const baseSlug = slugify(title);
    let slug = baseSlug;
    let counter = 1;

    while (true) {
        const exists = await (prisma as any)[model].findUnique({
            where: { slug }
        });

        if (!exists) break;

        slug = `${baseSlug}-${counter}`;
        counter++;
    }

    return slug;
};
