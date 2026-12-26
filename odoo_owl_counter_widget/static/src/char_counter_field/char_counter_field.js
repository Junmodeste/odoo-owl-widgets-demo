/**
 * Widget de champ « char_counter » : saisie de texte avec le nombre de
 * caractères, mis à jour pendant la frappe. Utile pour un SMS ou un titre SEO.
 * Le compteur prévient (rouge) mais ne bloque pas la saisie.
 *
 * Usage : <field name="message" widget="char_counter" options="{'max': 80}"/>
 */
import { Component, proxy, signal, t, useEffect, useProps } from "@odoo/owl";
import { _t } from "@web/core/l10n/translation";
import { registry } from "@web/core/registry";
import { useInputField } from "@web/views/fields/input_field_hook";
import { standardFieldProps } from "@web/views/fields/standard_field_props";

export class CharCounterField extends Component {
    static template = "odoo_owl_counter_widget.CharCounterField";
    props = useProps({
        ...standardFieldProps,
        max: t.number().optional(160),
    });
    // Owl 3 : signal.ref() remplace useRef(), proxy() remplace useState().
    input = signal.ref();
    state = proxy({ length: 0 });

    setup() {
        // Relie l'input au champ : écrit dans l'enregistrement à la sortie du
        // champ et garde la frappe en cours si l'enregistrement change.
        useInputField({
            ref: this.input,
            getValue: () => this.value,
            parse: (value) => value.trim(),
        });
        // Relancé quand l'enregistrement change (onchange, abandon, suivant).
        useEffect(() => {
            this.state.length = this.value.length;
        });
    }

    get value() {
        return this.props.record.data[this.props.name] || "";
    }

    /**
     * La frappe n'est pas encore dans l'enregistrement : on compte dans l'input,
     * sans les espaces de début et de fin, retirées à l'enregistrement.
     */
    onInput(ev) {
        this.state.length = ev.target.value.trim().length;
    }
}

export const charCounterField = {
    component: CharCounterField,
    displayName: _t("Text with Character Counter"),
    supportedTypes: ["char"],
    extractProps: ({ options }) => ({
        max: options.max,
    }),
};

registry.category("fields").add("char_counter", charCounterField);
