import type {ContainerNode, Form, FormNode} from "./form.ts";

export const getNode = function(form: Form, id: string): FormNode {
    const node = form.nodes[id];
    if (!node) {
        throw new Error(`Élément introuvable : ${id}`);
    }
    return node;
}

export const isContainer = function(node: FormNode): boolean {
    return ['section', 'group'].includes(node.kind);
}

export const getChildIds = function(node: FormNode): string[] {
    if (!isContainer(node)) {
        return [];
    }
    return [...(node as ContainerNode).childIds];
}