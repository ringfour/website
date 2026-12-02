import type { Folder, Item, Node, Root } from "fumadocs-core/page-tree";

const guideSections = [
  ["hello", "Hello"],
  ["concepts", "Concepts"],
  ["robots", "Robots"],
  ["studio", "Studio"],
] as const;

export function docsNavigation(tree: Root): Root {
  const pages = new Map<string, Item>();
  const folders = new Map<string, Folder>();
  const normalize = (url: string) => url.replace(/\/$/, "");
  function visit(nodes: Node[]) {
    for (const node of nodes) {
      if (node.type === "page") pages.set(normalize(node.url), node);
      if (node.type !== "folder") continue;
      if (node.$ref?.folder) folders.set(`/docs/${node.$ref.folder}`, node);
      if (node.index) pages.set(normalize(node.index.url), node.index);
      visit(node.children);
    }
  }
  visit(tree.children);

  function page(url: string, name?: string): Item | undefined {
    const [path] = url.split("#");
    const entry = pages.get(path);
    if (!entry) return undefined;
    return {
      ...entry,
      ...(name && { name }),
      ...(url !== path && { $id: url, url }),
    };
  }
  const withoutIndex = (folder: Folder, url: string) => folder.children.filter(
    node => node.type !== "page" || normalize(node.url) !== url,
  );
  const available = (nodes: (Node | undefined)[]) => nodes.filter(node => node !== undefined);
  const guide = Object.fromEntries(guideSections.map(([slug, name]) => {
    const path = `/docs/meta/${slug}`;
    const folder = folders.get(path);
    const task = page(path);
    return [slug, task ? {
      ...folder,
      $id: path,
      type: "folder" as const,
      name,
      index: undefined,
      children: [task, ...(folder ? withoutIndex(folder, path) : [])],
      defaultOpen: true,
    } : undefined];
  }));
  function section(url: string, name: string) {
    const folder = folders.get(url);
    return folder ? { ...folder, name, index: page(url, name), children: withoutIndex(folder, url) } : page(url, name);
  }

  const sdk = folders.get("/docs/sdk");
  const exampleUrls = [
    "/docs/sdk/observations", "/docs/sdk/operations", "/docs/sdk/frontier-exploration",
  ];
  const referenceUrls = [
    "/docs/sdk/api-reference", "/docs/sdk/callable-reference", "/docs/sdk/types-reference",
  ];
  const groups = new Set([...exampleUrls, ...referenceUrls]);
  const callable = folders.get("/docs/sdk/callable-reference") ?? page("/docs/sdk/callable-reference");
  const sdkSection: Folder | undefined = sdk ? {
    ...sdk,
    name: "SDK",
    index: page("/docs/sdk", "SDK"),
    defaultOpen: true,
    children: [
      ...withoutIndex(sdk, "/docs/sdk").filter(node => {
        if (node.type === "folder") return !groups.has(`/docs/${node.$ref?.folder}`);
        return node.type !== "page" || !groups.has(normalize(node.url));
      }).map(node => node.type === "page" && normalize(node.url) === "/docs/sdk/integration"
        ? { ...node, name: "Transport and integration" }
        : node),
      {
        $id: "sdk-examples",
        type: "folder",
        name: "Examples",
        children: available([
          page(exampleUrls[0]), page(exampleUrls[1], "Finite operations"),
          page("/docs/sdk/api-reference#accepted-finite-operations", "Navigation and routes"),
          page(exampleUrls[2], "Frontier exploration"),
        ]),
      },
      {
        $id: "sdk-reference",
        type: "folder",
        name: "Reference",
        children: available([
          page(referenceUrls[0]), callable, page(referenceUrls[2]),
          page("/docs/sdk/api-reference#errors", "Errors"),
        ]),
      },
    ],
  } : undefined;

  return {
    ...tree,
    children: available([
      guide.hello, guide.concepts, sdkSection, section("/docs/cli", "CLI"),
      guide.robots, section("/docs/agent", "Profiles"), guide.studio,
    ]),
  };
}
