import {describe, expect, it} from "vitest";
import {computeNumbers, flattenTree, getChildIds, getNode, isContainer} from "./tree.ts";
import {exampleForm} from "./example.ts";
import type {Form} from "./form.ts";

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
});

describe("getChildIds", () => {
    it("Retourne une tableau vide si node est un champ", () => {
        const nodeNomAssure = getNode(exampleForm, 'nom');
        expect(getChildIds(nodeNomAssure)).toEqual([]);
    })

    it("Retourne le tableau des id enfant pour un conteneur", () => {
        const nodeAssure = getNode(exampleForm, 'assure');
        expect(getChildIds(nodeAssure)).toEqual(['identite', 'adresse-email', 'numero-contrat'])
    })
});

describe("flattenTree", () => {

    it("numero", () => {
        const structureExample = flattenTree(exampleForm);
        const structureRowAssure = structureExample.find(structure => structure.node.id === 'assure');
        const structureRowPrenom = structureExample.find(structure => structure.node.id === 'prenom');
        const structureRowOrigineFuite = structureExample.find(structure => structure.node.id === 'origine-fuite');
        const structureRowAssureurTiers = structureExample.find(structure => structure.node.id === 'assureur-tiers');

        expect(structureRowAssure?.number, 'numero _Assure_ vaut 1').toEqual("1");
        expect(structureRowPrenom?.number, "numero _Prenom_ vaut 1.1.2").toEqual("1.1.2");
        expect(structureRowOrigineFuite?.number, "numero _Origine de la fuite_ vaut 2.4.1").toEqual("2.4.1");
        expect(structureRowAssureurTiers?.number, "numero _Assureur du tiers_ vaut 3.2.2").toEqual("3.2.2");
    });

    it("Sans repli, on a 20 lignes ; « Nom » est à la profondeur 2", () => {
        const structureExample = flattenTree(exampleForm);
        const structureRowNom = structureExample.find(structure => structure.node.id === 'nom');

        expect(structureExample, "20 lignes").toHaveLength(20);
        expect(structureRowNom?.depth, "Profondeur _Nom_ est 2").toEqual(2);
    });

    it("Avec « Sinistre » replié : 12 lignes, et la ligne qui suit « Sinistre » est « Tiers impliqué », numéro 3", () => {
        const structureExample = flattenTree(exampleForm, new Set(['sinistre']));
        const structureRowTiersImplique = structureExample.find(structure => structure.node.id === 'tiers-implique');

        expect(structureExample, "12 lignes").toHaveLength(12);
        expect(structureRowTiersImplique?.number, "numero _Tiers impliqué_ est 3").toEqual("3");

    });

    it("Avec « Dégât des eaux » replié : 18 lignes.", () => {
        const structureExample = flattenTree(exampleForm, new Set(['degat-eaux']));

        expect(structureExample).toHaveLength(18);

    });

    it("Un formulaire vide donne []", () => {
        const emptyForm: Form = {
            title: "Empty form",
            rootIds: [],
            nodes: {}
        };
        const structure = flattenTree(emptyForm);

        expect(structure).toEqual([]);
    });
});

describe("computeNumbers", () => {
    it("numero _Origine de la fuite_ est 2.4.1", () => {
        const numbers = computeNumbers(exampleForm);
        expect(numbers.get('origine-fuite')).toEqual("2.4.1");
    })
})