import {describe, expect, it} from "vitest";
import {getChildIds, getNode, isContainer} from "./tree.ts";
import {exampleForm} from "./example.ts";

describe("getNode", () => {
    it("Retourne node lorsqu'il existe", () => {
        const nodeAssure = getNode(exampleForm, 'assure');
        expect(nodeAssure.id).toEqual('assure');
    });

    it("Throw une erreur lorsque node n'existe pas", () => {
        expect(() => getNode(exampleForm, 'assuree')).toThrow('Élément introuvable : assuree');
    })
});

describe("isContainer", () => {
    it("Retourne true pour une section ou un groupe", () => {
        const nodeAssure = getNode(exampleForm, 'assure');
        expect(isContainer(nodeAssure)).toBeTruthy();
    });

    it("Retourne false pour un field", () => {
        const nodeNomAssure = getNode(exampleForm, 'nom');
        expect(isContainer(nodeNomAssure)).toBeFalsy();
    })
})

describe("getChildIds", () => {
    it("Retourne une tableau vide si node est un champ", () => {
        const nodeNomAssure = getNode(exampleForm, 'nom');
        expect(getChildIds(nodeNomAssure)).toEqual([]);
    })

    it("Retourne le tableau des id enfant pour un conteneur", () => {
        const nodeAssure = getNode(exampleForm, 'assure');
        expect(getChildIds(nodeAssure).sort()).toEqual(['adresse-email', 'identite', 'numero-contrat'])
    })
})