import type {ContainerNode, Form, FormNode} from "./form.ts";

export interface StructureRow {
    readonly node: FormNode,
    readonly depth: number,
    readonly number: string
}

export const getNode = function(form: Form, id: string): FormNode {
    const node = form.nodes[id];
    if (!node) {
        throw new Error(`Élément introuvable : ${id}`);
    }
    return node;
}

export const isContainer = function(node: FormNode): node is ContainerNode {
    return ['section', 'group'].includes(node.kind);
}

export const getChildIds = function(node: FormNode): readonly string[] {
    if (!isContainer(node)) {
        return [];
    }
    return node.childIds;
}

export const flattenTree = function(form: Form, collapsedIds: ReadonlySet<string> = new Set()): StructureRow[] {
    const structure: StructureRow[] = [];
    function visit(ids: ReadonlyArray<string>, parentNumber: string, depth: number) {
        ids.forEach((id, index) => {
            const number = parentNumber ? `${parentNumber}.${index + 1}` : `${index + 1}`;
            const node = getNode(form, id);
            structure.push({node, number, depth});
            if (!collapsedIds.has(id) && isContainer(node)) {
                const childIds = getChildIds(node);
                visit(childIds, number, depth + 1);
            }
        })
    }
    visit(form.rootIds, '', 0);
    return structure;
}

export const computeNumbers = function(form: Form): ReadonlyMap<string, string> {
    const structure = flattenTree(form);
    return new Map(structure.map(row => [row.node.id, row.number]));
}