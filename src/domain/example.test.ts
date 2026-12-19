import {describe, expect, it} from "vitest";
import {exampleForm} from "./example.ts";
import type {FormNode} from "./form.ts";

describe("exampleForm", () => {

    it('Le formulaire compte 20 éléments', () => {
        expect(Object.keys(exampleForm.nodes)).toHaveLength(20);
    });

    it('Chaque identifiant existe dans nodes', () => {
        const {nodeIds, referenceIds} = nodeIdsAndReferenceIdFromExampleForm();
        const unknowIds = referenceIds.filter(id => !nodeIds.includes(id));
        expect(unknowIds).toEqual([]);
    });

    it('Chaque élément est référencé une seule fois', () => {
        const {nodeIds, referenceIds} = nodeIdsAndReferenceIdFromExampleForm();
        const idsWithMoreThanOneOcc = nodeIds.filter(nodeId => {
            const correspondingRef = referenceIds.filter(id => nodeId === id);
            return correspondingRef.length > 1 || correspondingRef.length === 0;
        });
        expect(idsWithMoreThanOneOcc).toEqual([]);
    });

    it('rootIds ne contient que des sections', () => {
        const rootIds = [...exampleForm.rootIds];
        const sectionIds = Object.entries(exampleForm.nodes)
            .filter(node => node[1].kind === 'section')
            .map(node => node[0]);
        expect(rootIds.sort()).toEqual(sectionIds.sort());
    });

    it('Chaque élément est rangé sous sa propre clé', () => {
        const nodeWereKeyIsNotId = Object.entries(exampleForm.nodes)
            .filter(node => node[0] !== node[1].id)
            .map(node => node[0]);
        expect(nodeWereKeyIsNotId).toEqual([]);
    });

    it('Les identifiants techniques sont uniques', () => {
        const technicalIds = Object.entries(exampleForm.nodes).map(node => node[1].name);
        const idsWithMoreThanOneOcc = technicalIds.filter(id => hasMoreThanOneOcc(id, technicalIds));
        expect(idsWithMoreThanOneOcc).toEqual([]);
    })

})

const hasMoreThanOneOcc = function (id: string, ids: string[]): boolean {
    return ids.filter(paramId => paramId === id).length > 1;
}

function nodeIdsAndReferenceIdFromExampleForm() {
    const nodeIds = Object.keys(exampleForm.nodes);
    const rootIds = exampleForm.rootIds;
    const childIds: string[] = [];
    nodeIds.forEach(nodeId => {
        const node = exampleForm.nodes[nodeId] as FormNode;
        if (node.kind !== 'field') {
            childIds.push(...node.childIds);
        }
    });
    const referenceIds = [...rootIds, ...childIds];
    return {nodeIds, referenceIds};
}