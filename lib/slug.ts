/** URL-safe id for a project title, shared by the projects page anchors and the home page links. */
export const slugify = (text: string) =>
    text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
