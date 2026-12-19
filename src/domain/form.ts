const FIELD_TYPES = ['text', 'textarea', 'number', 'email', 'date', 'select', 'radio', 'checkbox'] as const;

type FieldType = (typeof FIELD_TYPES)[number];

export type FieldNode = (TextField | TextareaField | EmailField | DateField | CheckboxField | NumberField | SelectField | RadioField);

export type ContainerNode = (SectionNode | GroupNode);

export type FormNode = (ContainerNode | FieldNode);

export type FieldOfType<T extends FieldType> = Extract<FieldNode, { type: T }>;

export interface ChoiceOption {
    readonly id: string,
    readonly label: string,
    readonly value: string
}

export interface SectionNode {
    readonly kind: 'section',
    readonly id: string,
    readonly name: string,
    readonly label: string,
    readonly childIds: readonly string[]
}

export interface GroupNode {
    readonly kind: 'group',
    readonly id: string,
    readonly name: string,
    readonly label: string,
    readonly help?: string,
    readonly columns: 1 | 2,
    readonly childIds: readonly string[]
}

interface Field {
    readonly kind: 'field',
    readonly id: string,
    readonly name: string,
    readonly label: string,
    readonly help?: string,
    readonly required: boolean
}

export interface TextField extends Field {
    readonly type: 'text'
}

export interface TextareaField extends Field {
    readonly type: 'textarea'
}

export interface EmailField extends Field {
    readonly type: 'email'
}

export interface DateField extends Field {
    readonly type : 'date'
}

export interface CheckboxField extends Field {
    readonly type: 'checkbox'
}

export interface NumberField extends Field {
    readonly type: 'number',
    readonly unit?: string
}

export interface SelectField extends Field {
    readonly type: 'select',
    readonly options: readonly ChoiceOption[]
}

export interface RadioField extends Field {
    readonly type: 'radio',
    readonly options: readonly ChoiceOption[]
}

export interface Form {
    readonly title: string,
    readonly rootIds: readonly string[],
    readonly nodes: Readonly<Record<string, FormNode>>
}